export type ProjectInput = {
  course: string;
  link: string;
  notes: string;
};

export type ProgressParseResult =
  | { ok: true; data: Record<string, unknown> }
  | { ok: false; reason: "too_large" | "invalid" };

export type BoundedBodyResult =
  | { ok: true; body: string }
  | { ok: false; reason: "too_large" | "invalid" };

export function isRecord(value: unknown): value is Record<string, unknown> {
  return value !== null && typeof value === "object" && !Array.isArray(value);
}

export function checkExpectedUserId(value: unknown, currentUserId: string): "missing" | "mismatch" | null {
  if (!isRecord(value) || typeof value.userId !== "string") return "missing";
  return value.userId === currentUserId ? null : "mismatch";
}

export async function readBoundedBody(request: Request, maxBytes: number): Promise<BoundedBodyResult> {
  if (!Number.isSafeInteger(maxBytes) || maxBytes < 0) {
    throw new RangeError("maxBytes must be a non-negative safe integer.");
  }

  const contentLength = Number(request.headers.get("content-length"));
  if (Number.isFinite(contentLength) && contentLength > maxBytes) {
    return { ok: false, reason: "too_large" };
  }

  const reader = request.body?.getReader();
  if (!reader) return { ok: true, body: "" };

  const chunks: Uint8Array[] = [];
  let totalBytes = 0;
  try {
    while (true) {
      const { done, value } = await reader.read();
      if (done) break;
      totalBytes += value.byteLength;
      if (totalBytes > maxBytes) {
        await reader.cancel();
        return { ok: false, reason: "too_large" };
      }
      chunks.push(value);
    }
  } finally {
    reader.releaseLock();
  }

  const bytes = new Uint8Array(totalBytes);
  let offset = 0;
  for (const chunk of chunks) {
    bytes.set(chunk, offset);
    offset += chunk.byteLength;
  }

  try {
    return { ok: true, body: new TextDecoder("utf-8", { fatal: true }).decode(bytes) };
  } catch {
    return { ok: false, reason: "invalid" };
  }
}

export function parseProgressPayload(raw: string): ProgressParseResult {
  if (new TextEncoder().encode(raw).byteLength > 65_536) {
    return { ok: false, reason: "too_large" };
  }

  let value: unknown;
  try {
    value = JSON.parse(raw);
  } catch {
    return { ok: false, reason: "invalid" };
  }

  if (!isRecord(value)) {
    return { ok: false, reason: "invalid" };
  }

  return { ok: true, data: value };
}

export function parseProjectPayload(value: unknown): ProjectInput | null {
  if (!isRecord(value)) return null;
  const input = value;
  if (typeof input.course !== "string" || typeof input.link !== "string") return null;
  if (input.notes !== undefined && typeof input.notes !== "string") return null;

  const course = input.course.trim();
  const link = input.link.trim();
  const notes = typeof input.notes === "string" ? input.notes.trim() : "";
  if (!course || course.length > 80 || link.length > 500 || notes.length > 4000) return null;

  try {
    const parsedLink = new URL(link);
    if (parsedLink.protocol !== "https:" || !parsedLink.hostname) return null;
  } catch {
    return null;
  }

  return { course, link, notes };
}
