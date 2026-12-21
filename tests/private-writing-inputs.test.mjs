import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync, readdirSync } from "node:fs";
import { privateInput } from "../apps/qr-studio/src/utils/privateInput.ts";

const read = file => readFileSync(new URL("../" + file, import.meta.url), "utf8");
const restrictions = {
  spellcheck: "false", autocorrect: "off", autocomplete: "off", writingsuggestions: "false",
  "data-gramm": "false", "data-gramm_editor": "false", "data-enable-grammarly": "false"
};

for (const name of ["ocr-utility", "word-character-counter", "qr-code-generator", "qr-code-decoder"]) {
  test(name + " opts out of browser writing assistance before user input", () => {
    const html = read("tools/" + name + ".html");
    assert.match(html, /<body\b[^>]*spellcheck="false"[^>]*writingsuggestions="false"/);
    for (const [tag] of html.matchAll(/<(?:input|textarea)\b[^>]*>/g)) {
      if (/type="(?:checkbox|radio|range|number|file|color)"/.test(tag)) continue;
      for (const [key, value] of Object.entries(restrictions)) {
        assert.ok(tag.includes(key + '="' + value + '"'), key + " missing from " + tag);
      }
    }
  });
}

test("OCR applies the same restrictions to editable CSV cells", () => {
  const html = read("tools/ocr-utility.html");
  const cell = html.slice(html.indexOf('const cell = document.createElement("input")'), html.indexOf("row.insertCell().append(cell)"));
  assert.match(cell, /cell\.spellcheck = false/);
  assert.match(cell, /cell\.autocomplete = "off"/);
  for (const key of ["autocorrect", "writingsuggestions", "data-gramm", "data-gramm_editor", "data-enable-grammarly"]) {
    assert.ok(cell.includes('cell.setAttribute("' + key + '", "' + restrictions[key] + '")'), key);
  }
});

test("QR text fields share privacy settings across payloads, styling, projects and exports", () => {
  const attrs = Object.fromEntries(Object.entries(privateInput).map(([k, v]) => [k.toLowerCase(), String(v)]));
  for (const [key, value] of Object.entries(restrictions)) assert.equal(attrs[key], value);
  const folder = "apps/qr-studio/src/components/";
  for (const file of readdirSync(new URL("../" + folder, import.meta.url))) {
    if (!file.endsWith(".tsx")) continue;
    for (const [tag] of read(folder + file).matchAll(/<(?:input|textarea)\b[^>]*>/g)) {
      if (/type="(?:checkbox|range|number|file|color|datetime-local)"/.test(tag)) continue;
      assert.ok(tag.includes("{...privateInput}"), file + " " + tag);
    }
  }
  assert.match(read("assets/generated/qr-studio/qr-studio.js"), /writingsuggestions:\s*"false"/);
});
