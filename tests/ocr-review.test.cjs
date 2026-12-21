const assert = require("node:assert/strict");
const test = require("node:test");
const { checks, difficult } = require("../assets/js/tools/ocr-review.js");
const { rowsOf } = require("../assets/js/tools/ocr-documents.js");

test("review accepts either local date order, checks leap years and preserves token offsets", () => {
  const text = "12/13/2023 13/12/2023 2024-02-29 29/02/23\n$1O.00 1l2.00 123.45\nTOTAL 11200";
  assert.deepEqual(checks(text).issues.map(({ start, end }) => text.slice(start, end)),
    ["29/02/23", "1O.00", "1l2.00", "11200"]);
  assert.deepEqual(checks("Ref 987654321\nMuseum 123456\n2024-02-28").issues, []);
});

test("receipt checks reconcile decimal commas and taxable items using integer cents", () => {
  const result = checks("Tea 0,10\nCoffee 0,20\nSUB-TOTAL 0,30\nCA SALES TAX 0,01\nTOTAL 0,31\nVisa 0,31");
  assert.equal(result.sums.length, 2);
  assert.deepEqual(result.issues, []);
  assert.ok(result.sums.every(sum => sum.includes("matches")));
});

test("receipt warnings point at the printed amount and clear after edits", () => {
  const text = "Ticket 12.00\nSubtotal 13.00\nTax 1.00\nTotal 13.00";
  const { issues } = checks(text);
  assert.deepEqual(issues.map(issue => issue.start), [text.indexOf("13.00"), text.lastIndexOf("13.00")]);
  assert.deepEqual(checks(text.replace("Subtotal 13", "Subtotal 12")).issues, []);
  assert.deepEqual(checks(text + "\nTotal 10.00").sums, []);
  assert.deepEqual(checks("Subtotal $14.00\nTotal €12.00").sums, []);
  assert.deepEqual(checks("Subtotal 10.00\nDiscount -1.00\nTotal 9.00").sums, []);
});

test("column-first scans reconcile in visual order and preserve the original text offsets", () => {
  const text = "Entry\nSubtotal\nTax\nTotal\n12.00\n12.00\n0.00\n13.00";
  let cursor = 0;
  const words = text.split("\n").map((token, i) => {
    const start = cursor;
    cursor += token.length + 1;
    return { start, text: token, x: i < 4 ? 0 : .6, y: (i % 4) * .1, h: .04 };
  });
  const result = checks(text, rowsOf(words));
  assert.equal(result.sums.length, 2);
  assert.equal(result.issues.length, 1);
  assert.equal(result.issues[0].start, text.indexOf("13.00"));
});

test("retry only when the region is empty, below 85% or at least one fifth uncertain", () => {
  const data = { text: "readable", confidence: 85, words: Array.from({ length: 5 }, () => ({ confidence: 75 })) };
  assert.equal(difficult(data), false);
  assert.equal(difficult({ ...data, text: " " }), true);
  assert.equal(difficult({ ...data, confidence: 84 }), true);
  data.words[0].confidence = 74;
  assert.equal(difficult(data), true);
});
