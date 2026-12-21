const assert = require("node:assert/strict");
const test = require("node:test");
const { profile, eligible, plausible, passes, score, orientation, singleLine, vote, compare } = require("../assets/js/tools/ocr-accuracy.js");

test("accuracy plans respect manual cleanup and limit Fast to one reading", () => {
  assert.deepEqual(passes("fast", "auto"), [{ mode: "grayscale", scale: 1 }]);
  assert.equal(passes("balanced", "auto").length, 4);
  assert.deepEqual(passes("balanced", "denoise"), [{ mode: "denoise", scale: 1 }]);
  assert.deepEqual(passes("high", "auto").map(p => p.mode), ["grayscale", "threshold", "restore"]);
  const manual = passes("high", "original");
  assert.ok(manual.every(p => p.mode === "original"));
  assert.equal(new Set(manual.map(p => p.scale)).size, 3);
});

test("word retries support the script families in the language picker", () => {
  for (const text of ["Musée", "Музей", "Μουσείο", "مُتْحَف", "موزه", "میوزیم", "מוזיאון", "संग्रहालय",
    "জাদুঘর", "அருங்காட்சியகம்", "พิพิธภัณฑ์", "科学", "學", "ミュージアム", "박물관", "Việt"]) {
    assert.ok(eligible(text, 0, text.length), text);
  }
  assert.equal(profile("Cafe\u0301").letters.length, 4);
  assert.equal(profile("متحف").stretch, false);
  assert.ok(eligible("科学博物館", 2, 4));
  assert.ok(plausible("馆", "館"));
  assert.ok(plausible("Museyp", "Museum"));
  assert.ok(!plausible("Cafe\u0301", "Café"));
  assert.ok(!plausible("TEST", "ТЕSТ"));
  assert.ok(!eligible("CODE-123", 0, 4));
  assert.ok(!eligible("112.00", 0, 6));
});

test("rotation requires meaningful evidence over the original orientation", () => {
  const sample = (angle, text, confidence) => ({ angle, score: score({ text, confidence }), confidence });
  assert.equal(orientation([sample(0, "Museum receipt", 86), sample(90, "Museum receipt", 88)]), 0);
  assert.equal(orientation([sample(0, "", 0), sample(180, "Museum receipt", 96)]), 180);
  assert.equal(orientation([sample(0, "", 0), sample(270, "???", 88)]), 0);
});

test("isolated labels use line segmentation without merging distinct rows", () => {
  const width = 480, height = 96;
  const data = new Uint8ClampedArray(width * height * 4).fill(255);
  const sample = { data, width, height };
  const ink = (y, rows) => data.fill(0, y * width * 4, (y + rows) * width * 4);
  assert.equal(singleLine(sample), false);
  ink(22, 3);
  ink(27, 24);
  assert.equal(singleLine(sample), true);
  ink(64, 18);
  assert.equal(singleLine(sample), false);
});

test("word voting requires two confident, overlapping peers and preserves review confidence", () => {
  const word = (text, x0, confidence = 95) => ({ text, confidence, bbox: { x0, x1: x0 + 60, y0: 10, y1: 30 } });
  const pass = { width: 300, height: 100, scale: 1 };
  const original = word("Museyp", 10, 41);
  const data = { text: "Museyp 112.00", words: [original] };
  const best = { ...pass, data };
  const uncertain = [{ word: original, start: 0, end: 6 }];
  const peer = { ...pass, words: [word("Museum", 11)] };
  for (const other of [word("Museum", 190), word("Museun", 10), word("Museum", 10, 68)]) {
    vote(best, [peer, { ...pass, words: [other] }], uncertain);
    assert.equal(data.text, "Museyp 112.00");
  }
  const scaled = { width: 150, height: 50, scale: .5, words: [
    { text: "Museum", confidence: 90, bbox: { x0: 5, x1: 35, y0: 5, y1: 15 } }
  ] };
  assert.ok(vote(best, [peer, scaled], uncertain).has(original));
  assert.equal(data.text, "Museum 112.00");
  assert.equal(original.text, "Museum");
  assert.equal(original.confidence, 41);
  assert.ok(vote(best, [peer, scaled], uncertain).has(original), "unanimous words skip crop retries");
});

test("English comparison requires a second vote and keeps amounts manual", () => {
  const word = (text, x, confidence) => ({ text, confidence, bbox: { x0: x, y0: 0, x1: x + 40, y1: 12 } });
  const words = [word("Museyp", 0, 42), word("112.00", 60, 51), word("Door", 120, 53)];
  const data = { text: "Museyp 112.00 Door", words };
  const plane = { width: 200, height: 30, scale: 1 };
  const best = { ...plane, data };
  const second = { words: [word("Museum", 0, 94), word("172.00", 60, 97), word("Poor", 160, 93)] };
  const pending = words.map(word => {
    const start = data.text.indexOf(word.text);
    return { word, start, end: start + word.text.length };
  });
  compare(best, second, [], pending);
  assert.equal(data.text, "Museyp 112.00 Door");
  assert.equal(words[0].alternative, "Museum");
  assert.equal(words[2].alternative, undefined);
  compare(best, second, [{ ...plane, ...second }], pending);
  assert.equal(data.text, "Museum 112.00 Door");
  assert.equal(words[0].alternative, "Museyp");
  assert.equal(words[1].alternative, "172.00");
});
