"use strict";

const OcrCodes = (() => {
  const assets = [
    "/assets/wasm/qr-code-decoder/zxing/reader.js?v=20260813-2",
    "/assets/wasm/qr-code-decoder/zxing/zxing_reader.wasm?v=20260813-2",
    "/assets/js/tools/ocr-codes-worker.js?v=1"
  ];
  const labels = {
    QRCode: "QR code", MicroQRCode: "Micro QR", rMQRCode: "Rectangular Micro QR",
    DataMatrix: "Data Matrix", Code39: "Code 39", Code93: "Code 93", Code128: "Code 128"
  };
  function classify(text, format) {
    const value = text.trim();
    if (/^https?:\/\//i.test(value)) {
      try {
        const url = new URL(value);
        if (url.hostname && !url.username && !url.password && !/[\u0000-\u001f\u007f]/.test(value)) {
          return { type: "Website", domain: url.host, url: url.href };
        }
      } catch (_) { /* Malformed links remain plain text. */ }
    }
    for (const [type, pattern] of [
      ["Wi-Fi", /^WIFI:/i], ["Contact", /^(BEGIN:VCARD|MECARD:|BIZCARD:)/i],
      ["Email", /^(mailto:|MATMSG:|SMTP:|[^\s@]+@[^\s@]+\.[^\s@]+$)/i],
      ["Phone", /^(tel:|sms:|smsto:|mms:|\+[\d ()-]{7,})/i],
      ["Location", /^geo:/i], ["Calendar", /^BEGIN:(VEVENT|VCALENDAR)/i]
    ]) if (pattern.test(value)) return { type };
    if (/^(EAN|UPC|DataBar)/i.test(format)) return { type: "Product" };
    return { type: /QRCode|DataMatrix|Aztec|PDF417/.test(format) ? "Text" : "Identifier" };
  }

  function collect(codes, results, area) {
    for (const { format, text, position } of results) {
      if (!text || !position) continue;
      const points = [position.topLeft, position.topRight, position.bottomLeft, position.bottomRight];
      if (!points.every(p => p && Number.isFinite(p.x) && Number.isFinite(p.y))) continue;
      const xs = points.map(p => area.x + p.x / area.width * area.w);
      const ys = points.map(p => area.y + p.y / area.height * area.h);
      const cx = (Math.max(...xs) + Math.min(...xs)) / 2;
      const cy = (Math.max(...ys) + Math.min(...ys)) / 2;
      const w = Math.max(.008, Math.max(...xs) - Math.min(...xs));
      const h = Math.max(.008, Math.max(...ys) - Math.min(...ys));
      const box = { x: Math.max(0, cx - w / 2), y: Math.max(0, cy - h / 2), w, h };
      // Collapse repeat readings of one symbol, not separate copies of the same value.
      const same = codes.find(c => c.text === text && c.format === format &&
        Math.abs(c.box.x + c.box.w / 2 - cx) < Math.max(.008, w, c.box.w) * .65 &&
        Math.abs(c.box.y + c.box.h / 2 - cy) < Math.max(.008, h, c.box.h) * .65);
      if (same) {
        if (w * h > same.box.w * same.box.h) same.box = box;
      } else if (codes.length < 64) codes.push({ format, text, box });
    }
  }

  async function scan(canvas, mode, signal, higherResolution) {
    signal?.throwIfAborted();
    const [reader, wasm, worker] = assets.map(path => new URL(path, location.href).href);
    const script = "importScripts(" + JSON.stringify(reader) + "," + JSON.stringify(worker) + ");";
    const url = URL.createObjectURL(new Blob([script], { type: "text/javascript" }));
    const codes = [];
    let decoder, timer, abort;
    async function read(source, x = 0, y = 0, w = 1, h = 1, contrast = false) {
      signal?.throwIfAborted();
      const width = Math.round(source.width * w), height = Math.round(source.height * h);
      const pixels = source.getContext("2d").getImageData(Math.round(x * source.width), Math.round(y * source.height), width, height);
      const results = await new Promise((resolve, reject) => {
        abort = () => reject(signal.reason);
        signal?.addEventListener("abort", abort, { once: true });
        timer = setTimeout(() => reject(new Error("Code reader timed out")), 15000);
        decoder.onmessage = ({ data }) => data.error ? reject(new Error("Code reader unavailable")) : resolve(data.results);
        decoder.onerror = () => reject(new Error("Code reader unavailable"));
        decoder.postMessage({ pixels, wasm, fast: mode === "fast", contrast }, [pixels.data.buffer]);
      }).finally(() => {
        clearTimeout(timer);
        signal?.removeEventListener("abort", abort);
      });
      collect(codes, results, { x, y, w, h, width, height });
    }
    try {
      decoder = new Worker(url);
      await read(canvas);
      if (mode === "high") {
        try {
          const large = await higherResolution?.() || canvas;
          if (large !== canvas) await read(large);
          for (const y of [0, .4]) for (const x of [0, .4]) await read(large, x, y, .6, .6, true);
        } catch (error) {
          signal?.throwIfAborted();
          return { codes, warning: "Some high-resolution checks failed. Showing available results." };
        }
      }
      return { codes: codes.sort((a, b) => a.box.y - b.box.y || a.box.x - b.box.x) };
    } finally {
      decoder?.terminate();
      URL.revokeObjectURL(url);
    }
  }

  function records(pages) {
    const seen = new Map(), rows = [];
    for (const { number, codes } of pages) {
      for (const code of codes) {
        const { format, text, box } = code;
        const id = rows.length + 1;
        rows.push({ id, page: number, format, type: classify(text, format).type, value: text,
          duplicateOf: seen.get(text) || null, ...box });
        if (!seen.has(text)) seen.set(text, id);
      }
    }
    return rows;
  }

  function render(list, codes, locate, status) {
    list.replaceChildren();
    const seen = new Map();
    for (const [index, code] of codes.entries()) {
      const { text, format } = code;
      const info = classify(text, format);
      const card = document.createElement("article");
      card.className = "code-card " + (format.includes("QRCode") ? "matrix" : "linear");
      const heading = document.createElement("strong");
      const duplicate = seen.get(text);
      if (!duplicate) seen.set(text, index + 1);
      const label = format === "EAN-13" && /^0\d{12}$/.test(text) ? "EAN-13 / UPC-A" : labels[format] || format;
      heading.textContent = (index + 1) + ". " + label + " · " + info.type +
        (duplicate ? " · Duplicate of #" + duplicate : "");
      const value = document.createElement("div");
      value.className = "code-value";
      value.dir = "auto";
      const masked = info.domain || "••••••••";
      value.textContent = masked;
      const actions = document.createElement("div");
      actions.className = "export-row";
      function action(label, handler) {
        const button = document.createElement("button");
        button.type = "button";
        button.className = "toolbar-button";
        button.textContent = label;
        button.addEventListener("click", handler);
        actions.append(button);
        return button;
      }
      const reveal = action("Reveal", () => {
        const show = reveal.getAttribute("aria-expanded") !== "true";
        reveal.setAttribute("aria-expanded", String(show));
        reveal.textContent = show ? "Hide" : "Reveal";
        value.textContent = show ? text : masked;
        if (open) open.hidden = !show;
      });
      reveal.setAttribute("aria-expanded", "false");
      action("Copy", async () => {
        try {
          await navigator.clipboard.writeText(text);
          status.textContent = "Copied code " + (index + 1) + ".";
        } catch (_) { status.textContent = "Reveal the value and copy it manually."; }
      });
      action("Locate", () => locate(index));
      const open = info.url ? action("Open link", () => window.open(info.url, "_blank", "noopener,noreferrer")) : null;
      if (open) open.hidden = true;
      card.append(heading, value, actions);
      list.append(card);
    }
  }
  return { assets, classify, collect, scan, records, render };
})();

if (typeof module !== "undefined") module.exports = OcrCodes;
