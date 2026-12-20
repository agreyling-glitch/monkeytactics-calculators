const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const { classify, collect, records, assets } = require("../assets/js/tools/ocr-codes.js");
const { csv } = require("../assets/js/tools/ocr-documents.js");

test("only credential-free HTTP(S) destinations offer a link", () => {
  const website = classify("https://example.org:8080/path?key=private", "QRCode");
  assert.equal(website.domain, "example.org:8080");
  assert.equal(website.type, "Website");
  assert.equal(website.url, "https://example.org:8080/path?key=private");
  for (const value of ["javascript:alert(1)", "https://name:pass@example.org/", "https://", "data:text/html,test", "file:///tmp/a"]) {
    assert.equal(classify(value, "QRCode").url, undefined);
  }
});

test("typed payloads remain data", () => {
  for (const [value, type] of [
    ["WIFI:S:test;P:demo;;", "Wi-Fi"], ["BEGIN:VCARD", "Contact"],
    ["mailto:a@example.org", "Email"], ["tel:+12345678", "Phone"], ["geo:0,0", "Location"],
    ["BEGIN:VEVENT", "Calendar"], ["hello", "Text"]
  ]) assert.deepEqual(classify(value, "QRCode"), { type });
  assert.equal(classify("123456789012", "UPC-A").type, "Product");
  assert.equal(classify("ABC123", "Code39").type, "Identifier");
});

test("tile coordinates map to the source and identical codes at separate positions survive", () => {
  const found = [];
  const code = (x, y) => ({ format: "Code39", text: "ABC123", position: {
    topLeft: { x, y }, topRight: { x: x + 100, y }, bottomLeft: { x, y: y + 32 }, bottomRight: { x: x + 100, y: y + 32 }
  } });
  collect(found, [code(500, 500), code(100, 50)], { x: 0, y: 0, w: 1, h: 1, width: 1000, height: 1000 });
  collect(found, [code(101, 100)], { x: .4, y: .4, w: .6, h: .6, width: 600, height: 600 });
  assert.equal(found.length, 2);
  assert.equal(found[0].box.x, .5);
  const rows = records([{ number: 1, codes: found }, { number: 3, codes: found.slice(1) }]);
  assert.deepEqual(rows.map(r => r.duplicateOf), [null, 1, 1]);
  assert.equal(rows[2].page, 3);
});

test("code exports preserve JSON values and escape spreadsheet formulas in CSV", () => {
  const value = '=SUM(1,2)';
  const [row] = records([{ number: 1, codes: [{ format: "QRCode", text: value, box: {} }] }]);
  assert.equal(JSON.parse(JSON.stringify(row)).value, value);
  assert.equal(csv([[row.value]]), '"\'=SUM(1,2)"');
});

test("the local code reader is included in offline assets", () => {
  const page = fs.readFileSync(path.join(__dirname, "../tools/ocr-utility.html"), "utf8");
  assert.match(page, /data-ocr-offline src="\/assets\/js\/tools\/ocr-codes\.js/);
  assert.match(page, /setupOcrOffline\(.*\.\.\.OcrCodes\.assets/);
  for (const asset of assets) assert.ok(fs.existsSync(path.join(__dirname, "..", asset.split("?")[0])));
});
