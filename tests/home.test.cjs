const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const vm = require("node:vm");

const root = path.resolve(__dirname, "..");
const source = fs.readFileSync(path.join(root, "assets/js/shared/recent-tool.js"), "utf8");

function visit(id, localStorage) {
  const document = { currentScript: { dataset: { recentTool: id } } };
  const window = { addEventListener(event, listener) {
    assert.equal(event, "pageshow");
    listener();
  } };
  vm.runInNewContext(source, { window, document, localStorage });
}

test("recent tools retain the six latest distinct IDs even after a corrupt entry", () => {
  let value = "bad json";
  const storage = {
    getItem: () => value,
    setItem(key, json) {
      assert.equal(key, "monkeytactics.recent-tools");
      value = json;
    },
  };
  for (const id of "abcdefgb") visit(id, storage);
  assert.deepEqual(JSON.parse(value), ["b", "g", "f", "e", "d", "c"]);
  assert.doesNotThrow(() => visit("unit-converter", undefined));
});

test("each browser tool records its canonical menu ID, regardless of query and fragment", () => {
  const catalog = require("../assets/wasm/menu/tools-manifest.json");
  const pages = new Set();
  function check(items) {
    for (const item of items) {
      if (item.children?.length) check(item.children);
      else if (item.url.startsWith("/tools/")) pages.add(item.url.split("#")[0]);
    }
  }
  check(catalog);
  assert.equal(pages.size, 35);
  for (const url of pages) {
    const html = fs.readFileSync(path.join(root, url + ".html"), "utf8");
    const ids = [...html.matchAll(/recent-tool\.js\?v=[^"]+" data-recent-tool="([^"]+)"/g)];
    assert.deepEqual(ids.map(match => match[1]), [path.basename(url)], url);
  }
});
