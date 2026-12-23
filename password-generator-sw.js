const CACHE = "mt-password-generator-v9";
const PAGE = "/tools/password-generator";
const STATIC = [
  "/assets/wasm/menu/menu.js?v=20261223-menu-2",
  "/assets/wasm/menu/menu.css?v=20261223-menu-2",
  "/assets/wasm/menu/menu_bg.wasm?v=20261223-menu-2",
  "/assets/wasm/menu/tools-manifest.json?v=20260915-anagram-architect",
  "/password-generator.webmanifest",
  "/favicon.svg",
  "/assets/css/shared/site-footer.css?v=20261223-1",
  "/web-app-manifest-192x192.png",
  "/web-app-manifest-512x512.png",
  "/assets/css/shared/style.css?v=20260903-branded-scrollbars",
  "/assets/css/shared/premium-tool.css?v=20260807-3",
  "/assets/css/shared/focus-mode.css?v=20260829-2",
  "/assets/css/tools/password-generator.css?v=20261223-2",
  "/assets/js/tools/password-generator/presentation.js?v=20261221-3",
  "/assets/images/password-vault.svg",
  "/assets/js/shared/recent-tool.js?v=20261223-1",
  "/assets/js/shared/focus-mode.js?v=20260829-2",
  "/assets/js/tools/password-generator/install.js?v=20261221-1",
  "/assets/js/tools/password-generator/password-generator.js?v=20261221-1",
  "/assets/js/tools/password-generator/credential-analytics.js?v=20261221-1",
  "/assets/wasm/qr-code-generator/qr_engine.js?v=20260810-password-modal-1",
  "/assets/wasm/qr-code-generator/qr_engine_bg.wasm?v=20260810-password-modal-1"
];

self.addEventListener("install", event => {
  event.waitUntil((async () => {
    const cache = await caches.open(CACHE);
    const page = await fetch(PAGE, { cache: "reload" });
    if (!page.ok) throw new Error("Could not cache password generator");
    await cache.addAll(STATIC);
    await cache.put(PAGE, page);
  })());
});

self.addEventListener("activate", event => {
  event.waitUntil((async () => {
    for (const key of await caches.keys()) {
      if (key.startsWith("mt-password-generator-") && key !== CACHE) await caches.delete(key);
    }
    await self.clients.claim();
  })());
});

self.addEventListener("fetch", event => {
  const request = event.request;
  const url = new URL(request.url);
  if (request.method !== "GET" || url.origin !== self.location.origin) return;
  if (request.mode === "navigate" && [PAGE, PAGE + ".html", PAGE + "/"].includes(url.pathname)) {
    event.respondWith(fetch(request).catch(async () => (await caches.open(CACHE)).match(PAGE)));
  } else if (STATIC.includes(url.pathname + url.search)) {
    event.respondWith((async () => (await (await caches.open(CACHE)).match(request)) || fetch(request))());
  }
});
