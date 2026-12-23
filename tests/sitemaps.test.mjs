import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { generate, pageContent } from "../scripts/generate-sitemaps.mjs";

const load = file => readFileSync(new URL("../" + file, import.meta.url), "utf8").replace(/\r/g, "");

test("sitemap index, canonical pages and HTML directory agree with the generator", () => {
  for (const [name, output] of Object.entries(generate())) {
    assert.equal(load(name), output.replace(/\r/g, ""), "Run npm run build:sitemaps for " + name);
  }
  const xml = load("sitemap-tools.xml");
  const urls = new Set();
  const dates = [];
  for (const [,url,date] of xml.matchAll(/<url>\s*<loc>([^<]+)<\/loc>\s*<lastmod>([^<]+)<\/lastmod>\s*<\/url>/g)) {
    assert.equal(new URL(url).origin, "https://monkeytactics.com");
    assert.ok(!urls.has(url) && !url.endsWith(".xml"), url);
    urls.add(url);
    assert.equal(new Date(date).toISOString().slice(0,10), date);
    assert.ok(date <= new Date().toISOString().slice(0,10), url);
    dates.push(date);
  }
  assert.ok(urls.has("https://monkeytactics.com/") && urls.has("https://monkeytactics.com/tools/"));
  assert.equal(urls.size, xml.split("<url>").length - 1);
  const index = load("sitemap.xml").match(/<lastmod>(.*?)<\/lastmod>/)[1];
  assert.equal(new Date(index).toISOString().slice(0,10), index);
  assert.ok(index >= dates.sort().at(-1) && index <= new Date().toISOString().slice(0,10));
  const visible = load("sitemap.html").match(/class="last-updated">Updated ([^<]+)/)[1];
  assert.equal(new Date(visible + " UTC").toISOString().slice(0,10), dates.at(-1));
});

test("shared chrome and the generated date do not advance page dates", () => {
  const page = '<title>Tool</title><main><div id="mt-header">Menu</div><p>Guide</p><span class="last-updated">Today</span></main><footer>Links</footer>';
  assert.equal(pageContent(page), pageContent(page.replace("Menu","New").replace("Links","More").replace("Today","Now")));
  assert.notEqual(pageContent(page), pageContent(page.replace("Guide","New guide")));
  assert.notEqual(pageContent(page), pageContent(page.replace("Tool","Updated tool")));
});
