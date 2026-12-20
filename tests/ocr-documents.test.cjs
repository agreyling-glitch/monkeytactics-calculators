const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const vm = require("node:vm");
const { tableRows, receiptRows, csv, enhance, searchablePdf, removeDividers } = require("../assets/js/tools/ocr-documents.js");

test("receipt cleanup removes split, uneven rules but keeps intersecting strokes, minus signs and thick bars", () => {
  const width = 900, height = 80;
  const data = new Uint8ClampedArray(width * height * 4).fill(255);
  function ink(x, y, length) {
    const start = (y * width + x) * 4;
    data.fill(35, start, start + length * 4);
    for (let i = start + 3; i < start + length * 4; i += 4) data[i] = 255;
  }
  ink(45, 12, 24);
  for (let y = 22; y < 48; y++) ink(120, y, 3);
  for (let y = 60; y < 70; y++) ink(20, y, 850);
  const expected = data.slice();
  for (let y = 40; y <= 41; y++) {
    ink(20, y, 410);
    ink(470, y - 1, 210);
    ink(680, y, 190);
  }
  assert.equal(removeDividers({ data, width, height }), true);
  assert.deepEqual(data, expected);
  assert.equal(removeDividers({ data, width, height }), false);
});

test("table detection uses positions and preserves a missing middle value", () => {
  const word = (text, x, y) => ({ text, x, y, w: text.length * .015, h: .035 });
  const words = [
    word("Item", .1, .1), word("Qty", .4, .1), word("Total", .8, .1),
    word("Tea", .1, .2), word("bag", .155, .201), word("3.00", .81, .2)
  ];
  assert.deepEqual(tableRows("", words), [["Item", "Qty", "Total"], ["Tea bag", "", "3.00"]]);
  assert.deepEqual(tableRows("A\tB\nC  D", []), [["A", "B"], ["C", "D"]]);
});

test("receipt extraction separates amounts, taxes, dates and payments", () => {
  const rows = receiptRows("Blue Shop\n10/12/2026\nJuice $3.00\nVAT 0,30\nTotal 3,30\nCash 4,00", []);
  assert.deepEqual(rows.slice(1), [
    ["Merchant", "Blue Shop", ""], ["Date", "10/12/2026", ""], ["Item", "Juice", "$3.00"],
    ["Tax", "VAT", "0,30"], ["Total", "Total", "3,30"], ["Payment", "Cash", "4,00"]
  ]);
  assert.equal(csv([['a"b', "=1+1", " +cmd", "-2.50"]]), '"a""b","\'=1+1","\' +cmd","-2.50"');
});

test("image cleanup brightens shadowed paper and reduces isolated dark specks", () => {
  function process(mode, background) {
    const data = new Uint8ClampedArray(40 * 40 * 4).fill(background);
    const center = 4 * (40 * 20 + 20);
    data.fill(0, center, center + 3);
    enhance({ width: 40, height: 40, getContext: () => ({ getImageData: () => ({ data }), putImageData() {} }) }, mode);
    return [data[0], data[center]];
  }
  assert.ok(process("shadow", 110)[0] > 230);
  assert.equal(process("shadow", 110)[1], 0);
  assert.ok(process("denoise", 255)[1] > 220);
  assert.equal(process("sharpen", 150)[1], 0);
});

test("searchable PDF preserves binary stream offsets, Unicode mappings and page count", async () => {
  const image = new Blob([Uint8Array.of(255, 216, 255, 217)]);
  const page = { image, width: 600, height: 300, text: "Hello 世界", words: [] };
  const data = Buffer.from(await (await searchablePdf([page, { ...page, text: "Привет" }])).arrayBuffer()).toString("latin1");
  assert.match(data, /\/Count 2/);
  assert.match(data, /<4e16>/);
  assert.match(data, /<041f>/);
  assert.match(data, /BT 3 Tr/);
  const start = Number(data.match(/startxref\n(\d+)/)[1]);
  assert.equal(data.slice(start, start + 4), "xref");
  const offsets = data.slice(start).split("\n").slice(3);
  offsets.filter(line => line.endsWith(" n ")).forEach((line, i) => {
    assert.ok(data.startsWith((i + 1) + " 0 obj", Number(line.slice(0, 10))));
  });
});

test("offline worker only falls back to saved tool assets and never handles POST or remote URLs", async () => {
  const events = {};
  const keys = [];
  const context = {
    self: { location: { origin: "https://example.org" }, addEventListener: (name, fn) => { events[name] = fn; } },
    caches: { async match(url) { keys.push(url); return { ok: true }; } },
    fetch: async () => { throw new Error("offline"); }, URL
  };
  vm.runInNewContext(fs.readFileSync(require.resolve("../ocr-offline-sw.js"), "utf8"), context);
  function request(url, method = "GET", mode = "navigate") {
    let response;
    events.fetch({ request: { url, method, mode }, respondWith(value) { response = value; } });
    return response;
  }
  assert.equal(request("https://other.org/assets/image.jpg"), undefined);
  assert.equal(request("https://example.org/tools/ocr-utility", "POST"), undefined);
  assert.equal(request("https://example.org/tools/other"), undefined);
  assert.ok((await request("https://example.org/tools/ocr-utility?test")).ok);
  assert.ok((await request("https://example.org/assets/ocr/model.gz", "GET", "cors")).ok);
  assert.deepEqual(keys, ["/tools/ocr-utility", "https://example.org/assets/ocr/model.gz"]);
});
