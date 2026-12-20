import { getMigrations } from "better-auth/db/migration";
import { Hono } from "hono";
import { createAuth } from "./auth";
import type { Env } from "./env";
import { checkExpectedUserId, isRecord, parseProgressPayload, parseProjectPayload, readBoundedBody } from "./validation";

type Variables = {
  learner: { id: string; email: string; role: string };
};

const app = new Hono<{ Bindings: Env; Variables: Variables }>();

function allowedOrigins(env: Env): string[] {
  return env.APP_ORIGINS.split(",").map(origin => origin.trim()).filter(Boolean);
}

function isSubmissionStatus(value: unknown): value is "submitted" | "passed" | "needs_work" {
  return value === "submitted" || value === "passed" || value === "needs_work";
}

async function getLearner(request: Request, env: Env) {
  const auth = createAuth(env, new URL(request.url).origin);
  const session = await auth.api.getSession({ headers: request.headers });
  if (!session?.user.email) return null;
  return {
    id: session.user.id,
    email: session.user.email,
    role: session.user.role ?? "user",
  };
}

async function requestJson(request: Request, maxBytes = 16_384) {
  const body = await readBoundedBody(request, maxBytes);
  if (!body.ok) return body;
  try {
    return { ok: true as const, value: JSON.parse(body.body) as unknown };
  } catch {
    return { ok: false as const, reason: "invalid" as const };
  }
}

function invalidBody(c: { json: (body: { error: string }, status: 400 | 413) => Response }, reason: "too_large" | "invalid") {
  return c.json(
    { error: reason === "too_large" ? "Request body is too large." : "Send valid JSON." },
    reason === "too_large" ? 413 : 400,
  );
}

app.use("*", async (c, next) => {
  const origin = c.req.header("Origin");
  const allowed = origin !== undefined && allowedOrigins(c.env).includes(origin);

  if (origin && !allowed) {
    return c.json({ error: "Origin not allowed." }, 403);
  }

  if (allowed && origin) {
    c.header("Access-Control-Allow-Origin", origin);
    c.header("Access-Control-Allow-Credentials", "true");
    c.header("Access-Control-Allow-Methods", "GET, POST, PUT, PATCH, DELETE, OPTIONS");
    c.header("Access-Control-Allow-Headers", c.req.header("Access-Control-Request-Headers") ?? "Content-Type, Authorization");
    c.header("Access-Control-Max-Age", "600");
    c.header("Vary", "Origin");
  }

  if (c.req.method === "OPTIONS") {
    return c.body(null, allowed ? 204 : 403);
  }

  const isMutation = ["POST", "PUT", "PATCH", "DELETE"].includes(c.req.method);
  const isApplicationApi = c.req.path.startsWith("/api/") && !c.req.path.startsWith("/api/auth/");
  if (isMutation && isApplicationApi && !allowed) {
    return c.json({ error: "Origin not allowed." }, 403);
  }

  await next();
});

app.get("/health", async c => {
  try {
    await c.env.DB.prepare("SELECT 1").first();
    return c.json({ ok: true, service: "secure-sense-api" });
  } catch (error) {
    console.error("Health check failed", error);
    return c.json({ ok: false, service: "secure-sense-api" }, 503);
  }
});

app.post("/_internal/migrate-auth", async c => {
  const expected = c.env.BOOTSTRAP_TOKEN;
  if (!expected) return c.notFound();
  if (c.req.header("Authorization") !== `Bearer ${expected}`) {
    return c.json({ error: "Unauthorized." }, 401);
  }

  const auth = createAuth(c.env, new URL(c.req.url).origin);
  const migrations = await getMigrations(auth.options);
  if (migrations.toBeCreated.length === 0 && migrations.toBeAdded.length === 0) {
    return c.json({ message: "Auth schema is already current." });
  }

  await migrations.runMigrations();
  return c.json({
    message: "Auth schema migrated.",
    created: migrations.toBeCreated.map(table => table.table),
    updated: migrations.toBeAdded.map(table => table.table),
  });
});

app.on(["GET", "POST"], "/api/auth/*", async c => {
  const origin = c.req.header("Origin");
  let authRequest = c.req.raw;
  if (c.req.method === "POST") {
    const body = await readBoundedBody(authRequest.clone(), 16_384);
    if (!body.ok) return invalidBody(c, body.reason);
    authRequest = new Request(authRequest, { body: body.body });
  }
  const response = await createAuth(c.env, new URL(c.req.url).origin).handler(authRequest);
  if (origin && allowedOrigins(c.env).includes(origin)) {
    const headers = new Headers(response.headers);
    headers.set("Access-Control-Allow-Origin", origin);
    headers.set("Access-Control-Allow-Credentials", "true");
    headers.set("Vary", "Origin");
    return new Response(response.body, {
      status: response.status,
      statusText: response.statusText,
      headers,
    });
  }
  return response;
});

app.get("/api/learn/progress", async c => {
  const learner = await getLearner(c.req.raw, c.env);
  if (!learner) return c.json({ error: "Sign in to sync your progress." }, 401);

  const row = await c.env.DB.prepare(
    "SELECT data, updated_at FROM learner_progress WHERE user_id = ?",
  ).bind(learner.id).first<{ data: string; updated_at: string }>();

  return c.json({
    data: row ? JSON.parse(row.data) : {},
    updatedAt: row?.updated_at ?? null,
  });
});

app.put("/api/learn/progress", async c => {
  const learner = await getLearner(c.req.raw, c.env);
  if (!learner) return c.json({ error: "Sign in to sync your progress." }, 401);

  const body = await readBoundedBody(c.req.raw, 66_048);
  if (!body.ok) return invalidBody(c, body.reason);
  let envelope: unknown;
  try {
    envelope = JSON.parse(body.body);
  } catch {
    return c.json({ error: "Send valid JSON." }, 400);
  }
  const identity = checkExpectedUserId(envelope, learner.id);
  if (identity === "missing" || !isRecord(envelope) || !isRecord(envelope.data)) {
    return c.json({ error: "Send a learner ID and a progress object." }, 400);
  }
  if (identity === "mismatch") {
    return c.json({ error: "Your session changed. Reload before syncing progress." }, 409);
  }

  const parsed = parseProgressPayload(JSON.stringify(envelope.data));
  if (!parsed.ok) {
    return c.json(
      { error: parsed.reason === "too_large" ? "Progress data is too large." : "Send a JSON object." },
      parsed.reason === "too_large" ? 413 : 400,
    );
  }

  const updatedAt = new Date().toISOString();
  await c.env.DB.prepare(
    `INSERT INTO learner_progress (user_id, data, updated_at)
     VALUES (?, ?, ?)
     ON CONFLICT(user_id) DO UPDATE SET data = excluded.data, updated_at = excluded.updated_at`,
  ).bind(learner.id, JSON.stringify(parsed.data), updatedAt).run();

  return c.json({ ok: true, updatedAt });
});

app.get("/api/learn/projects", async c => {
  const learner = await getLearner(c.req.raw, c.env);
  if (!learner) return c.json({ error: "Sign in to view project reviews." }, 401);

  const rows = await c.env.DB.prepare(
    `SELECT course, link, notes, status, feedback, created_at
     FROM project_submissions WHERE user_id = ? ORDER BY created_at DESC`,
  ).bind(learner.id).all();

  return c.json({ projects: rows.results });
});

app.post("/api/learn/projects", async c => {
  const learner = await getLearner(c.req.raw, c.env);
  if (!learner) return c.json({ error: "Sign in to submit a project." }, 401);

  const body = await requestJson(c.req.raw);
  if (!body.ok) return invalidBody(c, body.reason);
  const identity = checkExpectedUserId(body.value, learner.id);
  if (identity === "missing") {
    return c.json({ error: "Send your learner ID with the project." }, 400);
  }
  if (identity === "mismatch") {
    return c.json({ error: "Your session changed. Reload before submitting." }, 409);
  }
  const input = parseProjectPayload(body.value);
  if (!input) return c.json({ error: "Check the course, HTTPS link, and notes." }, 400);

  await c.env.DB.prepare(
    `INSERT INTO project_submissions (user_id, email, course, link, notes, status, feedback, created_at)
     VALUES (?, ?, ?, ?, ?, 'submitted', NULL, ?)
     ON CONFLICT(user_id, course) DO UPDATE SET
       email = excluded.email,
       link = excluded.link,
       notes = excluded.notes,
       status = 'submitted',
       feedback = NULL,
       created_at = excluded.created_at`,
  ).bind(learner.id, learner.email, input.course, input.link, input.notes || null, new Date().toISOString()).run();

  return c.json({ ok: true, status: "submitted" }, 201);
});

app.get("/api/learn/account", async c => {
  const learner = await getLearner(c.req.raw, c.env);
  if (!learner) return c.json({ error: "Sign in again to continue." }, 401);

  const unsubscribed = await c.env.DB.prepare(
    "SELECT 1 FROM learner_mail WHERE user_id = ? AND kind = 'unsubscribed' LIMIT 1",
  ).bind(learner.id).first();

  return c.json({ emails: !unsubscribed });
});

app.patch("/api/learn/account", async c => {
  const learner = await getLearner(c.req.raw, c.env);
  if (!learner) return c.json({ error: "Sign in again to continue." }, 401);

  const body = await requestJson(c.req.raw);
  if (!body.ok) return invalidBody(c, body.reason);
  if (!isRecord(body.value) || typeof body.value.emails !== "boolean") {
    return c.json({ error: 'Send { "emails": true } or { "emails": false }.' }, 400);
  }

  const emails = body.value.emails;
  if (emails) {
    await c.env.DB.prepare(
      "DELETE FROM learner_mail WHERE user_id = ? AND kind = 'unsubscribed'",
    ).bind(learner.id).run();
  } else {
    await c.env.DB.prepare(
      "INSERT INTO learner_mail (user_id, kind) VALUES (?, 'unsubscribed') ON CONFLICT(user_id, kind) DO NOTHING",
    ).bind(learner.id).run();
  }

  return c.json({ emails });
});

app.delete("/api/learn/account", async c => {
  const learner = await getLearner(c.req.raw, c.env);
  if (!learner) return c.json({ error: "Sign in again to continue." }, 401);

  await c.env.DB.batch([
    c.env.DB.prepare("DELETE FROM learner_progress WHERE user_id = ?").bind(learner.id),
    c.env.DB.prepare("DELETE FROM project_submissions WHERE user_id = ?").bind(learner.id),
    c.env.DB.prepare("DELETE FROM learner_mail WHERE user_id = ?").bind(learner.id),
    c.env.DB.prepare('DELETE FROM "session" WHERE "userId" = ?').bind(learner.id),
    c.env.DB.prepare('DELETE FROM "account" WHERE "userId" = ?').bind(learner.id),
    c.env.DB.prepare('DELETE FROM "user" WHERE id = ?').bind(learner.id),
  ]);

  return c.body(null, 204);
});

app.get("/api/admin/learners", async c => {
  const learner = await getLearner(c.req.raw, c.env);
  if (!learner) return c.json({ error: "Sign in to continue." }, 401);
  if (learner.role !== "admin") return c.json({ error: "Admin access required." }, 403);

  const rows = await c.env.DB.prepare(
    `SELECT u.id, u.email, u.name, u.role, u.emailVerified, u.createdAt,
            p.data AS progress, p.updated_at AS lastActive
     FROM "user" AS u
     LEFT JOIN learner_progress AS p ON p.user_id = u.id
     ORDER BY COALESCE(p.updated_at, u.createdAt) DESC
     LIMIT 500`,
  ).all();

  return c.json({ learners: rows.results });
});

app.get("/api/admin/submissions", async c => {
  const learner = await getLearner(c.req.raw, c.env);
  if (!learner) return c.json({ error: "Sign in to continue." }, 401);
  if (learner.role !== "admin") return c.json({ error: "Admin access required." }, 403);

  const rows = await c.env.DB.prepare(
    "SELECT * FROM project_submissions ORDER BY created_at DESC LIMIT 200",
  ).all();

  return c.json({ submissions: rows.results });
});

app.patch("/api/admin/submissions/:id", async c => {
  const learner = await getLearner(c.req.raw, c.env);
  if (!learner) return c.json({ error: "Sign in to continue." }, 401);
  if (learner.role !== "admin") return c.json({ error: "Admin access required." }, 403);

  const id = c.req.param("id");
  const body = await requestJson(c.req.raw);
  if (!body.ok) return invalidBody(c, body.reason);
  if (!isRecord(body.value)) {
    return c.json({ error: "Send a review status and feedback." }, 400);
  }

  const status = body.value.status;
  const feedbackValue = body.value.feedback;
  if (!isSubmissionStatus(status)) {
    return c.json({ error: "Invalid review status." }, 400);
  }
  if (feedbackValue !== undefined && feedbackValue !== null && typeof feedbackValue !== "string") {
    return c.json({ error: "Feedback must be text." }, 400);
  }
  const feedback = typeof feedbackValue === "string" ? feedbackValue.trim() : null;
  if (feedback && feedback.length > 4000) return c.json({ error: "Feedback is too long." }, 400);

  const result = await c.env.DB.prepare(
    "UPDATE project_submissions SET status = ?, feedback = ? WHERE id = ?",
  ).bind(status, feedback || null, id).run();
  if (!result.meta.changes) return c.json({ error: "Submission not found." }, 404);

  return c.json({ ok: true });
});

app.notFound(c => c.json({ error: "Not found." }, 404));
app.onError((error, c) => {
  console.error("Cloudflare API request failed", error);
  return c.json({ error: "The service could not complete the request." }, 500);
});

export default app;
