const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");

const read = file => fs.readFileSync(path.join(__dirname, "..", file), "utf8");
const collections = ["finance", "health", "productivity", "utilities", "labs"];
const tools = [
  "loan-mortgage-calculator", "compound-interest-calculator", "percentage-calculator",
  "age-calculator", "date-difference-calculator", "time-zone-converter",
  "bmi-calculator", "calorie-calculator", "qr-code-generator", "unit-converter",
  "wordiply-solver", "word-unscrambler", "words-with-friends-solver"
];

test("refreshed pages have distinct decorative artwork and versioned screen styles", () => {
  const artwork = new Set();
  const css = read("assets/css/shared/tool-refresh.css");
  assert.match(css, /@media \(prefers-reduced-motion: no-preference\)/);
  for (const slug of [...tools, ...collections]) {
    const page = read("tools/" + slug + ".html");
    assert.match(page, /tool-refresh\.css\?v=[\w-]+" media="screen"/, slug);
    const svg = page.match(/<svg class="tool-art"[^>]*aria-hidden="true"[^>]*>[\s\S]*?<\/svg>/g);
    assert.equal(svg?.length, 1, slug);
    assert.match(svg[0], /class="art-(?!twinkle)/, slug);
    assert.ok(!artwork.has(svg[0]), slug);
    artwork.add(svg[0]);
  }
});

test("each refreshed workspace has one labelled focus target and a focus control", () => {
  for (const slug of tools) {
    const page = read("tools/" + slug + ".html");
    assert.equal(page.match(/ data-focus-mode /g)?.length, 1, slug);
    assert.match(page, /data-focus-mode-label="[^"]+"/, slug);
    assert.equal(page.match(/shared\/focus-mode\.js\?v=/g)?.length, 1, slug);
    if (page.includes("<main data-focus-mode")) assert.match(page, /<section data-focus-start /, slug);
  }
});
