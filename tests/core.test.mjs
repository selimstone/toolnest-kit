import test from "node:test";
import assert from "node:assert/strict";
import {
  addDays, buildUrl, chunk, clamp, deepMerge, err, formatBytes, get,
  isEmail, isExternalUrl, isOk, isUUID, ok, relativeTime, retry,
  slugify, truncate, unique, unwrap, uuid,
} from "../dist/index.js";

test("array helpers split and deduplicate values", () => {
  assert.deepEqual(chunk([1, 2, 3, 4, 5], 2), [[1, 2], [3, 4], [5]]);
  assert.deepEqual(unique([1, 1, 2, 3, 3]), [1, 2, 3]);
  assert.throws(() => chunk([1], 0), RangeError);
});

test("number helpers clamp and format byte sizes", () => {
  assert.equal(clamp(12, 0, 10), 10);
  assert.equal(formatBytes(1536), "1.5 KB");
  assert.equal(formatBytes(0), "0 Bytes");
});

test("string helpers normalize and truncate", () => {
  assert.equal(slugify("ToolNest Kit — Utilities"), "toolnest-kit-utilities");
  assert.equal(truncate("ToolNest", 5), "Tool…");
});

test("validation and UUID helpers behave predictably", () => {
  assert.equal(isEmail("hello@example.com"), true);
  assert.equal(isEmail("not-an-email"), false);
  assert.equal(isUUID(uuid()), true);
  assert.equal(isUUID("not-a-uuid"), false);
});

test("object helpers read and merge safe nested values", () => {
  assert.equal(get({ user: { profile: { name: "Selim" } } }, "user.profile.name"), "Selim");
  assert.equal(get({ safe: true }, "__proto__.polluted", "fallback"), "fallback");
  assert.deepEqual(deepMerge({ a: { b: 1 }, list: [1] }, { a: { c: 2 }, list: [2] }), {
    a: { b: 1, c: 2 },
    list: [2],
  });
});

test("URL helpers preserve and compare origins", () => {
  assert.equal(buildUrl("https://example.com/path", { q: "hello world", page: 2 }), "https://example.com/path?q=hello+world&page=2");
  assert.equal(isExternalUrl("https://other.example/path", "https://example.com"), true);
  assert.equal(isExternalUrl("/about", "https://example.com"), false);
});

test("date helpers support relative time and day arithmetic", () => {
  const date = new Date("2026-01-01T00:00:00.000Z");
  assert.equal(addDays(date, 1).toISOString(), "2026-01-02T00:00:00.000Z");
  assert.equal(relativeTime("2026-01-02T00:00:00.000Z", date), "tomorrow");
});

test("retry returns a successful attempt after a failure", async () => {
  let calls = 0;
  const result = await retry(() => {
    calls += 1;
    if (calls < 2) throw new Error("temporary");
    return "done";
  }, { attempts: 3, delayMs: 0 });
  assert.equal(result, "done");
  assert.equal(calls, 2);
});

test("Result helpers preserve success and throw stored failures", () => {
  assert.equal(isOk(ok(42)), true);
  assert.equal(unwrap(ok(42)), 42);
  assert.throws(() => unwrap(err(new Error("failure"))), /failure/);
});
