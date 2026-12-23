import { execFileSync } from "node:child_process";
import { existsSync, mkdirSync, readFileSync, readdirSync, writeFileSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = fileURLToPath(new URL("../", import.meta.url));
const origin = "https://monkeytactics.com";
const read = file => readFileSync(path.join(root, file), "utf8");
const git = (args, options) => execFileSync("git", args, { cwd: root, encoding: "utf8", maxBuffer: 128e6, ...options });
const header = '<?xml version="1.0" encoding="UTF-8"?>\n';
const ns = 'xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"';
const latest = (...dates) => dates.filter(Boolean).sort().at(-1);

export function generateSitemapIndex(date) {
  return header + '<sitemapindex ' + ns + '>\n  <sitemap>\n    <loc>' + origin +
    '/sitemap-tools.xml</loc>\n    <lastmod>' + date + '</lastmod>\n  </sitemap>\n</sitemapindex>\n';
}

// Compare the rendered page content, metadata and page-specific scripts, excluding site chrome.
export function pageContent(html) {
  const main = html.match(/<main\b[^>]*>([\s\S]*?)<\/main>/i)?.[1] ?? "";
  const metadata = html.match(/<title>.*?<\/title>|<meta\s+name="description"[^>]*>|<script[^>]*application\/ld\+json[^>]*>[\s\S]*?<\/script>/gi) || [];
  const scripts = html.match(/<script[^>]*src="[^"]*\/js\/(?:tools|pages)\/[^"]+"[^>]*>/gi) || [];
  return [...metadata, main, ...scripts].join(" ")
    .replace(/<div id="mt-header">.*?<\/div>|<script[^>]*\/wasm\/menu\/.*?<\/script>/gi, "")
    .replace(/<span class="last-updated">.*?<\/span>/g, "")
    .replace(/<!--[\s\S]*?-->/g, "").replace(/\s+/g, " ").trim();
}

function pages() {
  const result = new Map();
  for (const dir of ["", "tools/"]) {
    for (const name of readdirSync(path.join(root, dir)).filter(n => n.endsWith(".html"))) {
      const file = dir + name;
      const html = read(file);
      if (/<meta[^>]*name="robots"[^>]*noindex/i.test(html)) continue;
      const url = html.match(/rel="canonical"\s+href="([^"]+)"/i)?.[1];
      const expected = origin + "/" + file.replace(/\bindex\.html$/, "").replace(/\.html$/, "");
      if (url !== expected) throw Error("Check canonical URL for " + file + ": " + url);
      result.set(file, { url, html });
    }
  }
  return result;
}

// Look only at revisions after the initial audit. Compare Git blobs in one batch.
// A shallow clone may lack older revisions, so retain the published XML dates as floors.
function history(entries, release) {
  const dates = new Map();
  if (!existsSync(path.join(root, ".git"))) return dates;
  const log = git(["log", "--first-parent", "--since=2026-12-20", "--format=@%cs", "--raw",
    "--no-abbrev", "--no-renames", "--", ...entries.keys()]);
  const revisions = [], ids = new Set();
  let date;
  for (const line of log.split("\n")) {
    if (line.startsWith("@")) date = line.slice(1);
    if (!line.startsWith(":")) continue;
    const [, , before, after, status, file] = line.split(/\s+/);
    if (!entries.has(file) || date <= entries.get(file).date || status === "D") continue;
    if (status === "A" && entries.get(file).date) continue; // shallow history boundary
    revisions.push({ file, date, before, after });
    if (status !== "A") ids.add(before);
    ids.add(after);
  }
  if (release) {
    for (const line of git(["ls-tree", "HEAD", "--", ...entries.keys()]).trim().split("\n")) {
      const [, , before, file] = line.split(/\s+/);
      if (!entries.has(file)) continue;
      revisions.unshift({ file, date: release, before });
      ids.add(before);
    }
  }
  if (!ids.size) return dates;
  const data = git(["cat-file", "--batch"], { input: [...ids].join("\n") + "\n", encoding: null });
  const contents = new Map();
  let offset = 0;
  for (const id of ids) {
    const end = data.indexOf(10, offset);
    const size = Number(data.toString("ascii", offset, end).split(" ")[2]);
    if (!Number.isInteger(size)) throw Error("Missing Git blob " + id);
    contents.set(id, pageContent(data.toString("utf8", end + 1, end + 1 + size)));
    offset = end + 2 + size;
  }
  for (const { file, date, before, after } of revisions) {
    const current = after ? contents.get(after) : pageContent(entries.get(file).html);
    if (current !== contents.get(before)) dates.set(file, latest(date, dates.get(file)));
  }
  return dates;
}

export function generate(release) {
  const today = new Date().toISOString().slice(0, 10);
  function validate(date) {
    if (!/^\d{4}-\d{2}-\d{2}$/.test(date) || date > today || new Date(date).toISOString().slice(0,10) !== date) {
      throw Error("Expected a valid, non-future sitemap date, got " + date);
    }
  }
  if (release !== undefined) validate(release);
  const entries = pages();
  const previous = read("sitemap-tools.xml");
  const prior = new Map([...previous.matchAll(/<loc>([^<]+)<\/loc>\s*<lastmod>([^<]+)<\/lastmod>/g)]
    .map(([, url, date]) => [url.replace(/\/$/, ""), date]));
  const order = [...prior.keys()];
  for (const page of entries.values()) {
    page.key = page.url.replace(/\/$/, "");
    page.date = prior.get(page.key) || "";
  }
  const changes = history(entries, release);
  for (const [file, page] of entries) {
    page.date = latest(page.date, changes.get(file), !page.date && release);
    if (!page.date) throw Error("Provide --release=YYYY-MM-DD for " + file);
    validate(page.date);
  }
  // A deletion or a new noindex directive changes the directory even if no remaining page changed.
  const keys = new Set([...entries.values()].map(p => p.key));
  const removed = order.filter(key => !keys.has(key));
  let removalDate;
  if (removed.length) {
    const paths = removed.map(key => key.slice(origin.length + 1) + ".html")
      .filter(file => /^(?:tools\/)?[a-z0-9-]+\.html$/.test(file));
    removalDate = release || (paths.length && existsSync(path.join(root, ".git")) &&
      git(["log", "-1", "--format=%cs", "--", ...paths]).trim());
  }
  // The human directory reports the most recent change across its listings.
  entries.get("sitemap.html").date = latest(removalDate, ...[...entries.values()].map(p => p.date));
  const sorted = [...entries.values()].sort((a,b) => order.indexOf(a.key) - order.indexOf(b.key));
  const body = sorted.map(p => "  <url>\n    <loc>" + p.url + "</loc>\n    <lastmod>" + p.date + "</lastmod>\n  </url>\n").join("");
  const xml = header + "<urlset " + ns + ">\n" + body + "</urlset>\n";
  const oldIndex = read("sitemap.xml").match(/<lastmod>([^<]+)/)?.[1];
  const modified = latest(oldIndex, ...sorted.map(p => p.date), xml !== previous.replace(/\r/g, "") && release);
  validate(modified);
  const label = new Date(entries.get("sitemap.html").date + "T00:00:00Z")
    .toLocaleDateString("en-US", { dateStyle: "long", timeZone: "UTC" });
  return { "sitemap.xml": generateSitemapIndex(modified), "sitemap-tools.xml": xml,
    "sitemap.html": read("sitemap.html").replace(/class="last-updated">Updated [^<]+/, 'class="last-updated">Updated ' + label) };
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const release = process.argv.find(a => a.startsWith("--release="))?.slice(10);
  const output = path.resolve(root, process.env.SITEMAP_OUTPUT_DIR || ".");
  mkdirSync(output, { recursive: true });
  for (const [name, text] of Object.entries(generate(release))) writeFileSync(path.join(output, name), text);
}
