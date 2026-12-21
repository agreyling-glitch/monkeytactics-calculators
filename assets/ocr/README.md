# Browser OCR assets

The OCR utility loads these files from the same origin as the page. No package installation or model download is required at build time.

| Source on npm | Files copied |
| --- | --- |
| `tesseract.js@7.0.0` | `dist/tesseract.min.js`, `dist/worker.min.js`, their license notices and `LICENSE.md` |
| `tesseract.js-core@7.0.0` | `tesseract-core-lstm.wasm.js`, `tesseract-core-simd-lstm.wasm.js`, `tesseract-core-relaxedsimd-lstm.wasm.js` and `LICENSE` (saved as `LICENSE-core.txt`) |
| `@tesseract.js-data/<language-code>@1.0.0` | `4.0.0_best_int/<language-code>.traineddata.gz` from each language package |

All three core scripts embed WebAssembly. The worker selects Relaxed SIMD, standard SIMD or the baseline build based on browser support. Offline packages include all three. Full recognition requests text and blocks for word coordinates and confidence. Orientation checks and word retries use text output only. It requests the compressed Tesseract language data for the selected languages and caches models under the versioned model path. The engine and Tesseract trained data use the [Apache 2.0 license](./tesseract.js@7.0.0/LICENSE.md). The npm language packages supply the trained data without any package code being used here.

Maximum Accuracy compares English scans with the [full-precision English model](https://tessdata.projectnaptha.com/4.0.0_best/eng.traineddata.gz) (Apache 2.0). The decompressed SHA-256 is `8280aed0782fe27257a68ea10fe7ef324ca0f8d85bd2fd145d1c2b560bcb66ba`. The secondary worker uses a separate model cache and explicitly selects standard SIMD or baseline because the 7.0.0 Relaxed SIMD build lacks the floating-point DotProductSSE function.

## Updating assets

Check the downloaded npm archives against the registry's SHA-512 integrity values before copying files. Preserve the original bytes and bundled notices. Use new versioned paths when replacing files because the site serves assets with immutable caching. Update the paths and language options in `tools/ocr-utility.html` and the corresponding SHA-256 entries in `sha256.json`. Run `node --test tests/ocr-utility.test.cjs` from the repository root to verify the files.
