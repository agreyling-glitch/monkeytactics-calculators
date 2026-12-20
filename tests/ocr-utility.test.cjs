const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const test = require("node:test");
const vm = require("node:vm");
const { createHash } = require("node:crypto");
const ocrRoot = path.resolve(__dirname, "../assets/ocr");

const html = fs.readFileSync(path.resolve(__dirname, "../tools/ocr-utility.html"), "utf8");
const script = html.split("<script>").at(-1).split("</script>")[0];
const languages = [...html.split('id="ocrLanguage"')[1].split("</select>")[0]
  .matchAll(/<option value="([a-z_]+)">([^<]+)<\/option>/g)]
  .map(([, value, textContent]) => ({ value, textContent }));

test("Focus Mode covers both OCR panes and ships with the offline workspace", () => {
  assert.match(html, /<link rel="stylesheet" href="\/assets\/css\/shared\/focus-mode\.css\?v=/);
  assert.match(html, /<script data-ocr-offline src="\/assets\/js\/shared\/focus-mode\.js\?v=/);
  const workspace = html.slice(html.indexOf('<section id="ocrWorkspace"'), html.indexOf('<section class="ocr-capabilities"'));
  assert.match(workspace, /data-focus-mode data-focus-mode-label="OCR Utility"/);
  for (const id of ["dropZone", "cropModal", "reviewToggle", "output", "copyButton", "documentExports"]) {
    assert.ok(workspace.includes('id="' + id + '"'), id);
  }
});

test("all language choices and the browser engine have matching local assets", () => {
  const hashes = JSON.parse(fs.readFileSync(path.join(ocrRoot, "sha256.json"), "utf8"));
  const codes = new Set(languages.map(option => option.value));
  assert.equal(codes.size, 44);
  assert.equal(languages[0].value, "eng");
  for (const code of codes) assert.ok(hashes["models-4.0.0_best_int/" + code + ".traineddata.gz"], code);
  for (const [file, hash] of Object.entries(hashes)) {
    const bytes = fs.readFileSync(path.join(ocrRoot, file));
    assert.equal(createHash("sha256").update(bytes).digest("hex"), hash, file);
    assert.ok(bytes.length < 25 * 1024 * 1024);
  }
  assert.doesNotMatch(script, /cdn\.jsdelivr\.net/);
});

// Exercise the page's own handlers without downloading an OCR model in CI.
function loadPage() {
  const controls = {};
  function Option(textContent, value) { Object.assign(this, { textContent, value }); }
  const document = {
    addEventListener() {},
    createElement: () => ({ setAttribute() {}, addEventListener(event, fn) { this[event] = fn; } }),
    querySelectorAll: () => [],
    getElementById(id) {
      assert.ok(html.includes('id="' + id + '"'), id);
      return controls[id] ??= {
        hidden: true, parentElement: {}, style: {}, dataset: {}, value: id === "ocrLanguage" ? "eng" : "",
        options: id === "ocrLanguage" ? languages : [{}], children: [],
        add(option) { this.options.push(option); },
        append(child) { this.children.push(child); },
        replaceChildren() { this.children = []; },
        setAttribute() {}, setSelectionRange() {}, focus() {},
        addEventListener(event, handler) { this[event] = handler; }
      };
    }
  };
  const context = { OcrAccuracy: require("../assets/js/tools/ocr-accuracy.js"), document, Option, Blob, window: { addEventListener() {} }, AbortController, setTimeout, clearTimeout, console: { error() {} } };
  vm.runInNewContext(script.replace("})();", [
    "globalThis.api = { pdfText, summarizeRegions, runOcr, showResult,",
    "  isSupportedImageFile, isTiff, TIFF_SCRIPTS,",
    "  review(enabled) { reviewing = enabled; },",
    "  parseRange, combinedText, uncertainWords, linkWords, adjustRanges, recheckWords,",
    "  runBatch, itemResults, itemFailures, getWorker, selectedLanguages,",
    "  batch(read, download) {",
    "    imageReady = true; imageFiles = ['a', 'b', 'c'].map(name => ({ name }));",
    "    readItem = read; downloadTxt = download;",
    "  },",
    "  simulate(fn) { imageReady = true; recognizeRegions = fn; }",
    "}; })();"
  ].join("\n")), context);
  return { ...context.api, controls, window: context.window };
}

test("review gestures anchor zoom at the pointer and allow panning after a pinch", () => {
  const { controls, review } = loadPage();
  const pane = controls.preview;
  Object.assign(pane, {
    clientWidth: 400, clientHeight: 300, clientLeft: 1, clientTop: 1, scrollLeft: 0, scrollTop: 0,
    classList: { toggle() {} }, setPointerCapture() {},
    getBoundingClientRect: () => ({ left: 9, top: 19 })
  });
  const point = (pointerId, x) => ({
    pointerId, clientX: x + 10, clientY: 120, button: 0, preventDefault() {}
  });
  const wheel = { ...point(1, 80), deltaY: -100, ctrlKey: true, preventDefault() { this.stopped = true; } };
  pane.wheel(wheel);
  assert.ok(!wheel.stopped);
  review(true);
  pane.wheel(wheel);
  assert.ok(wheel.stopped);
  assert.ok(Math.abs(pane.scrollLeft - 80 * (Math.E - 1)) < 0.001);
  controls.reviewFit.click();
  pane.pointerdown(point(1, 100));
  pane.pointerdown(point(2, 200));
  pane.pointermove(point(2, 300));
  assert.equal(controls.reviewFit.textContent, "200%");
  assert.equal(pane.scrollLeft, 100);
  pane.pointerup(point(2, 300));
  pane.pointermove(point(1, 70));
  assert.equal(pane.scrollLeft, 130);
  pane.pointercancel(point(1, 70));
  pane.pointermove(point(1, 50));
  assert.equal(pane.scrollLeft, 130);
  pane.dblclick(point(1, 70));
  assert.equal(controls.reviewFit.textContent, "Fit");
  assert.equal(pane.scrollLeft, 0);
  assert.equal(pane.scrollTop, 0);
});

test("the picker and clipboard recognize added formats by name or MIME type", () => {
  const { isSupportedImageFile, isTiff, TIFF_SCRIPTS } = loadPage();
  const accept = html.match(/id="fileInput"[^>]*accept="([^"]+)"/)[1].split(",");
  for (const ext of ["webp", "avif", "bmp", "gif", "jfif", "tif", "tiff"]) {
    const type = "image/" + ({ jfif: "jpeg", tif: "tiff" }[ext] || ext);
    assert.ok(accept.includes("." + ext) && accept.includes(type), ext);
    for (const file of [new File(["x"], "scan." + ext.toUpperCase()), new File(["x"], "scan", { type })]) {
      assert.ok(isSupportedImageFile(file), ext);
      assert.equal(isTiff(file), ext.startsWith("tif"));
    }
  }
  assert.equal(isSupportedImageFile(new File(["x"], "unsupported.svg", { type: "image/svg+xml" })), false);
  for (const asset of TIFF_SCRIPTS) assert.ok(fs.existsSync(path.join(__dirname, "..", asset.split("?")[0])), asset);
});

test("word retries require agreement, preserve prices and keep corrected words flagged", async () => {
  const { window, recheckWords, uncertainWords } = loadPage();
  window.Tesseract = { PSM: { SINGLE_LINE: "7", AUTO: "3" } };
  const signal = new AbortController().signal;
  for (const [retry, confidence, expected] of [
    ["Museum", 96, "Museum"], ["Museun", 96, "Museyp"], ["Museum", 77, "Museyp"]
  ]) {
    const data = { text: "Museyp 112.00 BN Museyp", words: [] };
    data.words = data.text.split(" ").map((text, i) => ({
      text, confidence: i === 0 ? 96 : 40, bbox: { x0: 1, y0: 1, x1: 90, y1: 30 }
    }));
    const modes = [];
    const responses = [{ text: "Museum", confidence: 95 }, { text: retry, confidence }];
    const worker = {
      async setParameters(params) { modes.push(params.tessedit_pageseg_mode); },
      async recognize() { return { data: responses.shift() }; }
    };
    await recheckWords(worker, data, null, signal, () => ({}));
    assert.deepEqual(modes, ["7", "3"]);
    assert.equal(responses.length, 0);
    assert.equal(data.text, "Museyp 112.00 BN " + expected);
    assert.equal(data.words.at(-1).text, expected);
    const range = uncertainWords(data.text, data.words).at(-1);
    assert.equal(data.text.slice(range.start, range.end), expected);
  }
});

test("multilingual workers load from this site, reuse the same selection and refresh on changes", async () => {
  const { controls, window, getWorker, selectedLanguages } = loadPage();
  const created = [];
  window.Tesseract = { async createWorker(codes, mode, paths) {
    created.push([...codes]);
    assert.equal(paths.workerPath, "/assets/ocr/tesseract.js@5.1.1/worker.min.js");
    assert.equal(paths.corePath, "/assets/ocr/tesseract.js@5.1.1");
    assert.equal(paths.langPath, "/assets/ocr/models-4.0.0_best_int");
    return { terminate() {} };
  } };
  await getWorker();
  for (const code of ["fra", "spa"]) {
    controls.addLanguage.value = code;
    controls.addLanguage.change();
  }
  assert.ok(!controls.addLanguage.options.some(o => ["eng", "fra", "spa"].includes(o.value)));
  assert.equal(await getWorker(), await getWorker());
  controls.ocrLanguage.value = "fra";
  controls.ocrLanguage.change();
  await getWorker();
  controls.extraLanguages.children[0].click();
  assert.deepEqual([...selectedLanguages()], ["fra"]);
  assert.deepEqual(created, [["eng"], ["eng", "fra", "spa"], ["fra", "spa"]]);
});

test("PDF text preserves adjacent runs, word gaps and line breaks", () => {
  const { pdfText } = loadPage();
  const item = (str, x, y, hasEOL = false) => ({
    str, transform: [10, 0, 0, 10, x, y], width: str.length * 5, height: 10, hasEOL
  });
  assert.equal(pdfText([
    item("Inv", 0, 60), item("oice", 15, 60), item("42", 40, 60, true),
    item("Total", 0, 45), item("$15", 0, 30)
  ]), "Invoice 42\nTotal\n$15");
  assert.equal(pdfText([]), "");
  assert.equal(pdfText([item("  ", 0, 0)]), "");
  assert.equal(pdfText([item("bad\uFFFD", 0, 0)]), "");
  assert.equal(pdfText([item("日本語", 0, 0)]), "日本語");
});

test("batch ranges are bounded, ordered and unique", () => {
  const { parseRange, combinedText } = loadPage();
  assert.deepEqual([...parseRange("  ", 3)], [1, 2, 3]);
  assert.deepEqual([...parseRange("5, 2–3, 1-2", 5)], [1, 2, 3, 5]);
  for (const bad of ["1-9999999999", "0", "2-1", "1, ", "4.2", "abc"]) {
    assert.equal(parseRange(bad, 5), null);
  }
  const results = new Map([[3, { result: { text: "End" } }], [1, { result: { text: "Edited" } }]]);
  assert.equal(combinedText(results, n => "Page " + n), "Page 1\nEdited\n\nPage 3\nEnd");
});

test("batch cancellation preserves completed edits and resume skips them, including after a bad file", async () => {
  const { controls, batch, runBatch, itemResults, itemFailures } = loadPage();
  const read = [];
  let downloaded;
  let resume;
  const started = new Promise(resolve => { resume = resolve; });
  batch(async number => {
    read.push(number);
    if (number === 2) throw Error("bad file");
    if (number === 3 && read.length === 3) {
      resume();
      return new Promise(() => {});
    }
    return { result: { text: "Item " + number, label: "Test", editable: true } };
  }, text => { downloaded = text; });

  const pending = runBatch();
  await started;
  controls.cancelBatch.click();
  await pending;
  assert.equal(itemResults.size, 1);
  assert.ok(itemFailures.has(2));
  assert.equal(controls.output.readOnly, false);
  controls.output.value = "Edited";
  controls.output.input();
  await runBatch();
  assert.deepEqual(read, [1, 2, 3, 2, 3]);
  assert.equal(itemResults.size, 2);
  controls.downloadBatch.click();
  assert.equal(downloaded, "a\nEdited\n\nc\nItem 3");
  controls.pageRange.value = "2-3";
  controls.downloadBatch.click();
  assert.equal(downloaded, "c\nItem 3");
});

test("review links distinguish repeats, follow corrections and drop ambiguous replacements", () => {
  const { linkWords, adjustRanges } = loadPage();
  const before = "Total Museyp Total";
  const boxes = before.split(" ").map((text, i) => ({ text, x: 0, y: i / 3, w: .25, h: .1 }));
  const links = linkWords(before, boxes);
  assert.equal(links[2].start, 13);
  const changed = "Total Museum Total";
  const corrected = adjustRanges(links, before, changed);
  assert.equal(corrected[1].box, boxes[1]);
  const extended = adjustRanges(corrected, changed, "Total Museums Total");
  assert.equal(extended[1].end, 13);
  assert.equal(extended[2].start, 14);
  assert.equal(extended[2].box, boxes[2]);
  const replaced = adjustRanges(links, before, "New heading Total");
  assert.equal(replaced.length, 1);
  assert.equal(replaced[0].box, boxes[2]);
  assert.equal(replaced[0].start, 12);
});

test("low-confidence words keep their positions through edits and region joins", () => {
  const { uncertainWords, adjustRanges, summarizeRegions } = loadPage();
  const text = "one one two";
  const ranges = uncertainWords(text, [
    { text: "one", confidence: 75 }, { text: "one", confidence: 60 }, { text: "two", confidence: 40 }
  ]);
  assert.equal(ranges.length, 2);
  assert.equal(ranges[0].start, 4);
  const edited = "one corrected two";
  const next = adjustRanges(ranges, text, edited);
  assert.equal(next.length, 1);
  assert.equal(edited.slice(next[0].start, next[0].end), "two");
  const result = summarizeRegions([{ text: "first", confidence: 98 }, { text: edited, confidence: 68, ranges: next }]);
  assert.equal(result.text.slice(result.ranges[0].start, result.ranges[0].end), "two");
});

test("unreadable regions count toward confidence and are identified", () => {
  const { summarizeRegions } = loadPage();
  const result = summarizeRegions([{ text: "Hello", confidence: 98 }, { text: "", confidence: 90 }]);
  assert.equal(result.text, "Hello");
  assert.match(result.label, /1\/2 regions read · 49%/);
  assert.deepEqual([...result.missing], [2]);
});

test("cancelled, failed and empty retries preserve edits, successful retries can be undone", async () => {
  const { controls, showResult, simulate, runOcr } = loadPage();
  const original = { text: "Corrected", label: "1 word · Edited", editable: true };
  showResult(original);
  simulate(() => new Promise(() => {}));
  const pending = runOcr();
  assert.equal(controls.cancelOcr.hidden, false);
  controls.cancelOcr.click();
  await pending;
  assert.match(controls.status.textContent, /cancelled/);
  for (const retry of [async () => { throw Error("failure"); }, async () => ({ text: "" })]) {
    simulate(retry);
    await runOcr();
    assert.equal(controls.output.value, original.text);
    assert.equal(controls.output.readOnly, false);
    assert.equal(controls.downloadText.disabled, false);
    assert.equal(controls.runButton.disabled, false);
  }
  simulate(async () => ({ text: "New", label: "1 word", editable: true, missing: [] }));
  await runOcr();
  assert.equal(controls.output.value, "New");
  controls.restoreResult.click();
  assert.equal(controls.output.value, original.text);
  controls.output.value = "";
  controls.output.input();
  assert.equal(controls.downloadText.disabled, true);
  assert.equal(controls.copyButton.disabled, true);
});
