const DATAMUSE_URL = "https://api.datamuse.com/words";
const WORD_PATTERN = /^[a-z0-9]+(?: [a-z0-9]+)*$/;

function unavailable(status) {
  return Response.json({ error: "Definition lookup unavailable." }, { status });
}

export async function onRequestGet({ request, env }) {
  const word = new URL(request.url).searchParams.get("word") || "";
  if (word.length > 120 || !WORD_PATTERN.test(word)) {
    return Response.json({ error: "Invalid lookup word." }, { status: 400 });
  }

  const key = env.DATAMUSE_API_KEY;
  if (!key) return unavailable(503);

  const upstream = new URL(DATAMUSE_URL);
  upstream.search = new URLSearchParams({ sp: word, md: "d", max: "1", k: key });
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 5000);
  let stage = "fetch";
  try {
    const response = await fetch(upstream.href, {
      redirect: "manual",
      signal: controller.signal
    });
    if (!response.ok) {
      console.warn("Datamuse lookup failed", { upstreamStatus: response.status });
      return unavailable(response.status === 429 ? 429 : 502);
    }
    stage = "decode";
    const entries = await response.json();
    if (!Array.isArray(entries)) {
      console.warn("Datamuse lookup returned an unexpected response shape");
      return unavailable(502);
    }
    return Response.json(entries
      .filter((entry) => typeof entry?.word === "string" && Array.isArray(entry.defs))
      .map(({ word, defs }) => ({ word, defs: defs.filter((definition) => typeof definition === "string") })),
      { headers: { "Cache-Control": "public, max-age=3600" } });
  } catch (error) {
    const errorType = ["TimeoutError", "AbortError", "TypeError", "SyntaxError"].includes(error?.name)
      ? error.name
      : "OtherError";
    console.warn("Datamuse lookup failed", { stage, errorType: controller.signal.aborted ? "TimeoutError" : errorType });
    return unavailable(502);
  } finally {
    clearTimeout(timeout);
  }
}
