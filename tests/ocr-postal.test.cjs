const test = require("node:test");
const assert = require("node:assert/strict");
const { mask, decode, pair, compare } = require("../assets/js/tools/ocr-postal.js");

// USPS-B-3200 section 2.2 example, routing code 01234567891.
const example = "AADTFFDFTDADTAADAATFDTDDAAADDTDTTDAFADADDDTFFFDDTTTADFAAADFTDAADA";

test("postal routing preserves leading zeros, suppresses delivery point digits and rejects damage", () => {
  assert.equal(decode(example), "012345678");
  assert.equal(decode(example.slice(1)), null);
  for (let i = 0; i < 65; i++) {
    const changed = example.slice(0, i) + (example[i] === "F" ? "A" : "F") + example.slice(i + 1);
    assert.equal(decode(changed), null);
  }
});

test("only mask a four-state pattern and retain nearby printed marks", () => {
  const width = 360, height = 60;
  const data = new Uint8ClampedArray(width * height * 4).fill(255);
  const line = (x, from, to) => {
    for (let y = from; y <= to; y++) {
      const start = (y * width + x) * 4;
      data.fill(0, start, start + 8);
    }
  };
  for (let i = 0; i < 65; i++) line(10 + i * 5, 39, 54);
  const original = data.slice();
  assert.deepEqual(mask({ width, height, data }), []);
  for (let i = 0; i < 65; i++) line(10 + i * 5, "FA".includes(example[i]) ? 10 : 16, "FD".includes(example[i]) ? 25 : 19);
  const symbols = mask({ width, height, data });
  assert.equal(symbols.length, 1);
  assert.equal(symbols[0].zip, "012345678");
  assert.deepEqual(data, original);
});

test("associate only a unique nearby ZIP, never an ambiguous address or box number", () => {
  const symbol = { x0: 10, x1: 334, top: 10, bottom: 25, zip: "012345678" };
  const word = (text, x, y) => ({ text, bbox: { x0: x, x1: x + 24, y0: y, y1: y + 10 } });
  const box = word("12345", 90, 36), printed = word("01234-5678", 120, 60);
  pair([symbol], [box, printed, word("99999-9999", 110, 420)]);
  assert.equal(printed.postalIndex, 0);
  assert.equal(box.postalIndex, undefined);
  const a = word("01234-5678", 120, 60), b = word("01234-5555", 120, 90);
  pair([symbol], [a, b]);
  assert.equal(a.postalIndex, undefined);
  assert.equal(b.postalIndex, undefined);
  const five = word("01234", 120, 60);
  pair([symbol], [word("MA", 90, 60), five]);
  assert.equal(five.postalIndex, 0);
});

test("ZIP check compares only available digits and distinguishes unreadable or missing routes", () => {
  assert.match(compare("012345678", "01234-5678"), /ZIP\+4 matches/);
  assert.match(compare("012345678", "01234-5679"), /Check printed ZIP/);
  assert.match(compare("01234", "01234-5679"), /First five/);
  assert.match(compare("012345678", "01234"), /First five/);
  assert.match(compare("", "01234"), /no routing/);
  assert.match(compare(null, "01234"), /Checksum unavailable/);
  assert.match(compare("012345678"), /No unique/);
});
