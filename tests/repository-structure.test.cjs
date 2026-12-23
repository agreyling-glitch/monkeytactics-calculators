const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const test = require("node:test");

const siteRoot = path.resolve(__dirname, "..");

test("policy links resolve to existing pages, unique anchors and local notices", () => {
  for (const page of ["terms-of-service", "privacy", "third-party-notices"]) {
    const html = fs.readFileSync(path.join(siteRoot, page + ".html"), "utf8");
    const layout = html.split('class="policy-layout"')[1]?.split("</main>")[0];
    assert.ok(layout, page);
    const links = [...layout.matchAll(/href="([/#][^"]*)"/g)];
    assert.ok(links.some(([, href]) => href.startsWith("#")), page);
    for (const [, href] of links) {
      const [route, fragment] = href.split("#");
      const file = route === "/robots.txt" || route.startsWith("/assets/") || route.startsWith("/licenses/")
        ? route.slice(1) : route.slice(1) + ".html";
      const target = route ? fs.readFileSync(path.join(siteRoot, file), "utf8") : html;
      assert.ok(target.trim(), href);
      if (fragment) assert.equal(target.split('id="' + fragment + '"').length, 2, page + " link " + href);
    }
  }
});

test("repository uses the canonical source and deployment directories", () => {
  for (const retiredDirectory of ["public", "static", "src", "monkeytactics-wasm-menu"]) {
    assert.equal(
      fs.existsSync(path.join(siteRoot, retiredDirectory)),
      false,
      `${retiredDirectory}/ must not return as a competing source or deployment directory`,
    );
  }

  for (const requiredDirectory of [
    "apps/qr-studio",
    "assets/css/shared",
    "assets/css/pages",
    "assets/css/tools",
    "assets/js/shared",
    "assets/js/pages",
    "assets/js/tools",
    "assets/wasm/menu",
    "assets/wasm/mortgage",
    "assets/wasm/qr-code-generator",
    "assets/wasm/text-analyzer",
    "assets/wasm/word-unscrambler",
    "wasm/menu-engine",
    "wasm/mortgage-engine",
    "wasm/qr-code-generator-engine",
    "wasm/text-analyzer-engine",
    "wasm/word-unscrambler-engine",
  ]) {
    assert.ok(fs.statSync(path.join(siteRoot, requiredDirectory)).isDirectory(), requiredDirectory);
  }
});

test("tools contains production HTML routes only", () => {
  const entries = fs.readdirSync(path.join(siteRoot, "tools"), { withFileTypes: true });
  assert.ok(entries.length > 0);
  assert.deepEqual(
    entries.filter((entry) => entry.isDirectory()).map((entry) => entry.name),
    [],
    "tool implementation modules belong under assets/js/tools, not tools/",
  );
  assert.deepEqual(
    entries.filter((entry) => !entry.isDirectory() && !entry.name.endsWith(".html")).map((entry) => entry.name),
    [],
  );
});

test("authored CSS and JavaScript are assigned to explicit namespaces", () => {
  for (const directory of ["assets/css", "assets/js"]) {
    const flatFiles = fs
      .readdirSync(path.join(siteRoot, directory), { withFileTypes: true })
      .filter((entry) => entry.isFile())
      .map((entry) => entry.name);
    assert.deepEqual(flatFiles, [], `${directory}/ must not mix unclassified files with its namespaces`);
  }
});

test("every local HTML asset reference resolves", () => {
  const pages = [
    ...fs.readdirSync(siteRoot).filter((name) => name.endsWith(".html")).map((name) => path.join(siteRoot, name)),
    ...fs.readdirSync(path.join(siteRoot, "tools")).filter((name) => name.endsWith(".html")).map((name) => path.join(siteRoot, "tools", name)),
  ];

  for (const page of pages) {
    const html = fs.readFileSync(page, "utf8");
    for (const match of html.matchAll(/(?:src|href)=["']([^"'?#]+)/gi)) {
      const reference = match[1];
      if (!reference.startsWith("/assets/") && !reference.startsWith("../assets/")) continue;
      const target = reference.startsWith("/")
        ? path.join(siteRoot, ...reference.slice(1).split("/"))
        : path.resolve(path.dirname(page), reference);
      assert.ok(fs.existsSync(target), `${path.relative(siteRoot, page)} references missing ${reference}`);
    }
  }
});

test("every public page declares the complete favicon set", () => {
  const pages = [
    ...fs.readdirSync(siteRoot).filter((name) => name.endsWith(".html")).map((name) => path.join(siteRoot, name)),
    ...fs.readdirSync(path.join(siteRoot, "tools")).filter((name) => name.endsWith(".html")).map((name) => path.join(siteRoot, "tools", name)),
  ];
  const requiredDeclarations = [
    '<link rel="icon" type="image/svg+xml" href="/favicon.svg">',
    '<link rel="icon" href="/favicon.ico" sizes="any">',
    '<link rel="icon" type="image/png" sizes="32x32" href="/favicon-32x32.png">',
    '<link rel="icon" type="image/png" sizes="16x16" href="/favicon-16x16.png">',
    '<link rel="apple-touch-icon" sizes="180x180" href="/apple-touch-icon.png">',
    '<link rel="manifest" href="/site.webmanifest">',
  ];

  for (const page of pages) {
    const html = fs.readFileSync(page, "utf8");
    for (const declaration of requiredDeclarations) {
      const slug = path.basename(page, ".html");
      const isSolverApp = ["word-unscrambler", "words-with-friends-solver"].includes(slug);
      const hasAppManifest = isSolverApp || slug === "password-generator";
      let expected = declaration;
      if (isSolverApp) expected = expected.replace('/apple-touch-icon.png', '/assets/images/pwa/' + slug + '-180.png');
      if (hasAppManifest) expected = expected.replace('/site.webmanifest', '/' + slug + '.webmanifest');
      assert.ok(html.includes(expected), `${path.relative(siteRoot, page)} is missing ${expected}`);
    }
  }
});

test("public pages do not load advertising scripts or reserve ad slots", () => {
  for (const dir of [siteRoot, path.join(siteRoot, "tools"), path.join(siteRoot, "examples")]) {
    for (const name of fs.readdirSync(dir, { recursive: dir !== siteRoot }).filter(file => file.endsWith(".html"))) {
      const html = fs.readFileSync(path.join(dir, name), "utf8");
      assert.doesNotMatch(html, /shared\/ads\.js|adsbygoogle|googlesyndication\.com|class="ad-container\b/i, name);
    }
  }
});

test("account disclosures distinguish browser tools from standalone app enrollment", () => {
  const home = fs.readFileSync(path.join(siteRoot, "index.html"), "utf8");
  const policy = fs.readFileSync(path.join(siteRoot, "privacy.html"), "utf8");
  assert.match(home, /No account needed for browser tools/);
  assert.match(policy, /browser tools require no account/);
  const apps = policy.match(/<section aria-labelledby="standalone-applications">([\s\S]*?)<\/section>/)?.[1];
  assert.ok(apps);
  assert.match(apps, /without signing in[\s\S]*Import from phone[\s\S]*sign in with Google[\s\S]*prevent abuse[\s\S]*Cloudflare/);
  for (const url of ["https://snipsecure.monkeytactics.com/privacy", "https://ironwoodchess.com/privacy",
    "https://qrstudio.monkeytactics.com/", "https://commander.monkeytactics.com/"]) {
    assert.ok(apps.includes('href="' + url + '"'), url);
  }
});

test("every public page includes the canonical footer navigation", () => {
  require("node:child_process").execFileSync(process.execPath, [
    path.join(siteRoot, "scripts", "sync-site-footer.mjs"), "--check",
  ]);
  const pages = [
    ...fs.readdirSync(siteRoot).filter((name) => name.endsWith(".html")).map((name) => path.join(siteRoot, name)),
    ...fs.readdirSync(path.join(siteRoot, "tools")).filter((name) => name.endsWith(".html")).map((name) => path.join(siteRoot, "tools", name)),
  ];
  const requiredLinks = [
    'href="https://blog.monkeytactics.com/"',
    'href="/privacy"',
    'href="/terms-of-service"',
    'href="/third-party-notices"',
    'href="/about"',
    'href="/contact"',
    'href="/sitemap"',
  ];

  for (const page of pages) {
    const html = fs.readFileSync(page, "utf8");
    const relative = path.relative(siteRoot, page);
    const footer = html.match(/<footer id="site-footer">[\s\S]*?<\/footer>/g) || [];
    assert.equal(footer.length, 1, relative);
    assert.ok(footer[0].includes("Free browser tools. No account required."), relative);
    assert.match(html, /<body\b[^>]*id="top"/);
    assert.match(footer[0], /href="#top" aria-label="Back to top"/);
    assert.match(footer[0], /aria-label="Applications"/);
    assert.match(footer[0], /aria-label="Legal"/);
    assert.match(html, /(?:©|&copy;) 2026 MonkeyTactics/, `${relative} is missing the footer copyright`);
    assert.match(html, /<nav\b[^>]*aria-label="Footer navigation"/, `${relative} is missing labeled footer navigation`);
    for (const link of requiredLinks) {
      assert.ok(footer[0].includes(link), `${relative} is missing footer link ${link}`);
    }
  }
});

test("every absolute asset reference in authored code resolves", () => {
  const sourceFiles = [];
  const collect = (directory) => {
    for (const entry of fs.readdirSync(directory, { withFileTypes: true })) {
      const target = path.join(directory, entry.name);
      if (entry.isDirectory()) collect(target);
      else if (/\.(?:css|js|ts|tsx)$/.test(entry.name)) sourceFiles.push(target);
    }
  };
  collect(path.join(siteRoot, "assets", "js"));
  collect(path.join(siteRoot, "assets", "css"));
  collect(path.join(siteRoot, "apps"));

  for (const sourceFile of sourceFiles) {
    const source = fs.readFileSync(sourceFile, "utf8");
    for (const match of source.matchAll(/["'(](\/assets\/[^"')?#\s]+)/g)) {
      const target = path.join(siteRoot, ...match[1].slice(1).split("/"));
      assert.ok(fs.existsSync(target), `${path.relative(siteRoot, sourceFile)} references missing ${match[1]}`);
    }
  }
});

test("the canonical sitemap index includes tools without retired word maps", () => {
  const sitemap = fs.readFileSync(path.join(siteRoot, "sitemap.xml"), "utf8");
  assert.match(sitemap, /sitemap-tools\.xml/);
  assert.doesNotMatch(sitemap, /sitemap-words/);
  assert.ok(!fs.readdirSync(siteRoot).some((name) => /^sitemap-words-.*\.xml$/.test(name)));
});
