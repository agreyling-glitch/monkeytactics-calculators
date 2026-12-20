"use strict";

// UTIF and pako run in a disposable worker. Read directories first so batches
// can keep references to the source file instead of storing every decoded page.
self.onmessage = async ({ data: { file, index, maxEdge } }) => {
  try {
    const bytes = await file.arrayBuffer();
    const view = new DataView(bytes);
    const little = view.getUint16(0) === 0x4949;
    if ((!little && view.getUint16(0) !== 0x4d4d) || view.getUint16(2, little) !== 42) {
      throw new Error("Not a classic TIFF");
    }
    const seen = new Set();
    let offset = view.getUint32(4, little);
    while (offset) {
      if (seen.has(offset)) throw new Error("Invalid TIFF page chain");
      seen.add(offset);
      offset = view.getUint32(offset + 2 + 12 * view.getUint16(offset, little), little);
    }
    const pages = UTIF.decode(bytes).filter(page => page.t256 && page.t257 && !(page.t254?.[0] & 5));
    if (!pages.length) throw new Error("No image pages");
    if (index === undefined) return self.postMessage({ count: pages.length });

    const page = pages[index];
    const w = page.t256[0], h = page.t257[0];
    if (!w || !h || w * h > 40000000 || Math.max(w, h) > 32767) {
      throw new Error("TIFF page is too large. Use up to 40 megapixels per page.");
    }
    const compression = page.t259?.[0] || 1;
    if (![1, 3, 4, 5, 6, 7, 8, 32773, 32946].includes(compression) || page.t284?.[0] === 2) {
      throw new Error("Unsupported TIFF encoding");
    }
    if (compression === 32946) page.t259[0] = 8;
    UTIF.decodeImage(bytes, page, pages);
    const pixels = new Uint8ClampedArray(UTIF.toRGBA8(page).buffer);
    const image = await createImageBitmap(new ImageData(pixels, w, h));
    const orientation = page.t274?.[0] || 1;
    const scale = Math.min(1, maxEdge / Math.max(w, h));
    const width = Math.max(1, Math.round(w * scale)), height = Math.max(1, Math.round(h * scale));
    const canvas = orientation >= 5 ? new OffscreenCanvas(height, width) : new OffscreenCanvas(width, height);
    const ctx = canvas.getContext("2d");
    ctx.fillStyle = "white";
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    const transforms = {
      2: [-1, 0, 0, 1, width, 0], 3: [-1, 0, 0, -1, width, height], 4: [1, 0, 0, -1, 0, height],
      5: [0, 1, 1, 0, 0, 0], 6: [0, 1, -1, 0, height, 0],
      7: [0, -1, -1, 0, height, width], 8: [0, -1, 1, 0, 0, width]
    };
    if (transforms[orientation]) ctx.setTransform(...transforms[orientation]);
    ctx.drawImage(image, 0, 0, width, height);
    image.close();
    self.postMessage({ blob: await canvas.convertToBlob({ type: "image/png" }) });
  } catch (error) {
    self.postMessage({ error: error.message });
  }
};
