import { deleteLearner, learnerWantsEmails, resubscribeLearner, unsubscribeLearner } from '@/lib/learn/follow-up';
import { learnerFromRequest } from '@/lib/learn/server';

export const dynamic = 'force-dynamic';

/**
 * Self-service for a signed-in learner. The browser sends its Supabase access
 * token; only that learner's own settings and account are touched.
 *   GET    -> { emails: boolean }
 *   PATCH  { emails: boolean } -> turn course follow-up emails on or off
 *   DELETE -> delete the account, its progress, submissions and email records
 */
async function guard(request: Request) {
  const learner = await learnerFromRequest(request);
  return learner ?? new Response(JSON.stringify({ error: 'Sign in again to continue.' }), { status: 401, headers: { 'content-type': 'application/json' } });
}

export async function GET(request: Request) {
  const learner = await guard(request);
  if (learner instanceof Response) return learner;
  try {
    return Response.json({ emails: await learnerWantsEmails(learner.id) });
  } catch {
    return Response.json({ error: 'Settings are unavailable right now.' }, { status: 503 });
  }
}

export async function PATCH(request: Request) {
  const learner = await guard(request);
  if (learner instanceof Response) return learner;
  const body = await request.json().catch(() => null) as { emails?: unknown } | null;
  if (typeof body?.emails !== 'boolean') return Response.json({ error: 'Send { "emails": true } or { "emails": false }.' }, { status: 400 });
  try {
    await (body.emails ? resubscribeLearner(learner.id) : unsubscribeLearner(learner.id));
    return Response.json({ emails: body.emails });
  } catch {
    return Response.json({ error: 'We could not save that. Please try again.' }, { status: 503 });
  }
}

export async function DELETE(request: Request) {
  const learner = await guard(request);
  if (learner instanceof Response) return learner;
  try {
    await deleteLearner(learner.id);
    return new Response(null, { status: 204 });
  } catch {
    return Response.json({ error: 'We could not delete the account. Please email us.' }, { status: 503 });
  }
}
