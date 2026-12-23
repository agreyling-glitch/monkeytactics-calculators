# MonkeyTactics · Calculators and tools

[![Browser tools](https://img.shields.io/badge/browser_tools-35-157668?style=flat-square)](https://monkeytactics.com/tools/)
[![Rust and WebAssembly](https://img.shields.io/badge/Rust-WebAssembly-6946bd?style=flat-square)](wasm/)
[![Hosting](https://img.shields.io/badge/Cloudflare-Pages-d26919?style=flat-square)](#build-and-deploy)
[![License](https://img.shields.io/badge/license-MIT-235788?style=flat-square)](LICENSE)

[Open MonkeyTactics](https://monkeytactics.com/) · [Browse all tools](https://monkeytactics.com/tools/) · [Read the guides](https://blog.monkeytactics.com/) · [Run locally](#run-locally)

Compare mortgage payments, solve a crossword, decode a QR code or estimate construction materials. The browser tools are free, ad-free and available without an account. Most calculations and file processing happen on your device.

![MonkeyTactics homepage with search, an animated monkey and eight illustrated categories](docs/screenshots/home.png)

## Find a tool

The homepage offers eight popular tools and four featured apps. The [directory](tools/index.html) has **45 entries** across 35 browser tools, five workflow shortcuts and five standalone apps. Switch between grid and list views, filter by offline or installation support, or use **Surprise me** to open a random browser tool.

![Directory with the monkey librarian, illustrated category shortcuts, filters and finance cards](docs/screenshots/directory.png)

<img src="docs/screenshots/mobile-menu.png" align="right" width="178" alt="Mobile tools menu with the current mortgage calculator highlighted">

### Navigation and shortcuts

- **Ctrl+K** or **Cmd+K** opens the command palette. On the directory page, it focuses the directory search.
- Press **/** to focus search. Use **↑** and **↓** to select a result, **Enter** to open it, and **Esc** to dismiss suggestions or close the menu.
- Star up to **12 favorites**. Drag the grip to reorder them or focus it and use the arrow keys, Home or End.
- **Recently used** stores the last six distinct tool IDs. **Clear history** removes this list. The list excludes input values and URL parameters.
- The Rust menu shows three columns on desktop and a swipe-to-close drawer on mobile. Plain HTML links remain available if WebAssembly fails to load.

<br clear="right">

### Tool catalog

| Category | Count | Browser tools |
| --- | ---: | --- |
| [Finance](https://monkeytactics.com/tools/#finance) | 3 | [Loan & Mortgage Calculator](https://monkeytactics.com/tools/loan-mortgage-calculator), [Compound Interest Calculator](https://monkeytactics.com/tools/compound-interest-calculator), [Percentage Calculator](https://monkeytactics.com/tools/percentage-calculator) |
| [Health & Body](https://monkeytactics.com/tools/#health) | 3 | [BMI Calculator](https://monkeytactics.com/tools/bmi-calculator), [Calorie Calculator](https://monkeytactics.com/tools/calorie-calculator), [Age Calculator](https://monkeytactics.com/tools/age-calculator) |
| [Construction](https://monkeytactics.com/tools/#construction) | 7 | [Concrete Calculator](https://monkeytactics.com/tools/concrete-calculator), [Drywall Calculator](https://monkeytactics.com/tools/drywall-calculator), [Paint Calculator](https://monkeytactics.com/tools/paint-calculator), [Tile Calculator](https://monkeytactics.com/tools/tile-calculator), [Roofing Shingle Calculator](https://monkeytactics.com/tools/roofing-shingle-calculator), [Lumber Board Foot Calculator](https://monkeytactics.com/tools/lumber-board-foot-calculator), [Batt & Blown Insulation Calculator](https://monkeytactics.com/tools/insulation-calculator) |
| [Word Games](https://monkeytactics.com/tools/#word-games) | 12 | [Word Unscrambler](https://monkeytactics.com/tools/word-unscrambler), [Anagram Architect](https://monkeytactics.com/tools/anagram-architect), [Anagram Animator](https://monkeytactics.com/tools/anagram-animator), [Words With Friends Solver](https://monkeytactics.com/tools/words-with-friends-solver), [Crossword Solver](https://monkeytactics.com/tools/crossword-solver), [Wordiply Solver](https://monkeytactics.com/tools/wordiply-solver), [Wordle Solver](https://monkeytactics.com/tools/wordle-helper), [Antiwordle Solver](https://monkeytactics.com/tools/antiwordle-solver), [Absurdle Solver](https://monkeytactics.com/tools/absurdle-solver), [Quordle Solver](https://monkeytactics.com/tools/quordle-solver), [Octordle Solver](https://monkeytactics.com/tools/octordle-solver), [Sedecordle Solver](https://monkeytactics.com/tools/sedecordle-solver) |
| [Productivity](https://monkeytactics.com/tools/#productivity) | 3 | [Password Generator](https://monkeytactics.com/tools/password-generator), [Word & Character Counter](https://monkeytactics.com/tools/word-character-counter), [Image & PDF OCR Utility](https://monkeytactics.com/tools/ocr-utility) |
| [Utilities](https://monkeytactics.com/tools/#utilities) | 4 | [Date Difference & Business Days Calculator](https://monkeytactics.com/tools/date-difference-calculator), [Time Zone Converter](https://monkeytactics.com/tools/time-zone-converter), [Unit Converter](https://monkeytactics.com/tools/unit-converter), [Tip Calculator](https://monkeytactics.com/tools/tip-calculator) |
| [QR Tools](https://monkeytactics.com/tools/#qr) | 2 | [Advanced QR Code Generator](https://monkeytactics.com/tools/qr-code-generator), [QR & Barcode Decoder](https://monkeytactics.com/tools/qr-code-decoder) |
| [Labs](https://monkeytactics.com/tools/#labs) | 1 | [Precious Metals Retirement Calculator](https://monkeytactics.com/tools/precious-metals-retirement-calculator) |

**[Batch & Automation](https://monkeytactics.com/tools/#batch-automation)** opens batch QR generation, batch passwords, mortgage scenarios, business-day planning and multi-region OCR in the corresponding tools.

**[Standalone applications](https://monkeytactics.com/tools/#applications)** include Ironwood Chess, SnipSecure, QR Studio, DupeHarbor and Monkey Commander. These apps have their own requirements. SnipSecure uses Google sign-in for phone import.

## Browser storage and offline use

| Feature | How it works |
| --- | --- |
| Installable apps | Password Generator, Word Unscrambler and Words With Friends Solver have dedicated web app manifests. Use the browser's install option where supported. |
| Offline packages | The directory's **Offline** filter lists 12 supported tools. Enable Offline Mode in each word solver you want to use offline. Installation alone does not fetch the dictionaries. See the [word app guide](docs/word-solvers-pwa.md). |
| Saved work | Depending on the tool, browser storage can hold favorites, preferences, calculator projects, scan history, drafts and downloaded data. Clearing site data can remove all of these. |
| Network requests | Examples include loading a remote image, selecting a word for an online definition and choosing to check a decoded link. The [privacy page](https://monkeytactics.com/privacy) explains what leaves the browser. |

## Run locally

Use **Node.js 24** with npm and a **Wrangler** CLI on your PATH. Run these commands from the repository root. The generated WebAssembly packages are checked in, so a normal preview needs no Rust build.

```sh
npm ci
wrangler pages dev . --ip 127.0.0.1 --port 8787 --compatibility-date 2026-07-29
```

Open [the homepage](http://127.0.0.1:8787/) or [the directory](http://127.0.0.1:8787/tools/). Use **127.0.0.1** because the menu's hostname check excludes `localhost`. If Wrangler is already serving the blog on 8787, use `--port 8791` and [open that preview](http://127.0.0.1:8791/).

For local guide results, run the [blog project](https://github.com/agreyling-glitch/monkeytactics-blog) on port 1313. The menu requests `http://localhost:1313/menu-search.json`. Tool search still works if the blog is offline. Online crossword definitions require the optional `DATAMUSE_API_KEY` Pages binding. Keep its value out of source control.

## Architecture

```mermaid
flowchart TD
    Pages["Cloudflare Pages"] --> UI["HTML, CSS and JavaScript"]
    UI --> Menu["Leptos navigation and search"]
    Catalog["Tools manifest"] --> Menu
    Blog["Hugo menu-search.json"] --> Menu
    UI --> Engines["Tool engines and web workers"]
    Data["Dictionary and clue shards"] --> Engines
    UI <--> Storage["Browser storage and offline caches"]
    UI --> Routes["Pages Functions"]
    Routes --> Word["Dynamic word pages"]
    Routes --> Definitions["Optional definition lookup"]
```

| Source | Responsibility |
| --- | --- |
| [tools/](tools/) and [index.html](index.html) | Public pages and the homepage |
| [assets/css/](assets/css/) and [assets/js/](assets/js/) | Shared UI, page layouts, tool logic and workers |
| [apps/qr-studio/](apps/qr-studio/) | React and TypeScript source for the QR build |
| [wasm/](wasm/) → [assets/wasm/](assets/wasm/) | Nine Rust crates and their generated browser packages |
| [assets/data/](assets/data/) | Static language data, dictionary shards and crossword indexes |
| [functions/](functions/) | Dynamic Word Unscrambler routes and the crossword definition endpoint |
| [workers/qr-proxy/](workers/qr-proxy/) | Separately configured Cloudflare Worker |
| [scripts/](scripts/) and [tests/](tests/) | Content generators, builds, benchmarks and regression tests |

<details>
<summary>Engine responsibilities and integration notes</summary>

| Rust crate | Browser responsibilities |
| --- | --- |
| [menu-engine](wasm/menu-engine/) | Leptos header, favorite ordering, keyboard selection and typo-tolerant search across tools and guides |
| [mortgage-engine](wasm/mortgage-engine/) | Amortization, payment scenarios and compound growth with contributions, taxes and inflation |
| [precious-metals-retirement-engine](wasm/precious-metals-retirement-engine/) | Seeded simulations for the retirement planning lab |
| [blown-insulation-engine](wasm/blown-insulation-engine/) | Manufacturer coverage tables and material quantities |
| [qr-code-generator-engine](wasm/qr-code-generator-engine/) | QR encoding, styling, batch generation and Password Generator QR exports |
| [qr-code-decoder-engine](wasm/qr-code-decoder-engine/) | Local image preprocessing and barcode decoding |
| [word-unscrambler-engine](wasm/word-unscrambler-engine/) | Dictionary indexing, rack search, scoring, patterns and duplicate-aware letter feedback |
| [anagram-architect-engine](wasm/anagram-architect-engine/) | Exact phrase generation, pruning and ranked results across workers |
| [text-analyzer-engine](wasm/text-analyzer-engine/) | Word counts, readability, keywords and structure analysis with a JavaScript fallback |

**Word tools.** The Standard and Expanded dictionaries use ENABLE and Wiktionary. Word Unscrambler and Words With Friends Solver load dictionary data in a worker. The main thread uses a separate engine instance for scoring and play analysis. The worker client loads the search worker itself. See the [architecture guide](docs/word-unscrambler-architecture.md) for script order, shard loading and cache versions.

**Crosswords and anagrams.** Crossword searches combine patterns with local WordNet clue data. The Pick List can store definitions, grid positions and notes. Anagram Architect saves reproducible search recipes, and Anagram Animator renders shared letter rearrangements from URL parameters.

**OCR.** [OCR Utility](tools/ocr-utility.html) uses Tesseract.js with its own WebAssembly runtime. PDF.js renders document pages and HEIC conversion runs locally. Users can crop, correct perspective and recognize multiple regions before combining the results.

</details>

<details>
<summary>Construction project planning</summary>

These five planners save projects in the browser and export CSV or printable shopping lists. Check coverage, weights and prices against your supplier's specifications.

| Planner | Purchasing decisions |
| --- | --- |
| Paint | Compare container combinations by cost or leftover paint for up to 50 rooms. Estimate wall paint, ceiling paint, primer and supplies separately. |
| Tile | Group up to 50 surfaces by product, deduct openings and round purchases to whole cartons. Include adhesive, grout and underlayment. |
| Roofing | Enter a footprint with pitch or a measured roof surface. The calculator combines allowances across sections before rounding to bundles. |
| Lumber | Separate purchased and actual dimensions, allow for waste and compare per-board and board-foot pricing. |
| Drywall | Deduct openings, plan whole sheets by product and estimate finishing supplies from package coverage. |

</details>

## Test and maintain

```sh
npm test
npm run typecheck
node scripts/generate-tools-directory-capabilities.mjs --check
node scripts/sync-site-footer.mjs --check
cargo test --manifest-path wasm/menu-engine/Cargo.toml
```

The first four checks use Node and the installed project dependencies. The last command runs native Rust tests for the menu. To check the UI, try a misspelled search, pin a tool, switch to a narrow viewport and verify the same favorite appears in the drawer.

### Update the directory or menu

1. Edit the [tools manifest](assets/wasm/menu/tools-manifest.json). Give each leaf a stable ID, destination, description, keywords and three capabilities.
2. Match the ID and destination in [the directory](tools/index.html). Update category counts, illustrations, the homepage and sitemap where relevant. The generator refreshes capability lists on existing cards.
3. Run `npm run build:tools-directory`. After shared footer changes, run `npm run build:footer`.
4. For menu code or art changes, run `npm run build:menu-wasm`. Keep the menu version in HTML, offline asset lists and integration tests aligned. See the [menu guide](wasm/menu-engine/README.md).
5. Refresh the blog's copy using `node scripts/sync-menu.mjs` **from the blog repository**. The blog uses its own host rules and absolute tool URLs.

## Build and deploy

To regenerate everything in the standard build, install Rust with rustup and wasm-pack alongside Node and npm. Start with `npm ci` from the project root.

```sh
rustup target add wasm32-unknown-unknown
npm run build
```

The [build scripts](package.json) refresh the footer, directory capabilities, Anagram Architect, WebAssembly packages, QR bundle and XML sitemaps. Dictionary and language-data generation have separate scripts. Review generated changes alongside their sources.

Cloudflare Pages serves the **repository root** with the checked-in browser packages. Keep [the response headers](_headers) and the Pages Functions with the site. A deployment using committed assets can skip compilation. Verify clean tool URLs, WASM loading and a dynamic word route on a preview deployment before publishing.

### Refresh sitemap dates

Run `npm run build:sitemaps` after committing page changes. The generator compares Git revisions of root and tools HTML, including main content, metadata and page script references. It ignores shared navigation, footer changes and the generated directory date. It keeps existing dates when history is incomplete. Use a full Git checkout for release builds.

To include pending edits before committing, run `npm run build:sitemaps -- --release=YYYY-MM-DD` with the actual release date. For a significant change confined to a script or engine, update its page's versioned script reference or set the corresponding date in [sitemap-tools.xml](sitemap-tools.xml). Review the XML and [visible sitemap](sitemap.html) together, then run `npm test`. Pages marked `noindex` stay out of the XML.

## Licensing

The project source uses the [MIT License](LICENSE). Third-party software and datasets retain their own licenses. See [Third-Party Notices](THIRD_PARTY_NOTICES.md) for attribution, dictionary sources and trademarks.
