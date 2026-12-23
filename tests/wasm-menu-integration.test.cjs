const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const test = require("node:test");

const siteRoot = path.resolve(__dirname, "..");
const menuAssetVersion = "20261223-menu-2";
const integrationMarkup = [
  '<div id="mt-header"><nav class="mt-fallback" aria-label="Site navigation"><a href="/">MonkeyTactics</a> &middot; <a href="/tools/">All tools</a> &middot; <a href="https://blog.monkeytactics.com/">Guides</a> &middot; <a href="/about">About</a> &middot; <a href="/contact">Contact</a></nav></div>',
];

const pageFiles = [
  ...fs.readdirSync(path.join(siteRoot,"examples","qr"), {withFileTypes:true})
    .filter(entry => entry.isDirectory())
    .map(entry => path.join(siteRoot,"examples","qr",entry.name,"index.html")),
  ...fs
    .readdirSync(siteRoot)
    .filter((name) => name.endsWith(".html"))
    .map((name) => path.join(siteRoot, name)),
  ...fs
    .readdirSync(path.join(siteRoot, "tools"))
    .filter((name) => name.endsWith(".html"))
    .map((name) => path.join(siteRoot, "tools", name)),
];

test("every site page loads the WASM menu exactly once", () => {
  assert.ok(pageFiles.length > 0);

  for (const file of pageFiles) {
    const html = fs.readFileSync(file, "utf8");

    for (const markup of integrationMarkup) {
      assert.equal(
        html.split(markup).length - 1,
        1,
        `${path.relative(siteRoot, file)} must contain ${markup} exactly once`,
      );
    }

    const menuScripts = html.match(
      new RegExp(`<script type="module" src="/assets/wasm/menu/menu\\.js\\?v=${menuAssetVersion}"></script>`, "g"),
    ) || [];
    assert.equal(
      menuScripts.length,
      1,
      `${path.relative(siteRoot, file)} must load the WASM menu exactly once`,
    );
  }
});

test("the old HTML site navigation is absent", () => {
  for (const file of pageFiles) {
    const html = fs.readFileSync(file, "utf8");
    const primaryNavigation = html.match(
      /<nav\b[^>]*aria-label="Primary navigation"[^>]*>[\s\S]*?<\/nav>/i,
    );

    if (primaryNavigation) {
      assert.doesNotMatch(
        primaryNavigation[0],
        />\s*(Finance|Health|Utilities|Productivity|Construction)\s*</,
        `${path.relative(siteRoot, file)} still contains the old category bar`,
      );
    }

    assert.doesNotMatch(
      html,
      /id="mt-menu"/,
      `${path.relative(siteRoot, file)} still contains the retired menu mount`,
    );
  }
});

test("compiled WASM menu artifacts and runtime manifest exist at their deployment paths", () => {
  for (const file of ["menu.css", "menu.js", "menu_bg.wasm", "tools-manifest.json"]) {
    const artifact = path.join(siteRoot, "assets", "wasm", "menu", file);
    assert.ok(fs.statSync(artifact).size > 0, `${artifact} must be non-empty`);
  }
});

test("the runtime menu manifest owns the complete menu hierarchy", () => {
  const manifestPath = path.join(siteRoot, "assets", "wasm", "menu", "tools-manifest.json");
  const groups = JSON.parse(fs.readFileSync(manifestPath, "utf8"));
  const leaves = [];
  const collectLeaves = (items) => items.forEach((item) => {
    assert.equal(typeof item.id, "string");
    assert.equal(typeof item.label, "string");
    assert.match(item.url, /^\/tools(?:\/|$)/);
    if (item.children?.length) collectLeaves(item.children);
    else {
      assert.equal(typeof item.description, "string");
      assert.ok(item.description.length > 20, `${item.id} needs a useful search description`);
      assert.ok(Array.isArray(item.keywords) && item.keywords.length > 0, `${item.id} needs search keywords`);
      assert.equal(item.capabilities?.length, 3, `${item.id} needs exactly three capabilities`);
      leaves.push(item);
    }
  });
  collectLeaves(groups);

  assert.deepEqual(groups.map(({ id }) => id), ["word-games", "generators", "calculators", "labs", "text-data", "batch-automation"]);
  assert.deepEqual(
    groups.find(({ id }) => id === "word-games").children.map(({ id }) => id),
    ["word-unscrambler", "anagram-architect", "anagram-animator", "words-with-friends-solver", "crossword-solver", "wordiply-solver", "wordle-helper", "antiwordle-solver", "absurdle-solver", "quordle-solver", "octordle-solver", "sedecordle-solver"],
  );
  assert.equal(leaves.length, 40);
  assert.equal(new Set(leaves.map(({ id }) => id)).size, leaves.length);
});

test("the All Tools page renders manifest-owned capability disclosures", () => {
  const html = fs.readFileSync(path.join(siteRoot, "tools", "index.html"), "utf8");
  const manifest = JSON.parse(fs.readFileSync(path.join(siteRoot, "assets", "wasm", "menu", "tools-manifest.json"), "utf8"));
  const leaves = [];
  const collectLeaves = (items) => items.forEach((item) => item.children?.length ? collectLeaves(item.children) : leaves.push(item));
  collectLeaves(manifest);

  const internalTiles = [...html.matchAll(/<a class="directory-tool" data-tool-id="[^"]+"[\s\S]*?<\/a>/g)].map(([tile]) => tile);
  assert.equal(internalTiles.length, leaves.length);
  assert.ok(internalTiles.every((tile) => tile.includes('class="directory-tool__capabilities"')));
  for (const tool of leaves) {
    assert.match(html, new RegExp(`data-tool-id="${tool.id}"[\\s\\S]*?aria-label="Capabilities"`));
    for (const capability of tool.capabilities) assert.ok(html.includes(capability.replaceAll("&", "&amp;")));
  }
});

test("the menu loader versions its CSS and WASM dependencies", () => {
  const loader = fs.readFileSync(path.join(siteRoot, "assets", "wasm", "menu", "menu.js"), "utf8");
  const source = fs.readFileSync(path.join(siteRoot, "wasm", "menu-engine", "src", "menu.rs"), "utf8");

  assert.match(loader, /const menuAssetVersion = new URL\(import\.meta\.url\)\.search;/);
  assert.match(loader, /stylesheet\.href = menuAssetUrl\("menu\.css"\)\.href;/);
  assert.match(loader, /__wbg_init\(\{ module_or_path: menuAssetUrl\("menu_bg\.wasm"\) \}\)/);
  assert.match(loader, /Failed to initialize the MonkeyTactics navigation/);
  assert.match(source, /tools-manifest\.json\?v=20260915-anagram-architect/);
});

test("the menu provides versioned browser-local favorites", () => {
  const source = fs.readFileSync(path.join(siteRoot, "wasm", "menu-engine", "src", "menu.rs"), "utf8");
  const css = fs.readFileSync(path.join(siteRoot, "wasm", "menu-engine", "menu.css"), "utf8");
  assert.match(source, /monkeytactics\.menu-favorites/);
  assert.match(source, /const FAVORITES_VERSION: u8 = 1/);
  assert.match(source, /const MAX_FAVORITES: usize = 12/);
  assert.match(source, /aria-pressed/);
  assert.match(source, /Add \{favorite_label\} to favorites/);
  assert.match(css, /\.mt-favorites/);
  assert.match(css, /\.mt-favorite-toggle\[aria-pressed="true"\]/);
});

test("the menu glass treatment respects reduced-motion and blur fallbacks", () => {
  const source = fs.readFileSync(path.join(siteRoot, "wasm", "menu-engine", "src", "menu.rs"), "utf8");
  const css = fs.readFileSync(path.join(siteRoot, "wasm", "menu-engine", "menu.css"), "utf8");
  assert.match(source, /class:open=move \|\| mobile_open\.get\(\)/);
  assert.match(css, /backdrop-filter: blur\(24px\) saturate\(155%\)/);
  assert.match(css, /@keyframes mt-star-pop/);
  assert.match(css, /@keyframes mt-section-in/);
  assert.match(css, /@supports not \(\(backdrop-filter:/);
  assert.match(css, /@media \(prefers-reduced-motion: reduce\)[\s\S]*?\.mt-mobile-drawer \*/);
});

test("the open mobile menu owns the only vertical scroll container", () => {
  const css = fs.readFileSync(path.join(siteRoot, "wasm", "menu-engine", "menu.css"), "utf8");
  assert.match(css, /html:has\(\.mt-mobile-drawer\.open\),[\s\S]*?overflow: hidden/);
  assert.match(css, /\.mt-mobile-drawer \{[\s\S]*?box-sizing: border-box/);
  assert.match(css, /\.mt-mobile-drawer \{[\s\S]*?bottom: 0/);
  assert.match(css, /\.mt-mobile-drawer \{[\s\S]*?overscroll-behavior: contain/);
});

test("the menu prioritizes personal tools and keeps all five apps collapsed", () => {
  const source = fs.readFileSync(path.join(siteRoot, "wasm/menu-engine/src/menu.rs"), "utf8");
  assert.match(source, /class="mt-favorites"[\s\S]*class="mt-recent"[\s\S]*class="mt-groups"[\s\S]*<details class="mt-applications">/);
  const appLinks = [...source.slice(source.indexOf("const APPS:"), source.indexOf("fn recent_ids")).matchAll(/"(https:[^"]+)"/g)].map(match => match[1]);
  assert.deepEqual(appLinks, ["https://ironwoodchess.com/", "https://snipsecure.monkeytactics.com/", "https://qrstudio.monkeytactics.com/", "https://dupeharbor.monkeytactics.com/", "https://commander.monkeytactics.com/"]);
  assert.match(source, /APPS\.len\(\)/);
  assert.match(source, /Private play and Stockfish analysis/);
  assert.match(source, /Advanced QR design workspace/);
});

test("the deployed menu includes the interaction code, artwork and current stylesheet", () => {
  const source = file => fs.readFileSync(path.join(siteRoot, "wasm/menu-engine", file), "utf8").replaceAll("\r\n", "\n");
  const deployed = file => fs.readFileSync(path.join(siteRoot, "assets/wasm/menu", file), "utf8").replaceAll("\r\n", "\n");
  assert.equal(deployed("menu.css"), source("menu.css"));
  assert.ok(deployed("menu.js").includes(source("interactions.js")));
  assert.ok(deployed("menu.js").includes("mt-face"));
});

test("the All Tools page mirrors the WASM menu hierarchy", () => {
  const html = fs.readFileSync(path.join(siteRoot, "tools", "index.html"), "utf8");

  const categories = [
    ["finance", "Finance", 3], ["health", "Health &amp; Body", 3],
    ["construction", "Construction", 7], ["word-games", "Word Games", 12],
    ["productivity", "Productivity", 3], ["utilities", "Utilities", 4],
    ["qr", "QR Tools", 2], ["labs", "Labs", 1],
    ["batch-automation", "Batch &amp; Automation", 5], ["applications", "Applications", 5],
  ];
  const sections = [...html.matchAll(/<section class="directory-group" id="([^"]+)"[^>]*>([\s\S]*?)<\/section>/g)];
  assert.deepEqual(sections.map(m => m[1]), categories.map(c => c[0]));
  for (const [i, [id, label, count]] of categories.entries()) {
    const section = sections[i][2];
    assert.ok(section.includes(label + " <span>" + count + "</span>"));
    assert.equal(section.match(/class="directory-tool"/g).length, count);
    assert.ok(html.includes('href="#' + id + '"'));
  }
  for (const legacy of ["generators", "calculators", "text-data"]) {
    assert.ok(html.includes('id="' + legacy + '"'));
  }
  const art = [...html.matchAll(/<svg class="tool-art"[^>]*>(.*?)<\/svg>/g)];
  assert.equal(new Set(art.map(m => m[1])).size, 40);
  assert.ok(art.every(m => m[1].includes('class="part ')));
  assert.equal(html.match(/class="pin"/g).length,40);

  const tiles = html.match(/class="directory-tool"/g) || [];
  assert.equal(tiles.length, 45);
  assert.equal(Number(html.match(/id="visibleCount">(\d+)/)[1]), tiles.length);
  const applications = html.match(/<section[^>]+id="applications"[\s\S]*?<\/section>/)[0];
  const appLinks = [...applications.matchAll(/<a class="directory-tool" data-application href="([^"]+)"/g)].map(([, url]) => url);
  const homepage = fs.readFileSync(path.join(siteRoot, "index.html"), "utf8");
  const featuredLinks = [...homepage.matchAll(/<article class="home-app [^"]+">[\s\S]*?<a href="([^"]+)"/g)].map(([, url]) => url);
  // The homepage features a subset of the full application directory.
  assert.deepEqual(appLinks.toSorted(), [...featuredLinks, "https://dupeharbor.monkeytactics.com/"].toSorted());
  assert.doesNotMatch(html, /class="filter-tab/);
});

test("directory installation badges correspond to dedicated tool manifests", () => {
  const html = fs.readFileSync(path.join(siteRoot, "tools/index.html"), "utf8");
  const primary = html.split('<section class="directory-group" id="batch-automation"')[0];
  const cards = [...primary.matchAll(/<article class="dir-card" data-id="([^"]+)" data-tags="([^"]*)"/g)];
  assert.equal(cards.length, 35);
  for (const [, id, tags] of cards) {
    const page = fs.readFileSync(path.join(siteRoot, "tools", id + ".html"), "utf8");
    const manifest = page.match(/<link rel="manifest" href="([^"]+)"/)?.[1];
    const dedicated = Boolean(manifest && manifest !== "/site.webmanifest");
    assert.equal(tags.includes("Installable"), dedicated, id);
    if (dedicated) assert.ok(fs.existsSync(path.join(siteRoot, manifest)), id);
  }
});

test("site-wide references describe the Batt and Blown Insulation Calculator", () => {
  const expectedName = /Batt (?:&amp;|&) Blown Insulation Calculator/;
  for (const relativePath of [
    "README.md",
    "sitemap.html",
    "tools/construction.html",
    "tools/index.html",
    "tools/drywall-calculator.html",
    "tools/paint-calculator.html",
    "tools/roofing-shingle-calculator.html",
    "assets/wasm/menu/tools-manifest.json",
  ]) {
    const content = fs.readFileSync(path.join(siteRoot, relativePath), "utf8");
    assert.match(content, expectedName, `${relativePath} must use the current calculator name`);
  }
  const construction = fs.readFileSync(path.join(siteRoot, "tools", "construction.html"), "utf8");
  assert.match(construction, /batt packages or blown-in bags, R-value, depth, load, and cost/i);
});

test("the homepage features eight pinnable tools and four apps", () => {
  const html = fs.readFileSync(path.join(siteRoot, "index.html"), "utf8");
  const css = fs.readFileSync(path.join(siteRoot, "assets/css/pages/home.css"), "utf8");
  const cards = [...html.matchAll(/<article class="featured-tool"><a href="\/tools\/([^"]+)">.*?<h3>(.*?)<\/h3>.*?data-pin="([^"]+)"/g)];
  assert.deepEqual(cards.map(match => match[2]), [
    "Password Generator", "Mortgage Calculator", "Wordle Solver", "QR Code Decoder",
    "Compound Interest", "Word &amp; Character Counter", "Unit Converter", "Anagram Architect",
  ]);
  for (const [, slug, , pin] of cards) assert.equal(slug, pin);
  const apps = [...html.matchAll(/<article class="home-app [^"]+">.*?<h3>(.*?)<\/h3>/g)];
  assert.deepEqual(apps.map(match => match[1]), ["Monkey Commander", "Ironwood Chess", "SnipSecure", "QR Studio"]);
  assert.match(html, /Phone import requires Google Sign-In/);
  assert.equal(html.match(/class="orbit-tool"/g).length, 7);
  assert.equal(html.match(/<small>Updated<\/small>/g).length, 3);
  assert.match(css, /prefers-reduced-motion/);
  assert.match(css, /\.motion-paused/);
  assert.match(html, /home\.css\?v=20261223-3/);
});

test("homepage categories link to their directories with tool counts", () => {
  const html = fs.readFileSync(path.join(siteRoot, "index.html"), "utf8");
  const links = [...html.matchAll(/class="category" href="\/tools\/([^"]+)">.*?<small>(\d+) tools?<\/small>/g)];
  assert.deepEqual(links.map(([, route, count]) => [route, Number(count)]), [
    ["finance", 3], ["health", 3], ["construction", 7], ["#word-games", 12],
    ["productivity", 3], ["utilities", 12], ["?category=qr", 2], ["labs", 1],
  ]);
});

test("the flagship word and QR tools use the mortgage-inspired presentation", () => {
  for (const name of ["word-unscrambler.html", "words-with-friends-solver.html", "qr-code-generator.html"]) {
    const html = fs.readFileSync(path.join(siteRoot, "tools", name), "utf8");
    assert.match(html, /class="premium-tool-page [^"]+"/);
    assert.match(html, /class="premium-tool-hero"/);
    assert.match(html, /class="premium-hero-grid"/);
    assert.match(html, /premium-tool\.css/);
  }
});

test("the Password Generator uses the premium generator presentation", () => {
  const html = fs.readFileSync(path.join(siteRoot, "tools", "password-generator.html"), "utf8");
  assert.match(html, /class="premium-tool-page password-tool-page"/);
  assert.match(html, /class="premium-tool-hero"/);
  assert.match(html, /01 \/ Generate/);
  assert.match(html, /Web Crypto powered/);
});

test("the Tip Calculator uses the premium calculator presentation", () => {
  const html = fs.readFileSync(path.join(siteRoot, "tools", "tip-calculator.html"), "utf8");
  assert.match(html, /class="premium-tool-page tip-tool-page"/);
  assert.match(html, /class="premium-tool-hero"/);
  assert.match(html, /class="tip-calculator-section"/);
  assert.match(html, /01 \/ Calculate/);
  assert.match(html, /Tax-aware tipping/);
  assert.doesNotMatch(html, /Top Display Ad/);
  assert.equal((html.match(/class="ad-container"/g) || []).length, 0);
});

test("the Date Difference Calculator uses the premium planning presentation", () => {
  const html = fs.readFileSync(path.join(siteRoot, "tools", "date-difference-calculator.html"), "utf8");
  assert.match(html, /class="premium-tool-page date-tool-page"/);
  assert.match(html, /class="premium-tool-hero"/);
  assert.match(html, /class="date-calculator-section"/);
  assert.match(html, /01 \/ Plan/);
  assert.match(html, /Holiday-aware calculations/);
  assert.match(html, /<title>Date Difference &amp; Business Days Calculator<\/title>/);
  assert.match(html, /Add calendar days or business days to a date/);
  assert.match(html, /Plan project phases, dependencies, and business-day deadlines/);
  assert.match(html, /"featureList"/);
  assert.match(html, /id="phaseList"/);
  assert.match(html, /Software project/);
  assert.match(html, /data-phase-field="dependencyRule"/);
  assert.match(html, /Download phases CSV/);
  assert.match(html, /Download calendar ICS/);
  assert.match(html, /params\.set\('phases'/);
  assert.match(html, /class="tool-widget" data-focus-mode data-focus-mode-label="Date Difference Calculator"/);
  assert.match(html, /assets\/css\/shared\/focus-mode\.css\?v=/);
  assert.match(html, /assets\/js\/shared\/focus-mode\.js\?v=/);
  assert.doesNotMatch(html, /Top Display Ad/);
  assert.equal((html.match(/class="ad-container"/g) || []).length, 0);
});

test("the Time Zone Converter uses the premium meeting presentation", () => {
  const html = fs.readFileSync(path.join(siteRoot, "tools", "time-zone-converter.html"), "utf8");
  assert.match(html, /class="premium-tool-page timezone-tool-page"/);
  assert.match(html, /class="premium-tool-hero"/);
  assert.match(html, /class="timezone-calculator-section"/);
  assert.match(html, /01 \/ Coordinate/);
  assert.match(html, /DST-aware conversion/);
  assert.doesNotMatch(html, /Top Display Ad/);
  assert.equal((html.match(/class="ad-container"/g) || []).length, 0);
});

test("the BMI Calculator uses the premium health presentation", () => {
  const html = fs.readFileSync(path.join(siteRoot, "tools", "bmi-calculator.html"), "utf8");
  assert.match(html, /class="premium-tool-page bmi-tool-page"/);
  assert.match(html, /class="premium-tool-hero"/);
  assert.match(html, /class="bmi-calculator-section"/);
  assert.match(html, /01 \/ Measure/);
  assert.match(html, /02 \/ Understand/);
  assert.match(html, /Instant live results/);
  assert.match(html, /class="tool-widget" data-focus-mode data-focus-mode-label="BMI Calculator"/);
  assert.match(html, /assets\/css\/shared\/focus-mode\.css\?v=/);
  assert.match(html, /assets\/js\/shared\/focus-mode\.js\?v=/);
  assert.doesNotMatch(html, /Top Display Ad/);
  assert.equal((html.match(/class="ad-container"/g) || []).length, 0);
});

test("the Daily Energy Needs Calculator uses the premium health presentation", () => {
  const html = fs.readFileSync(path.join(siteRoot, "tools", "calorie-calculator.html"), "utf8");
  assert.match(html, /premium-tool-page energy-tool-page/);
  assert.match(html, /class="premium-tool-hero"/);
  assert.match(html, /energy-calculator-section/);
  assert.match(html, /01 \/ Estimate/);
  assert.match(html, /BMR &amp; TDEE estimates/);
  assert.doesNotMatch(html, /Top Display Ad/);
  assert.equal((html.match(/class="ad-container/g) || []).length, 0);
});

test("the Age Calculator uses the premium milestone presentation", () => {
  const html = fs.readFileSync(path.join(siteRoot, "tools", "age-calculator.html"), "utf8");
  assert.match(html, /class="premium-tool-page age-tool-page"/);
  assert.match(html, /class="premium-tool-hero"/);
  assert.match(html, /class="age-calculator-section"/);
  assert.match(html, /01 \/ Calculate/);
  assert.match(html, /Exact years, months &amp; days/);
  assert.match(html, /class="tool-widget" data-focus-mode data-focus-mode-label="Age Calculator"/);
  assert.match(html, /assets\/css\/shared\/focus-mode\.css\?v=/);
  assert.match(html, /assets\/js\/shared\/focus-mode\.js\?v=/);
  assert.doesNotMatch(html, /Top Display Ad/);
  assert.equal((html.match(/class="ad-container"/g) || []).length, 0);
});

test("the QR Code Decoder uses the premium private scanning presentation", () => {
  const html = fs.readFileSync(path.join(siteRoot, "tools", "qr-code-decoder.html"), "utf8");
  assert.match(html, /class="premium-tool-page qr-decoder-tool-page"/);
  assert.match(html, /class="premium-tool-hero"/);
  assert.match(html, /class="qr-decoder-section"/);
  assert.match(html, /01 \/ Decode/);
  assert.match(html, /QR &amp; barcode detection/);
  assert.doesNotMatch(html, /Top Display Ad/);
  assert.equal((html.match(/class="ad-container"/g) || []).length, 0);
});

test("the OCR Utility uses the premium private recognition presentation", () => {
  const html = fs.readFileSync(path.join(siteRoot, "tools", "ocr-utility.html"), "utf8");
  assert.match(html, /<title>Free Online OCR for Images &amp; PDFs \| MonkeyTactics<\/title>/);
  assert.match(html, /meta name="description" content="Extract text from images and PDFs/);
  assert.match(html, /meta property="og:title"/);
  assert.match(html, /"@type": "WebApplication"/);
  assert.match(html, /"@type": "FAQPage"/);
  assert.match(html, /"dateModified": "2026-12-21"/);
  assert.match(html, /class="premium-tool-page ocr-tool-page"/);
  assert.match(html, /class="premium-tool-hero"/);
  assert.match(html, /class="ocr-workspace-intro"/);
  assert.match(html, /01 \/ Extract/);
  assert.match(html, /Local Tesseract\.js OCR/);
  assert.match(html, /Private OCR with document-grade cropping tools/);
  assert.match(html, /tesseract\.js@7\.0\.0/);
  assert.match(html, /id="preprocessMode"/);
  assert.match(html, /id="layoutMode"/);
  assert.match(html, /id="contentMode"/);
  assert.match(html, /id="textWeight"/);
  assert.match(html, /id="deskewToggle"/);
  assert.match(html, /<details id="ocrSettings" class="ocr-settings">/);
  assert.match(html, /id="mobileScanStatus"/);
  assert.match(html, /id="mobileAdjustButton"/);
  assert.match(html, /id="mobileUseScanButton"[^>]*>Use Scan</);
  assert.match(html, /id="cropMode"/);
  assert.match(html, /cropMode: "auto"/);
  assert.match(html, /function detectDocumentBoundary\(\)/);
  assert.match(html, /Document detected. Check the four corners/);
  assert.match(html, /else if \(detectDocumentBoundary\(\)\) \{[^}]+\} else \{\s*detectTextRegions\(true\)/);
  assert.match(html, /id="restoreSettings"[^>]*>Restore defaults/);
  assert.match(html, /id="pasteTab"/);
  assert.match(html, /id="urlTab"/);
  assert.match(html, /id="pasteButton"/);
  assert.match(html, /id="imageUrl"/);
  assert.match(html, /id="imageProgressModal" role="dialog" aria-modal="true"/);
  assert.match(html, /aria-label="Image preparation progress"/);
  assert.match(html, /function showImageProgress/);
  assert.match(html, /function updateImageProgress/);
  assert.match(html, /Converting HEIC image locally/);
  assert.match(html, /Converting PDF page to an image/);
  assert.match(html, /async function pasteImage/);
  assert.match(html, /function loadImageUrl/);
  assert.match(html, /id="cropModal" role="dialog" aria-modal="true"/);
  assert.match(html, /id="closeCropButton"/);
  assert.match(html, /data-crop-ratio="1"/);
  assert.match(html, /data-crop-ratio="1\.333333"/);
  assert.match(html, /data-crop-ratio="1\.777778"/);
  assert.match(html, /data-crop-ratio="1\.5"/);
  assert.match(html, /data-crop-ratio="1\.25"/);
  assert.match(html, /id="detectTextButton"/);
  assert.match(html, /async function detectTextRegions/);
  assert.match(html, /\{ text: false, blocks: true \}/);
  assert.doesNotMatch(html, /collectDetectedBoxes\(result\.data\.blocks\)\.slice\(0, 8\)/);
  assert.match(html, /All detected text regions removed/);
  assert.match(html, /id="zoomOutButton"/);
  assert.match(html, /id="zoomInButton"/);
  assert.match(html, /const MIN_CROP_ZOOM = 0\.25/);
  assert.match(html, /cropZoom < 1 \? "0" : "100%"/);
  assert.match(html, /id="snapEdgesButton"/);
  assert.match(html, /Cyan rule-of-thirds guides/);
  assert.match(html, /rgba\(34, 211, 238, 0\.96\)/);
  assert.match(html, /id="recropButton"/);
  assert.match(html, /function openRecropEditor/);
  assert.match(html, /application\/pdf/);
  assert.match(html, /id="pdfPageControls"/);
  assert.match(html, /async function loadPdfFile/);
  assert.match(html, /pdf\.worker\.min\.mjs/);
  const loadFileBody = html.slice(html.indexOf("async function loadFile"), html.indexOf("async function pasteImage"));
  assert.match(loadFileBody, /if \(pdfInput\) \{\s*await loadPdfFile\(file\);\s*return;\s*\}/);
  const pasteImageBody = html.slice(html.indexOf("async function pasteImage"), html.indexOf("async function loadImageUrl"));
  assert.doesNotMatch(pasteImageBody, /pdfInput|loadPdfFile\(file\)/);
  assert.match(html, /function snapCropToEdges/);
  assert.match(html, /function autoTrimBorders/);
  assert.match(html, /const borderLuminance/);
  assert.match(html, /Math\.abs\(pixels\[offset\] - borderColor\[0\]\)/);
  assert.match(html, /Detects white, black, and other uniform outer borders/);
  assert.match(html, /function createMultiRegionCropCanvas/);
  assert.match(html, /function createMultiRegionSourceCanvases/);
  assert.match(html, /if \(multiRegionEnabled && detectedRegions\.length\) return createMultiRegionCropCanvas\(\)/);
  assert.match(html, /regions combined and ready for OCR/);
  assert.match(html, /Recognizing region " \+ \(index \+ 1\) \+ " of "/);
  assert.match(html, /regionResults\.filter/);
  assert.match(html, /join\("\\n\\n"\)/);
  const croppingModesCard = html.slice(html.indexOf('<h4>Cropping modes</h4>'), html.indexOf('<h4>Precision tools</h4>'));
  assert.match(croppingModesCard, /<h5>Regions<\/h5>/);
  assert.match(croppingModesCard, /id="multiRegionButton"/);
  assert.match(croppingModesCard, /id="detectedRegionControls"/);
  assert.match(croppingModesCard, /id="addRegionButton"/);
  assert.match(html, /className = "region-remove"/);
  assert.match(html, /aria-label", "Delete region "/);
  assert.match(html, /function zoomCropAtPoint/);
  assert.match(html, /classList\.add\("is-panning"\)/);
  assert.match(html, /cropSpacePressed/);
  assert.match(html, /event\.key\.startsWith\("Arrow"\)/);
  assert.match(html, /class="nudge-keypad"/);
  assert.match(html, /\[data-nudge="up"\] \{ grid-column: 2; grid-row: 1; \}/);
  assert.match(html, /\[data-nudge="left"\] \{ grid-column: 1; grid-row: 2; \}/);
  assert.match(html, /hold Space and drag to pan/i);
  assert.match(html, /function resetCropAdjustments/);
  assert.match(html, /let originalCropSourceCanvas = null/);
  assert.match(html, /prepareCropEditor\(cropSourceKind, cropSourceName, true\)/);
  assert.match(html, /Crop controls and rotation reset/);
  assert.match(html, /function cycleCropZoom/);
  assert.match(html, /<kbd>C<\/kbd> Crop/);
  assert.match(html, /<kbd>H<\/kbd> Hand mode/);
  assert.match(html, /<kbd>Esc<\/kbd> Reset crop/);
  assert.match(html, /Crop moved by 1 image pixel/);
  assert.match(html, /body\.classList\.add\("has-crop-modal"\)/);
  assert.match(html, /assets\/js\/vendor\/heic-to-1\.5\.2\.js/);
  assert.match(html, /\.heic,\.heif/);
  assert.match(html, /function isHeicLikeBlob/);
  assert.match(html, /async function normalizeHeicBlob/);
  assert.match(html, /function adaptiveThreshold/);
  assert.match(html, /function estimateDeskew/);
  assert.match(html, /tessedit_pageseg_mode/);
  assert.match(html, /user_defined_dpi: "300"/);
  assert.match(html, /const OCR_BORDER = 16/);
  const toolsDirectory = fs.readFileSync(path.join(siteRoot, "tools", "index.html"), "utf8");
  const productivity = fs.readFileSync(path.join(siteRoot, "tools", "productivity.html"), "utf8");
  const wordCounter = fs.readFileSync(path.join(siteRoot, "tools", "word-character-counter.html"), "utf8");
  const toolSitemap = fs.readFileSync(path.join(siteRoot, "sitemap-tools.xml"), "utf8");
  assert.match(toolsDirectory, /Image &amp; PDF OCR Utility/);
  assert.match(productivity, /HEIC and HEIF\s+images are converted in the browser/);
  assert.match(productivity, /https:\/\/monkeytactics\.com\/tools\/ocr-utility"/);
  assert.match(wordCounter, /Extract editable text from images, HEIC files, PDFs/);
  assert.ok(toolSitemap.match(/<loc>https:\/\/monkeytactics\.com\/tools\/ocr-utility<\/loc>\s*<lastmod>([0-9-]+)<\/lastmod>/)?.[1] >= "2026-12-23", "ocr-utility sitemap date");
  assert.doesNotMatch(html, /Top Display Ad/);
  assert.equal((html.match(/class="ad-container"/g) || []).length, 0);
});

test("all construction calculators use the premium estimating presentation", () => {
  const constructionPages = [
    "concrete-calculator.html",
    "drywall-calculator.html",
    "paint-calculator.html",
    "tile-calculator.html",
    "roofing-shingle-calculator.html",
    "lumber-board-foot-calculator.html",
    "insulation-calculator.html",
  ];

  for (const name of constructionPages) {
    const html = fs.readFileSync(path.join(siteRoot, "tools", name), "utf8");
    assert.match(html, /construction-calculator-page premium-tool-page construction-premium-page/);
    assert.match(html, /class="premium-tool-hero"/);
    assert.match(html, /construction-calculator-section/);
    assert.match(html, /01 \/ Estimate/);
    assert.doesNotMatch(html, /Top Display Ad/);
    assert.equal((html.match(/class="ad-container"/g) || []).length, 0, `${name} should not contain an ad slot`);
  }
});

test("the Word and Character Counter uses the premium text analysis presentation", () => {
  const html = fs.readFileSync(path.join(siteRoot, "tools", "word-character-counter.html"), "utf8");
  assert.match(html, /class="premium-tool-page counter-tool-page"/);
  assert.match(html, /class="premium-tool-hero"/);
  assert.match(html, /class="counter-workspace-section"/);
  assert.match(html, /id="calc-heading">Writing desk<\/h2>/);
  assert.match(html, /class="counter-live">Live<\/span>/);
  assert.match(html, /href="\/assets\/css\/tools\/word-character-counter\.css\?v=[^"]+"/);
  assert.match(html, /src="\/assets\/images\/writing-notebook\.svg\?v=[^"]+"/);
  assert.doesNotMatch(html, /Top Display Ad/);
  assert.equal((html.match(/class="ad-container"/g) || []).length, 0);
});

test("the Word and Character Counter keeps analysis controls inside mobile viewports", () => {
  const html = fs.readFileSync(path.join(siteRoot, "tools", "word-character-counter.html"), "utf8");
  assert.match(html, /\.calc-layout > \*,[\s\S]*?\.results-col \{ min-width: 0; \}/);
  assert.match(html, /\.textarea-actions \{[\s\S]*?display: flex;[\s\S]*?flex-wrap: wrap;/);
  assert.match(html, /\.textarea-actions \.btn-ghost \{[\s\S]*?width: auto;[\s\S]*?flex: 0 0 auto;/);
  assert.match(html, /#resultsCards \{[\s\S]*?grid-template-columns: repeat\(2, minmax\(0, 1fr\)\);[\s\S]*?overflow-x: visible;/);
  assert.match(html, /\.analysis-card-grid \{[\s\S]*?grid-template-columns: repeat\(2, minmax\(0, 1fr\)\);[\s\S]*?overflow-x: visible;/);
  assert.match(html, /\.keywords-heading-row \{ align-items: flex-start; flex-direction: column; \}/);
});

test("the Unit Converter uses the premium measurement presentation", () => {
  const html = fs.readFileSync(path.join(siteRoot, "tools", "unit-converter.html"), "utf8");
  assert.match(html, /class="premium-tool-page unit-tool-page"/);
  assert.match(html, /class="premium-tool-hero"/);
  assert.match(html, /class="unit-workspace-section"/);
  assert.match(html, /01 \/ Convert/);
  assert.match(html, /Metric &amp; imperial/);
  assert.doesNotMatch(html, /Top Display Ad/);
  assert.equal((html.match(/class="ad-container"/g) || []).length, 0);
});

test("the Percentage Calculator uses the premium percentage presentation", () => {
  const html = fs.readFileSync(path.join(siteRoot, "tools", "percentage-calculator.html"), "utf8");
  assert.match(html, /class="premium-tool-page percentage-tool-page"/);
  assert.match(html, /class="premium-tool-hero"/);
  assert.match(html, /class="percentage-workspace-section"/);
  assert.match(html, /01 \/ Calculate/);
  assert.match(html, /Three calculation modes/);
  assert.doesNotMatch(html, /Top Display Ad/);
  assert.equal((html.match(/class="ad-container"/g) || []).length, 0);
});

test("site pages do not contain bottom advertisement slots", () => {
  for (const file of pageFiles) {
    const html = fs.readFileSync(file, "utf8");
    assert.doesNotMatch(html, /AdSense: Bottom Display Ad|ad-container--bottom/, `${file} should not contain a bottom ad slot`);
  }

  for (const name of ["index.html", path.join("tools", "index.html")]) {
    const html = fs.readFileSync(path.join(siteRoot, name), "utf8");
    assert.equal((html.match(/class="ad-container"/g) || []).length, 0, `${name} should not contain an ad slot`);
  }
});

test("the All Tools directory reinforces the compound calculator search intent", () => {
  const html = fs.readFileSync(path.join(siteRoot, "tools", "index.html"), "utf8");
  const manifest = fs.readFileSync(path.join(siteRoot, "assets", "wasm", "menu", "tools-manifest.json"), "utf8");
  const toolSitemap = fs.readFileSync(path.join(siteRoot, "sitemap-tools.xml"), "utf8");
  assert.match(html, /data-search="finance compound interest monthly contributions future value investment growth calculator savings growth interest projection"/);
  assert.match(html, /<small>Calculate future savings and investment growth with monthly contributions\.<\/small>/);
  assert.match(manifest, /"description":"Calculate future savings and investment growth with monthly contributions\."/);
  assert.match(manifest, /"compound interest with monthly contributions","investment growth calculator"/);
  const directoryDate = html.match(/<meta name="date" content="(\d{4}-\d{2}-\d{2})"/)[1];
  const sitemapDate = toolSitemap.match(/<loc>https:\/\/monkeytactics\.com\/tools\/<\/loc>\s*<lastmod>([^<]+)<\/lastmod>/)[1];
  assert.equal(sitemapDate, directoryDate);
});

test("the Mortgage Calculator identifies its author and review scope", () => {
  const html = fs.readFileSync(path.join(siteRoot, "tools", "loan-mortgage-calculator.html"), "utf8");
  const css = fs.readFileSync(path.join(siteRoot, "assets", "css", "tools", "mortgage-calculator.css"), "utf8");
  assert.match(html, /<meta name="author" content="Adriaan Greyling">/);
  assert.match(html, /id="mortgage-methodology-heading">Methodology &amp; limitations<\/h2>/);
  assert.match(html, /<strong>Author and reviewer:<\/strong> <a href="\/about" rel="author">Adriaan Greyling<\/a>/);
  assert.match(html, /He does not hold financial planning, mortgage, lending, tax, or accounting credentials/);
  assert.match(html, /His review covers the mortgage formula implementation, amortization behavior, and software calculations/);
  assert.match(html, /"reviewedBy":\{"@type":"Person","name":"Adriaan Greyling"/);
  assert.match(html, /"dateModified":"2026-08-31"/);
  assert.match(css, /\.methodology\{margin-top:2\.5rem;padding:\.25rem 1rem 1rem;/);
  assert.match(html, /mortgage-calculator\.css\?v=20260831-methodology-spacing-1/);
});

test("the Compound Interest Calculator uses the premium growth presentation", () => {
  const html = fs.readFileSync(path.join(siteRoot, "tools", "compound-interest-calculator.html"), "utf8");
  const script = fs.readFileSync(path.join(siteRoot, "assets", "js", "tools", "compound-interest-calculator", "compound-interest-calculator.js"), "utf8");
  const chartScript = fs.readFileSync(path.join(siteRoot, "assets", "js", "tools", "compound-interest-calculator", "compound-interest-chart.js"), "utf8");
  const toolSitemap = fs.readFileSync(path.join(siteRoot, "sitemap-tools.xml"), "utf8");
  assert.match(html, /class="premium-tool-page compound-tool-page"/);
  assert.match(html, /<title>Compound Interest Calculator with Monthly Contributions<\/title>/);
  assert.match(html, /<h1 id="tool-heading">Compound Interest <span>Calculator<\/span><\/h1>/);
  assert.match(html, /Calculate future savings and investment growth with monthly contributions/);
  assert.match(html, /"url": "https:\/\/monkeytactics\.com\/tools\/compound-interest-calculator"/);
  assert.doesNotMatch(html, /compound-interest-calculator\.html#app/);
  assert.match(html, /How are monthly contributions calculated\?/);
  assert.match(html, /Why might another compound interest calculator show a different result\?/);
  assert.match(html, /Methodology and limitations/);
  assert.match(html, /<strong>Author and reviewer:<\/strong> <a href="\/about" rel="author">Adriaan Greyling<\/a>/);
  assert.match(html, /He does not hold financial planning, investment, tax, or accounting credentials/);
  assert.match(html, /His review covers the calculator's formula implementation, calculation behavior, and alignment with the cited methodology/);
  assert.match(html, /id="compound-examples-heading">Compound interest examples<\/h2>/);
  assert.match(html, /\$10,000 invested at 7% for 20 years/);
  assert.match(html, /\$200 monthly contribution for 30 years/);
  assert.match(html, /Daily versus monthly compounding/);
  assert.match(html, /7% return after 3% inflation/);
  assert.match(html, /How long does it take \$10,000 to double\?/);
  assert.match(html, /\$243,994\.20/);
  assert.match(html, /\$22,361\.52/);
  assert.match(html, /class="premium-tool-hero"/);
  assert.match(html, /class="compound-workspace-section"/);
  assert.match(html, /01 \/ Project/);
  assert.match(html, /Tax &amp; inflation aware/);
  assert.match(html, /id="compoundChartsSection"/);
  assert.match(html, /id="printScenarioSelect"/);
  assert.match(html, /id="compoundPrintReport"/);
  assert.match(html, /<span>MonkeyTactics<\/span><h2 id="compoundPrintTitle">/);
  assert.doesNotMatch(html, /MonkeyTactics Finance/);
  assert.match(html, /id="compoundPrintScenarioUrl"/);
  assert.match(html, /body\.print-growth > footer,/);
  assert.match(html, /body\.print-growth \.compound-print-url \{[\s\S]*display: block !important;/);
  assert.doesNotMatch(html, /body\.print-growth footer,/);
  assert.match(html, /id="compoundChartControls"/);
  assert.match(html, /data-chart-layer="nominal"/);
  assert.match(html, /data-chart-layer="real"/);
  assert.match(html, /data-chart-layer="composition"/);
  assert.match(html, /data-chart-layer="tax"/);
  assert.match(html, /id="compoundChartTooltip"/);
  assert.match(html, /id="compoundChartPin"/);
  assert.match(html, /id="compoundYearlyGrowthChart"/);
  assert.match(html, /body\.print-growth \.growth-actions \{ display: none !important; \}/);
  assert.match(html, /body\.print-growth #growthSection \{[\s\S]*break-before: page;[\s\S]*page-break-before: always;/);
  assert.doesNotMatch(html, /id="calcBtn"/);
  assert.match(script, /calculate_compound_scenario/);
  assert.match(script, /control\.addEventListener\("input", \(\) => runCalculation\(\)\)/);
  assert.match(script, /Done editing/);
  assert.match(script, /renderGrowthChart\(\[input\], \[result\], elements\.printGrowthChart/);
  assert.match(script, /input\.name === "Current plan" \? "Compound Interest Report"/);
  assert.match(script, /function publicScenarioUrl\(input\)/);
  assert.match(script, /elements\.printScenarioUrl\.textContent = publicScenarioUrl\(input\)/);
  assert.match(script, /initChart\(\{/);
  assert.match(script, /updateChart\(inputs, results\)/);
  assert.match(chartScript, /export function initChart/);
  assert.match(chartScript, /export function updateChart/);
  assert.match(chartScript, /export function addInteractions/);
  assert.match(chartScript, /Crossover: Interest exceeds contributions/);
  assert.match(chartScript, /addEventListener\("wheel"/);
  assert.match(chartScript, /addEventListener\("pointerdown"/);
  assert.match(chartScript, /const nominalDelta = rows\[1\]\.row\.nominal - rows\[0\]\.row\.nominal/);
  assert.match(chartScript, /const hidden = !layerVisible \|\| !scenarioVisible/);
  assert.doesNotMatch(html, /AdSense: Top/);
  assert.equal((html.match(/class="ad-container"/g) || []).length, 0);
  assert.ok(toolSitemap.match(/<loc>https:\/\/monkeytactics\.com\/tools\/compound-interest-calculator<\/loc>\s*<lastmod>([0-9-]+)<\/lastmod>/)?.[1] >= "2026-12-23", "compound-interest-calculator sitemap date");
  assert.doesNotMatch(toolSitemap, /<loc>https:\/\/monkeytactics\.com\/tools\/compound-interest-calculator\?/);
  assert.ok(toolSitemap.match(/<loc>https:\/\/monkeytactics\.com\/tools\/loan-mortgage-calculator<\/loc>\s*<lastmod>([0-9-]+)<\/lastmod>/)?.[1] >= "2026-12-23", "loan-mortgage-calculator sitemap date");
  assert.doesNotMatch(toolSitemap, /<loc>https:\/\/monkeytactics\.com\/tools\/loan-mortgage-calculator\?/);
});

test("the About page lists the Rust WebAssembly apps", () => {
  const html = fs.readFileSync(path.join(siteRoot, "about.html"), "utf8");
  assert.match(html, /<details class="about-tech">[\s\S]*Rust and WebAssembly/);
  assert.match(html, /href="\/privacy">privacy policy<\/a>/);
  assert.match(html, /id="founder-story"/);
  assert.match(html, /href="\/tools\/qr-code-decoder">QR Code Decoder<\/a>/);
  assert.match(html, /href="\/tools\/compound-interest-calculator">Compound Interest Calculator<\/a>/);
  assert.match(html, /href="\/tools\/password-generator">Password Generator<\/a>/);
  assert.match(html, /href="\/tools\/insulation-calculator">Batt &amp; Blown Insulation Calculator<\/a>/);
  assert.match(html, /href="\/tools\/words-with-friends-solver">Words With Friends Solver<\/a>/);
  assert.match(html, /href="\/tools\/crossword-solver">Crossword Solver<\/a>/);
  assert.match(html, /href="\/tools\/wordle-helper">Wordle Solver<\/a>/);
  assert.match(html, /href="\/tools\/anagram-architect">Anagram Architect<\/a>/);
  assert.match(html, /href="\/tools\/antiwordle-solver">Antiwordle Solver<\/a>/);
  assert.match(html, /href="\/tools\/absurdle-solver">Absurdle Solver<\/a>/);
  assert.match(html, /href="\/tools\/quordle-solver">Quordle Solver<\/a>/);
  assert.match(html, /href="\/tools\/sedecordle-solver">Sedecordle Solver<\/a>/);
  assert.match(html, /href="\/tools\/word-character-counter">Word &amp; Character Counter<\/a>/);
  assert.match(html, /href="\/tools\/octordle-solver">Octordle Solver<\/a>/);
  assert.match(html, /href="\/tools\/qr-code-generator">Advanced QR Code Generator<\/a>/);
  assert.match(html, /href="\/tools\/loan-mortgage-calculator">Loan &amp; Mortgage Calculator<\/a>/);
  assert.match(html, /href="\/tools\/word-unscrambler">Word Unscrambler<\/a>/);
});

test("featured pages are ad-free", () => {
  for (const name of ["index.html", "tools/word-unscrambler.html", "tools/qr-code-generator.html"]) {
    const html = fs.readFileSync(path.join(siteRoot, name), "utf8");
    assert.equal((html.match(/class="ad-container"/g) || []).length, 0, `${name} should not contain an ad slot`);
    assert.doesNotMatch(html, /Top Display Ad/);
  }
});

test("public pages omit third-party review banners", () => {
  for (const dir of [siteRoot, path.join(siteRoot, "tools")]) {
    for (const name of fs.readdirSync(dir).filter(name => name.endsWith(".html"))) {
      const html = fs.readFileSync(path.join(dir, name), "utf8");
      assert.doesNotMatch(html, /review-collector|trustpilot|tp\.widget\.bootstrap\.min\.js/i, name);
    }
  }
});
