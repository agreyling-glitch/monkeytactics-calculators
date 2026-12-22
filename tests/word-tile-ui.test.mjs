import assert from "node:assert/strict";
import fs from "node:fs";
import test from "node:test";
import vm from "node:vm";

const read = file => fs.readFileSync(new URL("../" + file, import.meta.url), "utf8");

function setup(reduce = false) {
  const buttons = [{}, {}, {}];
  const starters = { dataset: {}, querySelectorAll: () => buttons };
  const count = { classList: { toggle(name, value) { count[name] = value; } } };
  const ui = vm.runInNewContext(read("assets/js/tools/word-tile-ui.js") + "\nWordTileUI", {
    document: { getElementById: id => id === "letter-count" ? count : starters },
    matchMedia: () => ({ matches: reduce })
  });
  return { ui, buttons, starters, count };
}

test("each solver loads the shared tile renderer before its solver script", () => {
  for (const name of ["wordle-helper", "absurdle-solver", "antiwordle-solver", "quordle-solver", "octordle-solver", "sedecordle-solver"]) {
    const html = read("tools/" + name + ".html");
    const loader = html.indexOf("word-tile-ui.js?v=");
    assert.ok(loader > 0 && loader < html.indexOf("wasm-bridge.js?v="), name);
    assert.match(html, /word-tile-theme\.css\?v=/);
    assert.equal(html.match(/id="letter-count"/g)?.length, 1);
    if (html.includes("multi-board-layout-root")) {
      assert.match(html, /multi-board-theme\.css\?v=/);
      assert.match(html, /id="shared-starters"/);
    }
  }
});

test("starters and letter count follow the selected board length", () => {
  const { ui, count, starters, buttons } = setup();
  for (const length of [5, 4, 6, 5]) {
    let selected;
    ui.updateStarters(length, true, word => { selected = word; });
    for (const button of buttons) {
      button.onclick();
      assert.equal(selected, button.textContent);
      assert.equal(selected.length, length);
    }
    ui.updateCount(selected, length);
    assert.equal(count.complete, true);
    ui.updateCount("", length);
    assert.equal(count.textContent, "0 / " + length + " letters");
    assert.equal(count.complete, false);
    ui.updateStarters(length, false);
    assert.equal(starters.hidden, true);
  }
});

test("only changed, filled tiles animate and reduced motion keeps labels and feedback", () => {
  for (const reduce of [false, true]) {
    const { ui } = setup(reduce);
    let animations = 0;
    const tile = {
      animate() { animations++; },
      toggleAttribute(key, value) { this[key] = value; },
      setAttribute(key, value) { this[key] = value; }
    };
    ui.renderTile(tile, "e", "present", "E, wrong spot");
    ui.renderTile(tile, "e", "present", "E, wrong spot");
    ui.renderTile(tile, "e", "correct", "E, locked");
    assert.equal(tile.textContent, "E");
    assert.equal(tile.className, "correct");
    assert.equal(tile["aria-label"], "E, locked");
    ui.renderTile(tile, "", "neutral", "Letter 1");
    assert.equal(tile["data-filled"], false);
    assert.equal(animations, reduce ? 0 : 2);
  }
});
