// Run npm run build:footer after editing the template. Keep static navigation
// available on every page, including offline copies and browsers without JS.
import { readdirSync, readFileSync, writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { join } from 'node:path';

const root = fileURLToPath(new URL('../', import.meta.url));
const check = process.argv.includes('--check');
const stylesheet = '<link rel="stylesheet" href="/assets/css/shared/site-footer.css?v=20261223-1">';
const template = `<footer id="site-footer">
    <div class="mt-foot-wrap">
      <div class="mt-foot-main">
        <div class="mt-foot-brand">
          <a class="mt-foot-home" href="/">
            <span class="mt-foot-monkey" aria-hidden="true"><img src="/favicon.svg" width="56" height="56" alt=""></span>
            <span>Monkey<span>Tactics</span></span>
          </a>
          <p>Free calculators &amp; everyday tools</p>
          <a class="mt-foot-privacy" href="/privacy">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 2 4 5v6q0 7 8 11 8-4 8-11V5zM8 12l3 3 5-6"/></svg>
            Free browser tools. No account required.
          </a>
        </div>
        <nav aria-label="Footer navigation">
          <div role="group" aria-label="Explore">
            <strong>Explore</strong>
            <a href="/tools/">All tools</a>
            <a href="/tools/#calculators">Calculators</a>
            <a href="/tools/#word-games">Word tools</a>
            <a href="/sitemap">Sitemap</a>
          </div>
          <div class="mt-foot-apps" role="group" aria-label="Applications">
            <strong>Applications</strong>
            <a href="https://qrstudio.monkeytactics.com/">QR Studio</a>
            <a href="https://ironwoodchess.com/">Ironwood Chess</a>
            <a href="https://snipsecure.monkeytactics.com/">SnipSecure</a>
            <a href="https://commander.monkeytactics.com/">Monkey Commander</a>
          </div>
          <div role="group" aria-label="Company">
            <strong>Company</strong>
            <a href="/about">About</a>
            <a href="/contact">Contact</a>
            <a href="https://blog.monkeytactics.com/">Blog</a>
          </div>
        </nav>
        <a class="mt-foot-top" href="#top" aria-label="Back to top" title="Back to top">
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 20V4m-7 7 7-7 7 7"/></svg>
        </a>
      </div>
      <div class="mt-foot-base">
        <span>© 2026 MonkeyTactics</span>
        <nav aria-label="Legal">
          <a href="/privacy">Privacy</a>
          <a href="/terms-of-service">Terms</a>
          <a href="/third-party-notices">Third-Party Notices</a>
        </nav>
      </div>
    </div>
  </footer>`;

const pages = ['.', 'tools', 'examples/qr'].flatMap(dir =>
  readdirSync(join(root, dir), { recursive: dir === 'examples/qr' })
    .filter(name => name.endsWith('.html')).map(name => join(dir, name))
);
for (const page of pages) {
  const file = join(root, page);
  const html = readFileSync(file, 'utf8');
  const newline = html.includes('\r\n') ? '\r\n' : '\n';
  const route = ('/' + page.replaceAll('\\', '/')).replace(/\/index\.html$/, '/').replace(/\.html$/, '');
  const footer = template.replaceAll('\n', newline)
    .replaceAll('href="' + route + '"', 'href="' + route + '" aria-current="page"');
  const target = /<footer id="site-footer">[\s\S]*?<\/footer>/;
  const link = /<link rel="stylesheet" href="\/assets\/css\/shared\/site-footer\.css[^"]*">/;
  // Only touch the site footer. Individual tools also have dialog and report footers.
  let next = target.test(html) ? html.replace(target, footer)
    : html.replace('</body>', '  ' + footer + newline + '</body>');
  next = link.test(next) ? next.replace(link, stylesheet)
    : next.replace('</head>', '  ' + stylesheet + newline + '</head>');
  // A real fragment target also moves the keyboard's next tab stop to the header.
  if (!next.includes('id="top"')) {
    if (/<body\b[^>]*\bid=/i.test(next)) throw Error('Check the back-to-top target in ' + page);
    next = next.replace(/<body\b/, '<body id="top"');
  }
  if (!next.includes(footer) || !next.includes(stylesheet)) throw Error('Missing footer insertion point in ' + page);
  if (next === html) continue;
  if (check) throw Error(page + ' needs npm run build:footer');
  writeFileSync(file, next);
}
console.log((check ? 'Checked ' : 'Synced ') + pages.length + ' site footers.');
