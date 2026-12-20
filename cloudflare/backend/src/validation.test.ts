import assert from "node:assert/strict";
import test from "node:test";
import { checkExpectedUserId, parseProgressPayload, parseProjectPayload, readBoundedBody } from "./validation";

test("request bodies are bounded by streamed UTF-8 bytes", async () => {
  const exactLimit = new Request("https://example.com", {
    method: "POST",
    body: "€",
  });
  const tooLarge = new Request("https://example.com", {
    method: "POST",
    body: "€",
  });

  assert.deepEqual(await readBoundedBody(exactLimit, 3), { ok: true, body: "€" });
  assert.deepEqual(await readBoundedBody(tooLarge, 2), { ok: false, reason: "too_large" });
});

test("authenticated writes reject missing or stale learner identities", () => {
  assert.equal(checkExpectedUserId({ userId: "learner-a" }, "learner-a"), null);
  assert.equal(checkExpectedUserId({}, "learner-a"), "missing");
  assert.equal(checkExpectedUserId({ userId: "learner-a" }, "learner-b"), "mismatch");
});

test("progress payload accepts a JSON object and rejects non-object JSON", () => {
  assert.deepEqual(parseProgressPayload('{"done":["intro"]}'), {
    ok: true,
    data: { done: ["intro"] },
  });
  assert.deepEqual(parseProgressPayload("[]"), { ok: false, reason: "invalid" });
  assert.deepEqual(parseProgressPayload("null"), { ok: false, reason: "invalid" });
});

test("progress payload enforces its UTF-8 byte limit", () => {
  const exactLimit = `{"x":"${"a".repeat(65_528)}"}`;
  const tooLarge = `{"x":"${"a".repeat(65_529)}"}`;
  assert.equal(parseProgressPayload(exactLimit).ok, true);
  assert.deepEqual(parseProgressPayload(tooLarge), { ok: false, reason: "too_large" });
});

test("project payload requires bounded fields and an HTTPS URL", () => {
  assert.deepEqual(
    parseProjectPayload({ course: " intro-cyber ", link: "https://example.com/work", notes: " notes " }),
    { course: "intro-cyber", link: "https://example.com/work", notes: "notes" },
  );
  assert.equal(parseProjectPayload({ course: "x", link: "http://example.com" }), null);
  assert.equal(parseProjectPayload({ course: "x", link: "javascript:alert(1)" }), null);
  assert.equal(parseProjectPayload({ course: "x", link: "https://example.com", notes: "x".repeat(4001) }), null);
});
