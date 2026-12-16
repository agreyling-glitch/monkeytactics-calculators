import assert from "node:assert/strict";
import test from "node:test";
import { onRequestGet } from "../functions/api/crossword-definition.js";

const key = "test-key+&=";

function lookup(word, env = { DATAMUSE_API_KEY: key }) {
  const url = new URL("https://example.test/api/crossword-definition");
  if (word !== undefined) url.searchParams.set("word", word);
  return onRequestGet({ request: new Request(url), env });
}

test("invalid words and missing configuration never reach Datamuse", async (t) => {
  const fetch = t.mock.method(globalThis, "fetch", async () => Response.json([]));
  for (const word of [undefined, "", "Ice", "a*", "a  b", " dog", "dog ", "a&k=b", "a".repeat(121)]) {
    assert.equal((await lookup(word)).status, 400, String(word));
  }
  assert.equal((await lookup("dog", {})).status, 503);
  assert.equal(fetch.mock.callCount(), 0);
});

test("proxy requests one definition with the server key and returns only words and string definitions", async (t) => {
  const fetch = t.mock.method(globalThis, "fetch", async () => Response.json([
    null, { word: "other" }, { word: 1, defs: [] },
    { word: "ice 9", defs: ["n\tA fictional substance", null, 42], score: 12, extra: key }
  ]));
  const response = await lookup("ice 9");
  assert.equal(fetch.mock.callCount(), 1);
  const [href, options] = fetch.mock.calls[0].arguments;
  assert.equal(typeof href, "string");
  const url = new URL(href);
  assert.equal(url.origin + url.pathname, "https://api.datamuse.com/words");
  assert.deepEqual(Object.fromEntries(url.searchParams), { sp: "ice 9", md: "d", max: "1", k: key });
  assert.equal(options.redirect, "manual");
  assert.equal(response.status, 200);
  assert.equal(response.headers.get("Cache-Control"), "public, max-age=3600");
  assert.deepEqual(await response.json(), [{ word: "ice 9", defs: ["n\tA fictional substance"] }]);
});

test("a 120-character lookup with no matches returns a cacheable empty array", async (t) => {
  t.mock.method(globalThis, "fetch", async () => Response.json([]));
  const response = await lookup("a".repeat(120));
  assert.equal(response.status, 200);
  assert.deepEqual(await response.json(), []);
  assert.equal(response.headers.get("Cache-Control"), "public, max-age=3600");
});

test("proxy preserves rate limits and hides upstream errors and redirects", async (t) => {
  const warn = t.mock.method(console, "warn", () => {});
  for (const status of [302, 401, 429, 500]) {
    const fetch = t.mock.method(globalThis, "fetch", async () => new Response(key, { status }));
    const response = await lookup("privateword");
    fetch.mock.restore();
    assert.equal(response.status, status === 429 ? 429 : 502);
    assert.deepEqual(await response.json(), { error: "Definition lookup unavailable." });
    assert.deepEqual(warn.mock.calls.at(-1).arguments, ["Datamuse lookup failed", { upstreamStatus: status }]);
  }
});

test("malformed JSON, unexpected data and network errors produce safe diagnostics", async (t) => {
  const warn = t.mock.method(console, "warn", () => {});
  const fetch = t.mock.method(globalThis, "fetch", async () => new Response(key));
  fetch.mock.mockImplementationOnce(async () => Response.json({ error: key }));
  fetch.mock.mockImplementationOnce(async () => { throw new TypeError(key); }, 1);
  for (let i = 0; i < 3; i++) {
    const response = await lookup("privateword");
    assert.equal(response.status, 502);
    assert.deepEqual(await response.json(), { error: "Definition lookup unavailable." });
  }
  assert.equal(warn.mock.callCount(), 3);
  assert.doesNotMatch(JSON.stringify(warn.mock.calls.map(call => call.arguments)), /test-key|privateword/);
  assert.deepEqual(warn.mock.calls[1].arguments[1], { stage: "fetch", errorType: "TypeError" });
  assert.deepEqual(warn.mock.calls[2].arguments[1], { stage: "decode", errorType: "SyntaxError" });
});

test("proxy aborts slow lookups after five seconds", async (t) => {
  t.mock.timers.enable({ apis: ["setTimeout"] });
  const warn = t.mock.method(console, "warn", () => {});
  const fetch = t.mock.method(globalThis, "fetch", (_, { signal }) => new Promise((resolve, reject) => {
    signal.addEventListener("abort", () => reject(signal.reason), { once: true });
  }));
  const pending = lookup("dog");
  const { signal } = fetch.mock.calls[0].arguments[1];
  t.mock.timers.tick(4999);
  assert.equal(signal.aborted, false);
  t.mock.timers.tick(1);
  assert.equal(signal.aborted, true);
  assert.equal((await pending).status, 502);
  assert.deepEqual(warn.mock.calls[0].arguments[1], { stage: "fetch", errorType: "TimeoutError" });
});
