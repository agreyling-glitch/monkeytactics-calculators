"use strict";

function setupOcrOffline(selectedLanguages, names, engine, models, decoderAssets = [], extraModel, includeExtra) {
  const save = document.getElementById("saveOffline");
  const remove = document.getElementById("removeOffline");
  const status = document.getElementById("offlineStatus");
  const cacheName = "monkeytactics-ocr-v1";
  const scope = "/tools/ocr-utility";
  const assets = [
    scope, ...decoderAssets, "/assets/js/vendor/heic-to-1.5.2.js", "/assets/js/shared/ads.js",
    "/assets/images/trustpilot-review.svg", "/favicon.svg", "/favicon-32x32.png", "/favicon-16x16.png",
    "/assets/js/vendor/pdfjs/pdf.min.mjs", "/assets/js/vendor/pdfjs/pdf.worker.min.mjs",
    ...Array.from(document.querySelectorAll('link[rel="stylesheet"][href^="/assets/css/"],script[data-ocr-offline]'),
      el => el.href || el.src),
    ...["menu.js", "menu.css", "menu_bg.wasm"].map(name =>
      document.querySelector('script[src^="/assets/wasm/menu/menu.js"]').src.replace("menu.js", name)),
    "/assets/wasm/menu/tools-manifest.json?v=20260915-anagram-architect",
    "/assets/images/logo/monkeytactics-monkey-logo.png",
    ...["tesseract.min.js", "worker.min.js", "tesseract-core-lstm.wasm.js",
      "tesseract-core-simd-lstm.wasm.js", "tesseract-core-relaxedsimd-lstm.wasm.js"]
      .map(name => engine + "/" + name)
  ];
  if (!window.isSecureContext || !navigator.serviceWorker || !window.caches) {
    save.disabled = true;
    status.textContent = "Offline access requires HTTPS or localhost and browser storage.";
    return;
  }

  async function describe() {
    if (!await caches.has(cacheName)) {
      status.textContent = "Save the tool and selected languages on this device. Documents and results are excluded.";
      remove.hidden = true;
      return;
    }
    const cache = await caches.open(cacheName);
    const keys = await cache.keys();
    const urls = new Set(keys.map(request => new URL(request.url).pathname));
    const languages = [...names].filter(([code]) => urls.has(models + "/" + code + ".traineddata.gz"));
    remove.hidden = false;
    if (!languages.length || !assets.every(path => keys.some(key => key.url === new URL(path, location.href).href))) {
      status.textContent = "Save again to complete or update the offline package.";
      return;
    }
    status.textContent = "Saved for offline use: " + languages.map(([, name]) => name).join(", ") +
      (urls.has(extraModel) ? " (including Maximum Accuracy for English)" : "") +
      ". Save again to add languages or refresh the tool.";
  }

  save.addEventListener("click", async () => {
    save.disabled = remove.disabled = true;
    try {
      const selection = selectedLanguages();
      const extra = includeExtra?.();
      const registration = await navigator.serviceWorker.register("/ocr-offline-sw.js", { scope });
      if (!registration.active) await navigator.serviceWorker.ready;
      const urls = [...assets, ...selection.map(code => models + "/" + code + ".traineddata.gz")];
      if (extra) urls.push(extraModel);
      // Fetch first so an incomplete refresh cannot replace a working package.
      const entries = [];
      for (const url of urls) {
        status.textContent = "Saving offline files · " + (entries.length + 1) + " of " + urls.length;
        const response = await fetch(url, { cache: "reload" });
        if (!response.ok || (url !== scope && response.headers.get("Content-Type")?.includes("text/html"))) {
          throw new Error("Could not download " + url);
        }
        entries.push([url, response]);
      }
      const cache = await caches.open(cacheName);
      // Publish the cached page only after all the assets it needs are present.
      for (const [url, response] of entries.slice(1)) await cache.put(url, response);
      await cache.put(scope, entries[0][1]);
      for (const request of await cache.keys()) {
        const path = new URL(request.url).pathname;
        if (path.startsWith("/assets/ocr/tesseract.js@5.1.1/")) await cache.delete(request);
      }
      await describe();
    } catch (error) {
      console.error("Offline package failed", error);
      status.textContent = "Could not save the offline files. Check your connection and available storage, then retry.";
      remove.hidden = false;
    } finally {
      save.disabled = remove.disabled = false;
    }
  });
  remove.addEventListener("click", async () => {
    save.disabled = remove.disabled = true;
    try {
      await caches.delete(cacheName);
      const registration = await navigator.serviceWorker.getRegistration(scope);
      if (registration?.scope === new URL(scope, location.href).href) await registration.unregister();
      await describe();
    } catch (_) {
      status.textContent = "Could not remove the offline package. Check browser storage permissions.";
    } finally {
      save.disabled = remove.disabled = false;
    }
  });
  describe().catch(() => { status.textContent = "Offline storage is unavailable in this browser."; });
}
