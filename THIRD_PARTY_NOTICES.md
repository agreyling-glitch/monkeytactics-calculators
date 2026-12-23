# Third-Party Notices

MonkeyTactics application source code is licensed separately under the repository's
MIT License. The Standard dictionary used by the word tools is a transformed copy
of the following third-party word list.

## ENABLE

- Source: <https://www.norvig.com/ngrams/enable1.txt>
- Name: Enhanced North American Benchmark LExicon (ENABLE)
- Authors and compilers include Alan Beale and M. Cooper
- License status: Public Domain

The ENABLE master word list was formally released into the public domain for anyone
to use, modify, and distribute.

## Princeton WordNet 3.0

- Source: <https://wordnetcode.princeton.edu/3.0/WNdb-3.0.tar.gz>
- Version: `3.0`
- Purpose: Source glosses and lexical metadata for the Crossword Solver and language-ranking metadata used by Anagram Architect
- License: Princeton WordNet 3.0 License
- Full license: [WordNet 3.0 license](licenses/wordnet-3.0.txt)
- Provenance and checksum: [WordNet source record](docs/crossword-clue-search/wordnet-3.0-source.json)

WordNet permits use, copying, modification, and distribution without fee or royalty
when its copyright notice, statements, and disclaimer are retained on all copies.
The generated records retain source provenance. Crossword and anagram processing,
searching, and ranking run locally in the visitor's browser.

## Anagram ranking data

Anagram Architect uses Peter Norvig’s [word and word-pair counts](https://norvig.com/ngrams/)
derived from the Google Web Trillion Word Corpus and three-word sequences
calculated from [big.txt](https://norvig.com/big.txt).

## Online lookups

The Crossword Solver can request missing definitions from the
[Datamuse API](https://www.datamuse.com/api/) when Offline Mode is off.
Optional checks use [Pwned Passwords](https://haveibeenpwned.com/Passwords)
and [VirusTotal](https://www.virustotal.com/).

## Browser libraries and WebAssembly

### QR Code Generator

- [Project Nayuki’s qrcodegen](https://www.nayuki.io/page/qr-code-generator-library) 1.8.0 handles encoding in Rust/WebAssembly ([MIT notice](licenses/qrcodegen-MIT.txt)).
- React, React DOM and Scheduler power the interface ([MIT notice](licenses/react-MIT.txt)).

### JSZip

The QR Code Decoder loads JSZip 3.10.1 from jsDelivr on demand for scan history
exports ([MIT or GPLv3](https://cdn.jsdelivr.net/npm/jszip@3.10.1/LICENSE.markdown)).

### rqrr

- Version: `0.10.1`
- Purpose: Primary QR detection and decoding in the Rust/WebAssembly decoder
- Source: <https://github.com/WanzenBug/rqrr>
- License: `(MIT OR Apache-2.0) AND ISC`
- Full Apache license: [Apache License 2.0](licenses/apache-2.0.txt)
- MIT and ISC notices: [rqrr notices](licenses/rqrr-MIT-ISC.txt)

### zxing-wasm and ZXing-C++

- zxing-wasm version: `2.2.2`
- Purpose: Local barcode reading in the QR Code Decoder and OCR Utility
- Distribution: Self-hosted JavaScript and WebAssembly reader assets
- Sources: <https://github.com/Sec-ant/zxing-wasm>, <https://github.com/zxing-cpp/zxing-cpp>
- Licenses: zxing-wasm is MIT; ZXing-C++ is Apache License 2.0
- Full Apache license: [Apache License 2.0](licenses/apache-2.0.txt)
- zxing-wasm MIT notice: [zxing-wasm MIT notice](licenses/zxing-wasm-MIT.txt)

### Tesseract.js

- Version: `7.0.0`
- Purpose: Client-side optical character recognition in the OCR Utility
- Distribution: [Self-hosted engine, worker and language models](assets/ocr/README.md)
- Bundled credits: [browser](assets/ocr/tesseract.js@7.0.0/tesseract.min.js.LICENSE.txt) and [worker](assets/ocr/tesseract.js@7.0.0/worker.min.js.LICENSE.txt)
- Source: <https://github.com/naptha/tesseract.js>
- License: Apache License 2.0
- Full license: [Apache License 2.0](licenses/apache-2.0.txt)

### PDF and TIFF processing

The OCR Utility uses PDF.js 5.7.284 ([Apache 2.0](licenses/apache-2.0.txt))
for PDF rendering and text extraction. It decodes TIFF scans with
[UTIF.js 3.1.0](assets/js/vendor/utif-3.1.0/LICENSE) and
[pako 2.1.0](assets/js/vendor/pako-2.1.0/LICENSE), both MIT licensed.

### heic-to

- Version: `1.5.2`
- Purpose: Browser-local HEIC/HEIF conversion for the QR Code Decoder and OCR Utility
- Distribution: Self-hosted JavaScript bundle
- Source: <https://github.com/hoppergee/heic-to>
- License: GNU Lesser General Public License 3.0 or later
- Full license: [heic-to LGPL notice](licenses/heic-to-LGPL-3.0.txt)

### node-qrcode

- npm package: `qrcode`
- Version: `1.1.0`
- Purpose: Client-side QR code generation
- Distribution: Self-hosted for the Crossword Solver and QR Code Decoder
- Source: <https://github.com/soldair/node-qrcode>
- License: MIT
- Copyright: Copyright (c) 2012 Ryan Day
- Full license: [node-qrcode MIT notice](licenses/node-qrcode-MIT.txt)

node-qrcode credits “QRCode for JavaScript” by Kazuhiko Arase, which is also
MIT licensed.

The node-qrcode browser bundle contains the following declared dependencies:

- `dijkstrajs` (`^1.0.1`), Copyright (C) 2008 Wyatt Baldwin,
  [MIT notice](licenses/dijkstrajs-MIT.txt)
- `isarray` (`^2.0.1`), Copyright (c) 2013 Julian Gruber,
  [MIT notice](licenses/isarray-MIT.txt)

“QR Code” is a registered trademark of DENSO WAVE INCORPORATED.

## Wiktionary Expanded dictionary

- Source: <https://en.wiktionary.org/>
- Processed word list: `@kitschpatrol/dict-en-wiktionary` version `1.5.0`
- Processor source: <https://github.com/kitschpatrol/dict-en-wiktionary>
- Wiktionary data licenses: CC BY-SA 4.0 and GFDL
- Processor license: MIT, Copyright (c) 2024-2026 Eric Mika

The Expanded dictionary is a normalized, lowercase ASCII subset of the May 2026
Wiktionary-derived word list. It is available to the word solvers and Anagram
Architect. Wiktionary contributors are credited collectively; the source page
history provides individual attribution.

## Word-list and trademark notice

The combined list is provided for word-finding and word-game reference. It may contain
uncommon, historical, regional, offensive, or general-dictionary-absent terms.
Inclusion does not guarantee acceptance by any particular dictionary, edition,
region, tournament, or ruleset.

MonkeyTactics is not affiliated with or endorsed by Hasbro, Mattel, Collins, or
Merriam-Webster. SCRABBLE and related marks belong to their respective owners.
