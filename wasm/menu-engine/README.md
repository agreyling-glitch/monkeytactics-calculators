# MonkeyTactics WASM navigation

The Leptos header serves every public HTML page, including the QR examples.
The native dialog shows three columns above 819px and a drawer at smaller
widths. Use Ctrl+K or Command+K to open the command palette. The slash key
focuses the search field. Arrow keys select results and Enter follows a link.
Escape dismisses suggestions, then the menu.

The Rust component loads the shared tools manifest and maps its six directory
groups to the eight homepage categories plus Batch & Automation. Each entry
appears once in the menu. Utilities contains four entries because the homepage
Utilities directory also links to tools in Word Games and QR Tools. The five
standalone applications are defined in APPS in src/menu.rs. The search uses
prefix matching, TF-IDF cosine similarity and typo tolerance.

The homepage and header share up to 12 favorites and six recent tool IDs
through localStorage. Drag a favorite or focus its grip and press an arrow key,
Home or End to reorder. The mt-refresh event synchronizes changes in the same
window. The storage event handles other tabs.

The build bundles interactions.js and art.svg into menu.js. Update the releases
table in interactions.js to show a New or Updated label for lifetimeDays after
the supplied UTC date. The native dialog provides background isolation, and
the animation styles respect reduced motion.

Each manifest leaf also owns exactly three concise `capabilities`. Run
`npm run build:tools-directory` after editing the catalog to regenerate the
accessible capability lists on `/tools/`; desktop hover and keyboard focus
reveal them, while touch-oriented layouts keep them visible.

The component also loads the public Hugo blog index from
`https://blog.monkeytactics.com/menu-search.json`. Article titles and tags are
searchable, and failures are silent so the local tool index remains available.
The blog generates this compact endpoint during every Hugo build; publishing a
new tagged article is enough to add it to the menu after the endpoint's
five-minute cache expires.

When the menu runs on `127.0.0.1`, it loads
`http://localhost:1313/menu-search.json` instead. This allows a Wrangler site at
`http://127.0.0.1:8787/` to search articles served by the local Hugo server.

The component mounts only when the current hostname passes the exact allowlist
in `src/domain.rs`. Every failure path returns silently.

## Build and copy into the site

From the repository root, run:

```powershell
npm run build:menu-wasm
```

The build uses `wasm-pack`, writes the browser package to
`wasm/menu-engine/dist/`, makes `dist/menu.js` self-starting, loads the
component stylesheet, and copies the deployment files to:

- `assets/wasm/menu/menu.js`
- `assets/wasm/menu/menu_bg.wasm`
- `assets/wasm/menu/menu.css`

The runtime manifest remains a separately deployed content asset, so rebuilding
the component cannot overwrite a newer navigation catalog.

`Trunk.toml` and `index.html` are included for local component development. The
caller validates `location.hostname`, so the approved `127.0.0.1` entry works
on any development-server port without changing `verify_domain`.

## Page integration

Copy the #mt-header navigation fallback and the versioned module script from
the root index.html. Leave the links in place until the Rust component mounts.
An unavailable module, unsupported host or failed WebAssembly download leaves
the HTML links in place. Use 127.0.0.1 for local testing. The domain allowlist
excludes localhost.

Change the menu version in the public HTML pages, offline asset lists and
tests/wasm-menu-integration.test.cjs together. The loader applies its own query
string to menu.css and menu_bg.wasm.

## Hosting and deployment

The static server must return:

- `menu_bg.wasm` as `application/wasm`
- `menu.js` as `application/javascript`
- `menu.css` as `text/css`

The repository's `_headers` file defines these MIME types and requires
revalidation so rebuilt navigation assets cannot remain stale. Run
`npm run build:menu-wasm` before publishing and deploy the repository root while
preserving `/assets/wasm/menu/`.
