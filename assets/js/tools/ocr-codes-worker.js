"use strict";

let configured = false;
self.onmessage = async ({ data: { pixels, wasm, fast, contrast } }) => {
  try {
    if (!configured) {
      ZXingWASM.setZXingModuleOverrides({ locateFile: path => path.endsWith(".wasm") ? wasm : path });
      configured = true;
    }
    if (contrast) {
      const data = pixels.data;
      for (let i = 0; i < data.length; i += 4) {
        const gray = (data[i] * .299 + data[i + 1] * .587 + data[i + 2] * .114 - 128) * 1.65 + 128;
        data[i] = data[i + 1] = data[i + 2] = gray;
      }
    }
    const results = await ZXingWASM.readBarcodes(pixels, {
      formats: ["Any"], tryHarder: !fast, tryRotate: !fast, tryInvert: !fast, maxNumberOfSymbols: 64
    });
    self.postMessage({ results: results.map(({ format, text, position }) => ({ format, text, position })) });
  } catch (_) {
    self.postMessage({ error: true });
  }
};
