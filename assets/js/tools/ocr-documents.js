"use strict";

// Coordinates are fractions of the source image, measured from its upper left.
const OcrDocuments = (() => {
  // Scan a narrow horizontal band so a slightly uneven rule can drift a few
  // pixels. Only erase isolated strokes, leaving intersecting glyphs intact.
  function removeDividers({ data, width, height }) {
    const thickness = Math.max(3, Math.ceil(width / 250));
    const minLength = Math.max(100, Math.ceil(width * 0.18));
    const top = new Int32Array(width).fill(-1);
    const bottom = new Int32Array(width).fill(-1);
    const columns = new Int32Array(width);
    let changed = false;
    for (let y = 0; y < height; y++) {
      let hits = 0;
      for (let x = 0; x <= width; x++) {
        if (x < width) {
          const offset = (y * width + x) * 4;
          if (data[offset] < 210) {
            if (bottom[x] < y - 2) top[x] = y;
            bottom[x] = y;
          }
          const age = y - bottom[x];
          if (top[x] >= 0 && age >= 2 && age <= thickness + 2 && bottom[x] - top[x] < thickness) {
            columns[hits++] = x;
            continue;
          }
        }
        if (!hits || (x < width && x - columns[hits - 1] <= 4)) continue;
        const length = columns[hits - 1] - columns[0] + 1;
        if (length >= minLength && hits >= length * 0.92) {
          for (let k = 0; k < hits; k++) {
            const col = columns[k];
            for (let row = top[col]; row <= bottom[col]; row++) {
              const i = (row * width + col) * 4;
              data[i] = data[i + 1] = data[i + 2] = 255;
            }
          }
          changed = true;
        }
        hits = 0;
      }
    }
    return changed;
  }

  function rowsOf(words) {
    const rows = [];
    for (const word of [...words].sort((a, b) => a.y - b.y)) {
      const mid = word.y + word.h / 2;
      let row = rows.at(-1);
      if (!row || Math.abs(mid - row.mid) > Math.max(word.h, row.h) * 0.6) {
        row = { mid, h: word.h, words: [] };
        rows.push(row);
      }
      row.words.push(word);
      row.mid += (mid - row.mid) / row.words.length;
    }
    return rows.map(row => row.words.sort((a, b) => a.x - b.x));
  }

  function tableRows(text, words) {
    const lines = text.split(/\r?\n/).filter(line => line.trim());
    const fallback = lines.map(line => line.trim().split(/\s*\|\s*|\t+| {2,}/));
    if (!words.length) return fallback;
    const rows = rowsOf(words).map(row => {
      const cells = [];
      for (const word of row) {
        const last = cells.at(-1);
        const pitch = word.w / Math.max(1, word.text.length);
        if (!last || word.x - last.right > Math.max(.009, Math.min(pitch, last.pitch) * 1.65)) {
          cells.push({ x: word.x, text: word.text, right: word.x + word.w, pitch });
        } else {
          last.text += " " + word.text;
          last.right = word.x + word.w;
        }
      }
      return cells;
    });
    // Use the most complete row as a template. Preserve empty cells between columns.
    const anchors = rows.reduce((best, row) => row.length > best.length ? row : best, []);
    if (anchors.length < 2) return fallback;
    return rows.map(row => {
      const values = Array(anchors.length).fill("");
      let min = 0;
      row.forEach((cell, i) => {
        let col = min;
        const distance = a => Math.min(Math.abs(a.x - cell.x), Math.abs(a.right - cell.right));
        for (let j = min + 1; j <= anchors.length - (row.length - i); j++) {
          if (distance(anchors[j]) < distance(anchors[col])) col = j;
        }
        values[col] = cell.text;
        min = col + 1;
      });
      return values;
    });
  }

  function receiptRows(text, words) {
    const rows = [["Type", "Description", "Amount"]];
    const lines = words.length ? rowsOf(words).map(row => row.map(word => word.text).join(" ")) : text.split(/\r?\n/);
    for (const raw of lines) {
      const line = raw.trim();
      if (!line) continue;
      const match = line.match(/(?:^|\s)([-(]?\s*[$€£¥₹]?\s*-?\d[\d., ]*[.,]\d{2}\)?(?:\s*(?:USD|EUR|GBP|CAD|AUD|[$€£]))?)$/i);
      const description = match ? line.slice(0, match.index).trim() : line;
      let type = match ? "Item" : "Note";
      if (/\bsub\s*total\b/i.test(description)) type = "Subtotal";
      else if (/\b(total|amount due|balance due|grand total)\b/i.test(description)) type = "Total";
      else if (/\b(tax|vat|gst|hst|sales tax)\b/i.test(description)) type = "Tax";
      else if (/\b(cash|credit|debit|visa|mastercard|change|paid)\b/i.test(description)) type = "Payment";
      else if (/\b\d{1,4}[-./]\d{1,2}[-./]\d{1,4}\b/.test(line)) type = "Date";
      else if (rows.length === 1 && !match) type = "Merchant";
      rows.push([type, description, match ? match[1].trim() : ""]);
    }
    return rows;
  }

  function csv(rows) {
    return rows.map(row => row.map(value => {
      // Keep untrusted document text from being interpreted as spreadsheet formulas.
      const safe = /^\s*[=+@-]/.test(value) && !/^[+-]?\d+(?:[.,]\d+)?$/.test(value) ? "'" + value : value;
      return '"' + safe.replaceAll('"', '""') + '"';
    }).join(",")).join("\r\n");
  }

  function enhance(canvas, mode) {
    const { width, height } = canvas;
    const ctx = canvas.getContext("2d", { willReadFrequently: true });
    const image = ctx.getImageData(0, 0, width, height);
    const pixels = image.data;
    // Integral image for constant-time local luminance averages at two scales.
    const stride = width + 1;
    const sums = new Uint32Array(stride * (height + 1));
    for (let y = 0; y < height; y++) {
      let row = 0;
      for (let x = 0; x < width; x++) {
        const i = 4 * (y * width + x);
        const gray = (77 * pixels[i] + 150 * pixels[i + 1] + 29 * pixels[i + 2]) >> 8;
        pixels[i] = gray;
        row += gray;
        sums[(y + 1) * stride + x + 1] = sums[y * stride + x + 1] + row;
      }
    }
    function mean(x, y, radius) {
      const l = Math.max(0, x - radius), r = Math.min(width, x + radius + 1);
      const t = Math.max(0, y - radius), b = Math.min(height, y + radius + 1);
      return (sums[b * stride + r] - sums[b * stride + l] - sums[t * stride + r] + sums[t * stride + l]) / ((b - t) * (r - l));
    }
    const radius = Math.max(14, Math.round(Math.min(width, height) / 35));
    for (let y = 0; y < height; y++) {
      for (let x = 0; x < width; x++) {
        const i = 4 * (y * width + x);
        const gray = pixels[i];
        const local = mean(x, y, 1);
        let value;
        if (mode === "denoise") {
          const neighbors = (9 * local - gray) / 8;
          value = Math.abs(gray - neighbors) > 200 ? neighbors : gray * .65 + local * .35;
        } else if (mode === "sharpen") {
          value = gray + (gray - mean(x, y, 2)) * 1.4;
        } else {
          const background = Math.max(32, mean(x, y, radius));
          value = 255 * (gray * .8 + local * .2) / background;
          value = 250 + (value - 245) * 1.45;
        }
        pixels[i] = pixels[i + 1] = pixels[i + 2] = value;
      }
    }
    ctx.putImageData(image, 0, 0);
  }

  function imageBlob(canvas) {
    return new Promise((resolve, reject) => canvas.toBlob(blob => {
      if (blob) resolve(blob);
      else reject(new Error("Could not encode a page image"));
    }, "image/jpeg", .94));
  }

  function textBoxes(text, words) {
    const tokens = text.match(/\S+/gu) || [];
    if (words.length && tokens.length === words.length) {
      return words.map((word, i) => ({ ...word, text: tokens[i] }));
    }
    const lines = text.split(/\r?\n/).map(line => line.trim()).filter(Boolean);
    const rows = rowsOf(words);
    return lines.map((line, i) => {
      if (rows.length === lines.length) {
        const row = rows[i];
        const x = row[0].x, y = Math.min(...row.map(w => w.y));
        return { text: line, x, y, w: row.at(-1).x + row.at(-1).w - x, h: Math.max(...row.map(w => w.h)) };
      }
      // A substantially rewritten transcript no longer has exact word positions.
      const h = Math.min(.05, .9 / lines.length);
      return { text: line, x: .05, y: .05 + i * h, w: .9, h: h * .85 };
    });
  }

  // A scan is a JPEG plus invisible text. Type 3 glyphs need no external fonts.
  // Each 8-bit subset has a ToUnicode map, including UTF-16 surrogate pairs.
  async function searchablePdf(pages) {
    const objects = [null, null, null];
    const add = body => objects.push(body) - 1;
    const stream = (data, attrs = "") => new Blob([
      "<< " + attrs + " /Length " + (data.size ?? data.length) + " >>\nstream\n", data, "\nendstream"
    ]);
    const fonts = [];
    const codes = new Map();
    const hex = n => n.toString(16).padStart(2, "0");
    function encode(character) {
      if (!codes.has(character)) {
        if (codes.size % 250 === 0) fonts.push({ id: add(null), chars: [] });
        const index = fonts.length - 1;
        const code = fonts[index].chars.push(character);
        codes.set(character, { index, code: hex(code) });
      }
      return codes.get(character);
    }

    const kids = [];
    for await (const page of pages) {
      const { image, width, height, text, words } = page;
      const scale = page.scale || Math.min(1, 842 / Math.max(width, height));
      const w = width * scale, h = height * scale;
      const imageId = add(stream(image, "/Type /XObject /Subtype /Image /Width " + width + " /Height " + height +
        " /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode"));
      const commands = ["q " + w + " 0 0 " + h + " 0 0 cm /Scan Do Q", "BT 3 Tr"];
      const used = new Set();
      for (const box of textBoxes(text, words || [])) {
        const chars = Array.from(box.text);
        if (!chars.length) continue;
        const size = Math.max(.01, box.h * h);
        const advance = Math.max(.01, box.w * w / chars.length);
        const x = box.x * w, y = h - box.y * h - size * .88;
        commands.push([advance, 0, 0, size, x, y].map(v => v.toFixed(4)).join(" ") + " Tm");
        let font = -1, run = "";
        for (const c of chars) {
          const { index, code } = encode(c);
          if (font !== index) {
            if (run) commands.push("<" + run + "> Tj");
            font = index;
            used.add(index);
            commands.push("/F" + index + " 1 Tf");
            run = "";
          }
          run += code;
        }
        commands.push("<" + run + "> Tj");
      }
      commands.push("ET");
      const content = add(stream(commands.join("\n")));
      const resources = [...used].map(i => "/F" + i + " " + fonts[i].id + " 0 R").join(" ");
      kids.push(add("<< /Type /Page /Parent 2 0 R /MediaBox [0 0 " + w + " " + h + "] /Resources << /Font << " +
        resources + " >> /XObject << /Scan " + imageId + " 0 R >> >> /Contents " + content + " 0 R >>") + " 0 R");
    }
    if (!kids.length) throw new Error("No pages to export");
    objects[1] = "<< /Type /Catalog /Pages 2 0 R >>";
    objects[2] = "<< /Type /Pages /Count " + kids.length + " /Kids [" + kids.join(" ") + "] >>";
    const blank = add(stream("1000 0 d0"));
    fonts.forEach(({ id, chars }, i) => {
      const map = ["/CIDInit /ProcSet findresource begin 12 dict begin begincmap",
        "/CIDSystemInfo << /Registry (Adobe) /Ordering (UCS) /Supplement 0 >> def",
        "/CMapName /Text" + i + " def /CMapType 2 def", "1 begincodespacerange <00> <ff> endcodespacerange"];
      for (let start = 0; start < chars.length; start += 100) {
        const chunk = chars.slice(start, start + 100);
        map.push(chunk.length + " beginbfchar");
        chunk.forEach((c, j) => {
          const utf16 = c.split("").map(unit => unit.charCodeAt(0).toString(16).padStart(4, "0")).join("");
          map.push("<" + hex(start + j + 1) + "> <" + utf16 + ">");
        });
        map.push("endbfchar");
      }
      map.push("endcmap CMapName currentdict /CMap defineresource pop end end");
      const toUnicode = add(stream(map.join("\n")));
      objects[id] = "<< /Type /Font /Subtype /Type3 /Name /F" + i +
        " /FontBBox [0 -120 1000 880] /FontMatrix [0.001 0 0 0.001 0 0] /Resources << >> /FirstChar 1 /LastChar " +
        chars.length + " /Widths [" + "1000 ".repeat(chars.length) + "] /CharProcs << /blank " + blank +
        " 0 R >> /Encoding << /Type /Encoding /Differences [1 " + "/blank ".repeat(chars.length) +
        "] >> /ToUnicode " + toUnicode + " 0 R >>";
    });
    const parts = [new Blob(["%PDF-1.7\n%", new Uint8Array([222, 173, 190, 239]), "\n"])];
    let offset = parts[0].size;
    const xref = ["xref\n0 " + objects.length + "\n0000000000 65535 f \n"];
    for (let id = 1; id < objects.length; id++) {
      const part = new Blob([id + " 0 obj\n", objects[id], "\nendobj\n"]);
      parts.push(part);
      xref.push(String(offset).padStart(10, "0") + " 00000 n \n");
      offset += part.size;
    }
    return new Blob([...parts, ...xref, "trailer\n<< /Root 1 0 R /Size " + objects.length +
      " >>\nstartxref\n" + offset + "\n%%EOF\n"], { type: "application/pdf" });
  }

  return { rowsOf, tableRows, receiptRows, csv, enhance, imageBlob, searchablePdf, removeDividers };
})();

if (typeof module !== "undefined") module.exports = OcrDocuments;
