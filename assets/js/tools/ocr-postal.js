"use strict";

// USPS-B-3200, section 2.2 and Table 22. Only return the routing ZIP.
// Tracking and mailer identifiers are never displayed or stored.
const OcrPostal = (() => {
  // Each entry is 13 * character index + bit position.
  const down = [93,23,129,70,113,1,31,56,81,48,76,109,127,92,45,3,82,14,101,52,80,115,125,32,66,25,94,73,58,43,108,102,78,6,27,74,63,122,42,7,16,88,111,37,8,54,75,120,83,99,65,29,90,50,112,69,18,118,107,91,59,12,35,86,49];
  const up = [55,0,34,89,40,77,21,128,114,97,17,38,2,85,61,110,33,126,67,47,4,13,51,98,62,87,104,124,36,5,72,22,123,60,41,116,79,95,15,26,53,44,121,71,103,105,39,9,30,20,57,10,119,19,100,11,28,64,84,46,96,24,117,68,106];
  const values = new Map();

  function buildTable(weight, first, last) {
    for (let bits = 0; bits < 8192; bits++) {
      let mirror = 0, count = 0;
      for (let i = 0; i < 13; i++) {
        const bit = (bits >> i) & 1;
        count += bit;
        mirror = mirror * 2 + bit;
      }
      if (count !== weight || mirror < bits) continue;
      if (bits === mirror) values.set(bits, last--);
      else {
        values.set(bits, first++);
        values.set(mirror, first++);
      }
    }
  }

  function decode(bars) {
    if (!/^[FADT]{65}$/.test(bars)) return null;
    if (!values.size) {
      buildTable(5, 0, 1286);
      buildTable(2, 1287, 1364);
    }
    const words = new Array(10).fill(0);
    function set(bit) { words[Math.floor(bit / 13)] |= 1 << (bit % 13); }
    for (let i = 0; i < 65; i++) {
      if ("FD".includes(bars[i])) set(down[i]);
      if ("FA".includes(bars[i])) set(up[i]);
    }
    let check = 0;
    for (let i = 0; i < 10; i++) {
      if (!values.has(words[i])) {
        words[i] ^= 8191;
        check |= 1 << i;
      }
      if (!values.has(words[i])) return null;
      words[i] = values.get(words[i]);
    }
    if (words[0] >= 659) {
      words[0] -= 659;
      check |= 1024;
    }
    if (words[0] >= 659 || words[9] % 2 || words[9] >= 1272) return null;
    let payload = BigInt(words[0]);
    for (let i = 1; i < 9; i++) payload = payload * 1365n + BigInt(words[i]);
    payload = payload * 636n + BigInt(words[9] / 2);
    let crc = 2047;
    for (let i = 101; i >= 0; i--) {
      const bit = Number((payload >> BigInt(i)) & 1n);
      crc = ((crc << 1) ^ ((bit ^ (crc >> 10)) ? 0xf35 : 0)) & 2047;
    }
    if (crc !== check) return null;
    const route = Number(payload / (50n * 10n ** 18n));
    if (route > 101000100000) return null;
    if (!route) return "";
    if (route <= 100000) return String(route - 1).padStart(5, "0");
    if (route <= 1000100000) return String(route - 100001).padStart(9, "0");
    return String(route - 1000100001).padStart(11, "0").slice(0, 9);
  }

  // Look for an uninterrupted row of 65 evenly spaced trackers. Measure
  // each stroke vertically to distinguish full, ascending and descending bars.
  function mask({ data, width, height }) {
    const found = [];
    const dark = (x, y) => data[(y * width + x) * 4] < 150;
    const centers = [], widths = [];
    for (let y = 0; y < height; y++) {
      centers.length = widths.length = 0;
      for (let x = 0; x < width;) {
        if (!dark(x, y)) { x++; continue; }
        const left = x++;
        while (x < width && dark(x, y)) x++;
        centers.push((left + x - 1) / 2);
        widths.push(x - left);
      }
      for (let i = 0; i + 64 < centers.length; i++) {
        const left = centers[i], right = centers[i + 64], pitch = (right - left) / 64;
        if (pitch < 2.5 || left - centers[i - 1] < 1.6 * pitch || centers[i + 65] - right < 1.6 * pitch) continue;
        const strokes = [];
        for (let j = 0; j < 65; j++) {
          const x = Math.round(centers[i + j]);
          if (Math.abs(centers[i + j] - left - j * pitch) > .34 * pitch ||
              widths[i + j] < .2 * pitch || widths[i + j] > .8 * pitch) break;
          let top = y, bottom = y;
          while (top && y - top < pitch * 4 && dark(x, top - 1)) top--;
          while (bottom + 1 < height && bottom - y < pitch * 4 && dark(x, bottom + 1)) bottom++;
          if (bottom - top + 1 < .45 * pitch || bottom - top > 4.4 * pitch) break;
          strokes.push({ top, bottom });
        }
        if (strokes.length !== 65) continue;
        const top = Math.min(...strokes.map(s => s.top)), bottom = Math.max(...strokes.map(s => s.bottom));
        const span = bottom - top + 1;
        if (span < 2.2 * pitch || span > 4.6 * pitch) continue;
        const bars = strokes.map(s => (s.top - top < span * .2
          ? (bottom - s.bottom < span * .2 ? "F" : "A")
          : (bottom - s.bottom < span * .2 ? "D" : "T"))).join("");
        if (!["F", "A", "D", "T"].every(c => bars.split(c).length > 4)) continue;
        const zip = decode(bars);
        const x0 = Math.max(0, Math.floor(left - pitch * .5));
        const x1 = Math.min(width, Math.ceil(right + pitch * .5));
        const pad = Math.max(1, Math.round(pitch * .2));
        for (let row = Math.max(0, top - pad); row <= Math.min(height - 1, bottom + pad); row++) {
          data.fill(255, (row * width + x0) * 4, (row * width + x1) * 4);
        }
        found.push({ zip, x0, x1, top, bottom });
        i += 64;
      }
    }
    return found;
  }

  // Work in the deskewed OCR plane, before rotating back to the preview.
  function pair(symbols, words) {
    const targets = symbols.map(({ zip, x0, x1, bottom, top }) => {
      if (!zip) return null;
      const h = bottom - top + 1;
      const nearby = words.filter(({ bbox }) => bbox && bbox.y0 > bottom &&
        bbox.y1 < bottom + 8 * h && bbox.x0 > x0 - 3 * h && bbox.x1 < x1 + 5 * h);
      const candidates = nearby.filter(({ text, bbox }) => {
        if (/^\d{5}[-–]\d{4}$/.test(text.trim())) return true;
        if (!/^\d{5}$/.test(text.trim())) return false;
        // A five-digit PO box or account number alone is not a ZIP.
        return nearby.some(other => /^[A-Z]{2}$/i.test(other.text.trim()) &&
          other.bbox.x1 <= bbox.x0 && bbox.x0 - other.bbox.x1 < 2 * h &&
          Math.abs(other.bbox.y1 - bbox.y1) < .4 * h);
      });
      return candidates.length === 1 ? candidates[0] : null;
    });
    targets.forEach((target, i) => {
      if (target && targets.indexOf(target) === targets.lastIndexOf(target)) target.postalIndex = i;
    });
  }

  function compare(zip, printed) {
    if (zip === null) return "Postal bars skipped. Checksum unavailable.";
    if (!zip) return "Postal barcode has no routing ZIP.";
    const formatted = zip.length === 9 ? zip.slice(0, 5) + "-" + zip.slice(5) : zip;
    if (!printed || !/^\d{5}(?:[-–]\d{4})?$/.test(printed)) return "Barcode ZIP " + formatted + " · No unique printed ZIP to compare.";
    const digits = printed.replace(/[-–]/, "");
    const length = Math.min(zip.length, digits.length);
    const matches = zip.slice(0, length) === digits.slice(0, length);
    return "Barcode ZIP " + formatted + (matches ? (length === 5 ? " · First five digits match" : " · ZIP+4 matches")
      : " · Check printed ZIP") + " " + printed;
  }

  return { mask, decode, pair, compare };
})();

if (typeof module !== "undefined") module.exports = OcrPostal;
