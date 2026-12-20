"use strict";

// Scoped to the OCR page. Only the explicit offline package is ever cached.
const cacheName = "monkeytactics-ocr-v1";
self.addEventListener("install", event => event.waitUntil(self.skipWaiting()));
self.addEventListener("activate", event => event.waitUntil(self.clients.claim()));
self.addEventListener("fetch", event => {
  const request = event.request;
  const url = new URL(request.url);
  if (request.method !== "GET" || url.origin !== self.location.origin) return;
  const navigation = request.mode === "navigate" && /^\/tools\/ocr-utility(?:\.html|\/)?$/.test(url.pathname);
  if (!navigation && !url.pathname.startsWith("/assets/") && !url.pathname.startsWith("/favicon")) return;
  if (url.pathname === "/assets/wasm/menu/tools-manifest.json") url.searchParams.sort();
  event.respondWith((async () => {
    const cached = await caches.match(navigation ? "/tools/ocr-utility" : url.href, { cacheName });
    if (cached && !navigation && request.cache !== "reload") return cached;
    try {
      const response = await fetch(request);
      return response.ok || !cached ? response : cached;
    } catch (error) {
      if (cached) return cached;
      throw error;
    }
  })());
});
