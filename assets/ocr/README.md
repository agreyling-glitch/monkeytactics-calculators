# Browser OCR assets

The OCR utility loads these files from the same origin as the page. No package installation or model download is required at build time.

| Source on npm | Files copied |
| --- | --- |
| `tesseract.js@5.1.1` | `dist/tesseract.min.js`, `dist/worker.min.js`, their license notices and `LICENSE.md` |
| `tesseract.js-core@5.1.1` | `tesseract-core-lstm.wasm.js`, `tesseract-core-simd-lstm.wasm.js` and `LICENSE` (saved as `LICENSE-core.txt`) |
| `@tesseract.js-data/<language-code>@1.0.0` | `4.0.0_best_int/<language-code>.traineddata.gz` from each language package |

The two core scripts embed their WebAssembly. The worker chooses one according to browser SIMD support. It requests the compressed Tesseract language data for the selected languages and caches models under the versioned model path. The engine and Tesseract trained data use the [Apache 2.0 license](./tesseract.js@5.1.1/LICENSE.md). The npm language packages supply the trained data without any package code being used here.

## Updating assets

Check the downloaded npm archives against the registry's SHA-512 integrity values before copying files. Preserve the original bytes and bundled notices. Use new versioned paths when replacing files because the site serves assets with immutable caching. Update the paths and language options in `tools/ocr-utility.html` and the corresponding SHA-256 entries in `sha256.json`. Run `node --test tests/ocr-utility.test.cjs` from the repository root to verify the files.
