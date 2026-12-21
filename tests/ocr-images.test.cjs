const test = require("node:test");
const assert = require("node:assert/strict");
const { analyze, rectangle, masked, margin, shadedPanels, mergePanel } = require("../assets/js/tools/ocr-images.js");

function page() {
  const width = 800, height = 900;
  const data = new Uint8ClampedArray(width * height * 4).fill(255);
  function fill(x, y, w, h, pixel) {
    for (let j = y; j < y + h; j++) for (let i = x; i < x + w; i++) {
      const color = typeof pixel === "function" ? pixel(i, j) : pixel;
      data.set(color, (j * width + i) * 4);
    }
  }
  return { width, height, data, fill };
}

test("graphic detection separates color art, shaded photos, chart bars and surrounding text", () => {
  const source = page();
  source.fill(80, 64, 96, 96, [20, 100, 210]);
  source.fill(80, 240, 344, 224, (i, j) => Array(3).fill(55 + (i * 11 + j * 91) % 140));
  for (let i = 0; i < 4; i++) source.fill(480 + i * 64, 400 - 40 * i, 40, 64 + 40 * i, [24, 178, 110]);
  for (let x = 80; x < 730; x += 9) source.fill(x, 488, 3, 21, [12, 12, 12]);
  const regions = analyze(source);
  assert.deepEqual(regions.map(r => r.kind), ["Logo or illustration", "Possible photo", "Possible chart"]);
  const photo = rectangle(regions[1].box, source.width, source.height);
  assert.ok(photo.x <= 80 && photo.x + photo.w >= 424);
  assert.ok(photo.y <= 240 && photo.y + photo.h >= 464 && photo.y + photo.h < 488);
  const chart = rectangle(regions[2].box, source.width, source.height);
  assert.ok(chart.x <= 480 && chart.x + chart.w >= 712);
});

test("blank pages, thin strokes, rules and full-page fills are not document image regions", () => {
  const source = page();
  assert.deepEqual(analyze(source), []);
  for (let y = 80; y < 800; y += 36) {
    source.fill(20, y, 720, 2, [0, 0, 0]);
    for (let x = 80; x < 680; x += 7) source.fill(x, y + 6, 2, 21, [0, 0, 0]);
  }
  assert.deepEqual(analyze(source), []);
  source.fill(0, 0, 800, 900, [0, 120, 225]);
  assert.deepEqual(analyze(source), []);
});

test("exclusions project onto the correct stacked crop without writing on the source", t => {
  const calls = [];
  const ctx = { drawImage(...args) { calls.push(args); }, fillRect(...args) { calls.push(args); } };
  global.document = { createElement: () => ({ getContext: () => ctx }) };
  t.after(() => { delete global.document; });
  const source = { width: 400, height: 300 }, target = { width: 200, height: 400 };
  const region = { box: { x: .1, y: .6, w: .6, h: .2 }, skip: false };
  assert.equal(masked(source, [region], target, 200, .5), source);
  region.skip = true;
  assert.equal(masked(source, [region], target, 0, .5), source);
  assert.notEqual(masked(source, [region], target, 200, .5), source);
  assert.deepEqual(calls, [[source, 0, 0], [40, 80, 240, 160]]);
});

test("crop margins shrink or expand within the original page", () => {
  const box = { x: .05, y: .3, w: .5, h: .6 };
  assert.deepEqual(rectangle(margin(box, 50), 100, 100), { x: 0, y: 0, w: 80, h: 100 });
  assert.deepEqual(rectangle(margin(box, -10), 100, 100), { x: 10, y: 36, w: 40, h: 48 });
});

test("small monochrome badges are detected without labeling letters or postal bars", () => {
  for (const radius of [9, 13, 21, 34]) {
    const source = page();
    const black = [10, 10, 10];
    for (let y = -radius; y <= radius; y++) {
      for (let x = -radius; x <= radius; x++) {
        const distance = Math.hypot(x, y) / radius;
        if (distance > 1) continue;
        // Reverse-print symbol inside a dark disk and a similarly sized bold O.
        if (Math.abs(distance - .48) > .08) source.fill(48 + x, 48 + y, 1, 1, black);
        if (distance > .49) source.fill(180 + x, 48 + y, 1, 1, black);
      }
    }
    for (let i = 0; i < 65; i++) source.fill(50 + i * 5, 128, 2, i % 2 ? 14 : 8, black);
    const icons = analyze(source).filter(region => region.kind === "Possible icon");
    assert.equal(icons.length, 1, "radius " + radius);
    assert.equal(icons[0].photo, false);
    const crop = rectangle(icons[0].box, source.width, source.height);
    assert.ok(crop.x <= 48 - radius && crop.x + crop.w > 48 + radius);
    assert.ok(crop.x + crop.w < 120 && crop.y + crop.h < 128);
  }
});

test("shaded text panels stay available for OCR alongside a real graphic", () => {
  for (const gray of [165, 190, 210]) {
    const source = page();
    source.fill(32, 112, 456, 120, (x, y) => Array(3).fill(gray + (x * 7 + y * 13) % 23 - 11));
    for (let y = 124; y < 210; y += 24) {
      for (let x = 60; x < 415; x += 15) {
        source.fill(x, y, 4, 17, [22, 22, 22]);
        source.fill(x, y, 10, 3, [32, 32, 32]);
      }
    }
    source.fill(560, 120, 128, 96, (x, y) => Array(3).fill(40 + (x * 73 + y * 29) % 155));
    const regions = analyze(source);
    const panels = shadedPanels(source);
    assert.equal(panels.length, 1, "gray level " + gray);
    assert.ok(panels[0].x + panels[0].w < .65);
    assert.equal(regions.length, 1, "gray level " + gray);
    assert.equal(regions[0].kind, "Possible photo");
    assert.ok(regions[0].box.x > .6);
  }
});

const panel = { x: 0, y: 100, w: 400, h: 100 };
function reading(text, confidence, y = 120) {
  return { text, confidence, words: text.split(/\s+/).map((token, i) => ({
    text: token, confidence, bbox: { x0: 20 * i, x1: 20 * i + 18, y0: y, y1: y + 15 }
  })) };
}

test("a missing shaded panel is inserted once with its mapped word boxes", () => {
  const header = reading("Report", 96, 20), footer = reading("Footer", 95, 220);
  const page = { text: "Report\nFooter", words: header.words.concat(footer.words) };
  const retry = reading("Office hours\nMonday", 88);
  assert.ok(mergePanel(page, panel, retry));
  assert.equal(page.text, "Report\nOffice hours\nMonday\nFooter");
  assert.equal(page.words[1].bbox.y0, 120);
  assert.equal(page.words.length, 5);
  assert.equal(mergePanel(page, panel, retry), false);
});

test("panel retries preserve numbers, strong readings and unrelated columns", () => {
  const page = reading("Blll 42", 50);
  assert.equal(mergePanel(page, panel, reading("Bill 420", 97)), false);
  assert.equal(mergePanel(page, panel, reading("Bill 42", 57)), false);
  assert.ok(mergePanel(page, panel, reading("Bill 42", 89)));
  assert.equal(mergePanel(page, panel, reading("Bell 42 today", 99)), false);
  assert.equal(page.text, "Bill 42");
  const mixed = reading("one two three", 50);
  mixed.words[1].bbox.x0 = 500;
  mixed.words[1].bbox.x1 = 540;
  assert.equal(mergePanel(mixed, panel, reading("new words here", 99)), false);
  assert.equal(mixed.text, "one two three");
});
