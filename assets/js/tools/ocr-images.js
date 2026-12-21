"use strict";

// Find likely graphic regions from dense ink, color and continuous tones.
// Coordinates always refer to the unmodified page, before OCR deskew or scaling.
const OcrImages = (() => {
  // Small reverse-print icons can occupy only two or three tiles after a
  // full page is scaled down. Check dark components at sample resolution.
  function findBadges(data, width, height, regions) {
    const ink = new Uint8Array(width * height);
    for (let i = 0; i < ink.length; i++) {
      const p = i * 4;
      ink[i] = data[p] + 2 * data[p + 1] + data[p + 2] < 600;
    }
    const stack = [];
    for (let start = 0; start < ink.length; start++) {
      if (ink[start] !== 1) continue;
      let left = width, right = 0, top = height, bottom = 0, count = 0;
      stack.push(start);
      ink[start] = 2;
      while (stack.length) {
        const k = stack.pop(), x = k % width, y = Math.floor(k / width);
        count++;
        left = Math.min(left, x);
        right = Math.max(right, x);
        top = Math.min(top, y);
        bottom = Math.max(bottom, y);
        if (x && ink[k - 1] === 1) { ink[k - 1] = 2; stack.push(k - 1); }
        if (x + 1 < width && ink[k + 1] === 1) { ink[k + 1] = 2; stack.push(k + 1); }
        if (ink[k - width] === 1) { ink[k - width] = 2; stack.push(k - width); }
        if (ink[k + width] === 1) { ink[k + width] = 2; stack.push(k + width); }
      }
      const w = right - left + 1, h = bottom - top + 1;
      if (w < 16 || h < 16 || w > 112 || h > 112 || Math.abs(w - h) > w * .14 ||
          count < w * h * .38 || count > w * h * .86) continue;

      // Require a dark ring, clear corners and space around the badge.
      // This rejects most bold letters, nearby text, square marks and codes.
      let ring = 0, dark = 0, outside = 0, interior = 0, core = 0;
      const pad = Math.max(2, Math.round(w * .08));
      const x0 = Math.max(0, left - pad), x1 = Math.min(width, right + 1 + pad);
      const y0 = Math.max(0, top - pad), y1 = Math.min(height, bottom + 1 + pad);
      for (let y = y0; y < y1; y++) {
        for (let x = x0; x < x1; x++) {
          const radius = ((2 * x - left - right) / w) ** 2 + ((2 * y - top - bottom) / h) ** 2;
          const filled = ink[y * width + x] > 0;
          if (radius > .62 && radius < .81) { ring++; if (filled) dark++; }
          if (radius > 1.18 && filled) outside++;
          if (radius < .5 && !filled) interior++;
          if (radius < .10 && filled) core++;
        }
      }
      if (dark < ring * .9 || outside > w * h * .06 || interior < w * h * .012 || interior > w * h * .25 ||
          core < w * h * .025) continue;
      // Round letters can also have a filled center. Reject marks embedded
      // in a text run by looking for neighboring ink beyond the crop.
      const gap = Math.ceil(w * .25);
      let neighbors = 0;
      for (let y = top; y <= bottom; y++) {
        for (let x = Math.max(0, x0 - gap); x < x0; x++) if (ink[y * width + x]) neighbors++;
        for (let x = x1; x < Math.min(width, x1 + gap); x++) if (ink[y * width + x]) neighbors++;
      }
      if (neighbors > w * h * .025) continue;
      const box = { x: x0 / width, y: y0 / height, w: (x1 - x0) / width, h: (y1 - y0) / height };
      const existing = regions.find(({ box: r }) =>
        Math.abs(r.x + r.w / 2 - box.x - box.w / 2) < r.w / 2 &&
        Math.abs(r.y + r.h / 2 - box.y - box.h / 2) < r.h / 2);
      if (existing && existing.box.w * existing.box.h > 2 * box.w * box.h) continue;
      const badge = { kind: "Possible icon", photo: false, box };
      if (existing) Object.assign(existing, badge);
      else regions.push(badge);
    }
  }

  // Gray billing panels can form one connected patch of "ink". Look for a
  // common paper shade and repeated strokes separated by that background.
  function textPanel(data, width, x0, y0, x1, y1) {
    const w = x1 - x0, h = y1 - y0;
    if (w < 64 || w < h * 1.2) return false;
    const histogram = new Uint32Array(256);
    for (let y = y0; y < y1; y++) {
      for (let i = (width * y + x0) * 4; i < (width * y + x1) * 4; i += 4) {
        const r = data[i], g = data[i + 1], b = data[i + 2];
        if (Math.max(r, g, b) - Math.min(r, g, b) <= 36) histogram[(r + 2 * g + b) >> 2]++;
      }
    }
    let peak = 0, total = 0, shade = 0;
    for (let value = 126; value <= 255; value++) {
      total += histogram[value];
      if (value >= 158) total -= histogram[value - 32];
      if (total > peak) { peak = total; shade = value - 15; }
    }
    if (peak < w * h / 3) return false;

    let strokeRows = 0, quietRows = 0;
    for (let y = y0; y < y1; y++) {
      let strokes = 0, ink = 0, dark = false;
      for (let i = (width * y + x0) * 4; i < (width * y + x1) * 4; i += 4) {
        const value = (data[i] + 2 * data[i + 1] + data[i + 2]) >> 2;
        if (value < shade - 60) {
          if (!dark) strokes++;
          dark = true;
          ink++;
        } else if (value >= shade - 32) dark = false;
      }
      if (strokes >= 6 && ink < w * .7) strokeRows++;
      if (ink < w * .07) quietRows++;
    }
    return strokeRows >= h * .12 && quietRows >= h * .08;
  }

  function components(cells, cols, rows, maxArea, colors, tones) {
    const groups = [];
    for (let start = 0; start < cells.length; start++) {
      if (!cells[start]) continue;
      const queue = [start];
      cells[start] = 0;
      let left = cols, top = rows, right = 0, bottom = 0, color = 0, texture = 0;
      for (let n = 0; n < queue.length; n++) {
        const k = queue[n], x = k % cols, y = Math.floor(k / cols);
        left = Math.min(left, x);
        right = Math.max(right, x + 1);
        top = Math.min(top, y);
        bottom = Math.max(bottom, y + 1);
        color += colors?.[k] || 0;
        texture += tones?.[k] || 0;
        for (let j = Math.max(0, y - 1); j <= Math.min(rows - 1, y + 1); j++) {
          for (let i = Math.max(0, x - 1); i <= Math.min(cols - 1, x + 1); i++) {
            const next = j * cols + i;
            if (cells[next]) { cells[next] = 0; queue.push(next); }
          }
        }
      }
      const w = right - left, h = bottom - top, area = w * h;
      if (w < 2 || h < 3 || area < 16 || area > cells.length * maxArea || queue.length < area * .25) continue;
      groups.push({ left, right, top, bottom, color, texture, count: queue.length });
    }

    return groups;
  }

  // Work on the upright scan before thresholding can turn gray paper white.
  // A separate tile map catches light backgrounds that are too pale to count as ink.
  function shadedPanels({ data, width, height }) {
    const tile = 8, cols = Math.ceil(width / tile), rows = Math.ceil(height / tile);
    const cells = new Uint8Array(cols * rows);
    for (let y = 0; y < height; y += tile) {
      for (let x = 0; x < width; x += tile) {
        let gray = 0;
        for (let j = y; j < Math.min(y + tile, height); j++) {
          for (let i = x; i < Math.min(x + tile, width); i++) {
            const p = (j * width + i) * 4;
            const r = data[p], g = data[p + 1], b = data[p + 2];
            const value = (r + 2 * g + b) >> 2;
            if (value >= 130 && value <= 233 && Math.max(r, g, b) - Math.min(r, g, b) <= 36) gray++;
          }
        }
        cells[(y / tile) * cols + x / tile] = gray >= 18;
      }
    }
    const panels = [];
    for (const { left, top, right, bottom, count } of components(cells, cols, rows, .9)) {
      const x = left * tile, y = top * tile;
      const x1 = Math.min(width, right * tile), y1 = Math.min(height, bottom * tile);
      if (count < .55 * (right - left) * (bottom - top) || y1 - y < 24) continue;
      if (textPanel(data, width, x, y, x1, y1)) {
        panels.push({ x: x / width, y: y / height, w: (x1 - x) / width, h: (y1 - y) / height });
        if (panels.length === 8) break;
      }
    }
    return panels;
  }

  // Word boxes on both readings are in the same deskewed coordinate system.
  // Only splice a contiguous run we can map back to the unchanged page text.
  function mergePanel(page, box, retry) {
    const text = retry.text.trim();
    if (!(retry.confidence >= 60) || !retry.words.length || !/[\p{L}\p{N}]{2}/u.test(text)) return false;
    const compact = value => value.replace(/\s/g, "");
    if (compact(retry.words.map(w => w.text).join("")) !== compact(text)) return false;
    const entries = [];
    let cursor = 0, first = -1, last = -1;
    for (const word of page.words) {
      const token = word.text.trim(), b = word.bbox;
      const start = page.text.indexOf(token, cursor);
      if (!token || !b || start < 0 || page.text.slice(cursor, start).trim()) return false;
      cursor = start + token.length;
      const x = (b.x0 + b.x1) / 2, y = (b.y0 + b.y1) / 2;
      if (x >= box.x && x < box.x + box.w && y >= box.y && y < box.y + box.h) {
        if (first < 0) first = entries.length;
        if (last >= 0 && last !== entries.length - 1) return false;
        last = entries.length;
      }
      entries.push({ start, end: cursor, y });
    }
    if (page.text.slice(cursor).trim()) return false;
    let start, end;
    if (first >= 0) {
      start = entries[first].start;
      end = entries[last].end;
      const previous = page.text.slice(start, end);
      const old = page.words.slice(first, last + 1);
      const mean = old.reduce((sum, w) => sum + w.confidence, 0) / old.length;
      const oldLength = compact(previous).length;
      const newLength = compact(text).length;
      if (compact(previous) === compact(text) || newLength < oldLength * .9 ||
          (newLength <= oldLength * 1.2 && retry.confidence < mean + 4)) return false;
      // Preserve complete numeric tokens and trusted readings in order.
      let offset = 0;
      for (const word of old) {
        if (word.confidence < 85 && !word.original && !/\p{N}/u.test(word.text)) continue;
        while (offset < retry.words.length && retry.words[offset].text.trim() !== word.text.trim()) offset++;
        if (offset === retry.words.length) return false;
        if (word.original || word.alternative) retry.words[offset] = word;
        offset++;
      }
    } else {
      first = entries.findIndex(entry => entry.y >= box.y + box.h);
      if (first < 0) first = entries.length;
      last = first - 1;
      start = end = entries[first]?.start ?? page.text.length;
      if (page.text.slice(0, start).split("\n").at(-1).trim() && first < entries.length) return false;
    }
    const before = page.text.slice(0, start), after = page.text.slice(end);
    const inserted = last < first;
    page.text = before + (inserted && before && !before.endsWith("\n") ? "\n" : "") +
      text + (inserted && after ? "\n" : "") + after;
    page.words.splice(first, last - first + 1, ...retry.words);
    page.confidence = Math.round(page.words.reduce((sum, word) => sum + word.confidence, 0) / page.words.length);
    return true;
  }

  function analyze({ data, width, height }) {
    const tile = 8, cols = Math.ceil(width / tile), rows = Math.ceil(height / tile);
    const cells = new Uint8Array(cols * rows);
    const tones = new Uint8Array(cells.length);
    const colors = new Uint8Array(cells.length);
    for (let y = 0; y < height; y += tile) {
      for (let x = 0; x < width; x += tile) {
        let ink = 0, tint = 0, mid = 0, bins = 0;
        for (let j = y; j < Math.min(y + tile, height); j++) {
          for (let i = x; i < Math.min(x + tile, width); i++) {
            const p = (j * width + i) * 4;
            const r = data[p], g = data[p + 1], b = data[p + 2];
            const value = (r + 2 * g + b) >> 2;
            if (value < 200) ink++;
            if (Math.max(r, g, b) - Math.min(r, g, b) > 42) tint++;
            if (value > 36 && value < 223) {
              mid++;
              bins |= 1 << (value >> 4);
            }
          }
        }
        const k = (y / tile) * cols + x / tile;
        let variety = 0;
        for (; bins; bins &= bins - 1) variety++;
        colors[k] = tint >= 20;
        tones[k] = mid >= 30 && variety >= 3;
        cells[k] = ink >= 43 || tint >= 24 || tones[k];
      }
    }

    const groups = components(cells, cols, rows, .82, colors, tones);

    // Group aligned columns of bar charts while leaving their captions outside.
    const regions = [];
    const pending = groups.sort((a, b) => a.left - b.left).slice(0, 512);
    for (const group of pending) {
      if (group.used) continue;
      const { left, bottom } = group;
      const bars = [group];
      const barWidth = group.right - left;
      if (bottom - group.top >= barWidth && group.color > group.count * .45) {
        for (const part of pending) {
          const gap = part.left - bars.at(-1).right;
          if (gap > Math.max(4, barWidth * 1.5)) break;
          if (gap >= 0 && !part.used && Math.abs(part.bottom - bottom) <= 1 &&
              Math.abs(part.right - part.left - barWidth) <= 1 && part.color > part.count * .45) bars.push(part);
        }
      }
      const chart = bars.length >= 3;
      if (chart) for (const bar of bars) bar.used = true;
      const top = chart ? Math.min(...bars.map(bar => bar.top)) : group.top;
      const right = chart ? bars.at(-1).right : group.right;
      const w = right - left, h = bottom - top;
      if (w < 4 || h < 4 || w * h < 30 || w > 9 * h || h > 6 * w) continue;
      const photo = !chart && group.texture > .35 * w * h && group.count > .72 * w * h;
      // Tiny dense patches on low-resolution scans are often bold text or halftone noise.
      if (!chart && group.color < group.count * .1 && w * h < .003 * cells.length) continue;
      if (!photo && !chart && !group.color && (h < 7 || w < 7 || group.count < w * h * .47)) continue;
      const x0 = Math.max(0, left * tile - 4), y0 = Math.max(0, top * tile - 4);
      const x1 = Math.min(width, right * tile + 4), y1 = Math.min(height, bottom * tile + 4);
      if (!chart && textPanel(data, width, x0, y0, x1, y1)) continue;
      regions.push({
        kind: chart ? "Possible chart" : photo ? "Possible photo" : "Logo or illustration",
        photo, box: { x: x0 / width, y: y0 / height, w: (x1 - x0) / width, h: (y1 - y0) / height }
      });
    }
    findBadges(data, width, height, regions);
    return regions.sort((a, b) => b.box.w * b.box.h - a.box.w * a.box.h).slice(0, 24)
      .sort((a, b) => a.box.y - b.box.y || a.box.x - b.box.x);
  }

  function detect(source, codes = [], skipPhotos = false) {
    const scale = Math.min(1, 1500 / Math.max(source.width, source.height));
    const sample = document.createElement("canvas");
    sample.width = Math.max(1, Math.round(source.width * scale));
    sample.height = Math.max(1, Math.round(source.height * scale));
    const ctx = sample.getContext("2d");
    ctx.drawImage(source, 0, 0, sample.width, sample.height);
    const pixels = ctx.getImageData(0, 0, sample.width, sample.height);
    return analyze(pixels).filter(({ box: r }) => !codes.some(({ box: c }) =>
      c.x < r.x + r.w && c.x + c.w > r.x && c.y < r.y + r.h && c.y + c.h > r.y))
      .map(region => {
        // Keep small marks and page-sized photos available for text recognition.
        const area = region.box.w * region.box.h;
        return { ...region, skip: skipPhotos && region.photo && area >= .01 && area <= .55 };
      });
  }

  function margin(box, percent) {
    const dx = box.w * percent / 100, dy = box.h * percent / 100;
    const x = Math.max(0, box.x - dx), y = Math.max(0, box.y - dy);
    return { x, y, w: Math.min(1, box.x + box.w + dx) - x, h: Math.min(1, box.y + box.h + dy) - y };
  }

  function rectangle(box, width, height) {
    const x = Math.max(0, Math.round(box.x * width)), y = Math.max(0, Math.round(box.y * height));
    return { x, y, w: Math.min(width, Math.round((box.x + box.w) * width)) - x,
      h: Math.min(height, Math.round((box.y + box.h) * height)) - y };
  }

  // A combined crop stacks regions vertically. Project exclusions back into each
  // source canvas so OCR word coordinates still line up with the composite.
  function masked(source, regions, target, top, factor) {
    let copy = null;
    for (const region of regions) {
      if (!region.skip) continue;
      const { x, y, w, h } = rectangle(region.box, target.width, target.height);
      if (y + h <= top || y >= top + source.height * factor || x >= source.width * factor) continue;
      if (!copy) {
        copy = document.createElement("canvas");
        copy.width = source.width;
        copy.height = source.height;
        copy.getContext("2d").drawImage(source, 0, 0);
      }
      const ctx = copy.getContext("2d");
      ctx.fillStyle = "white";
      ctx.fillRect(x / factor, (y - top) / factor, w / factor, h / factor);
    }
    return copy || source;
  }

  function crop(source, box, limit = Infinity) {
    const { x, y, w, h } = rectangle(box, source.width, source.height);
    const canvas = document.createElement("canvas");
    const scale = Math.min(1, limit / Math.max(w, h));
    canvas.width = Math.max(1, Math.round(w * scale));
    canvas.height = Math.max(1, Math.round(h * scale));
    canvas.getContext("2d").drawImage(source, x, y, w, h, 0, 0, canvas.width, canvas.height);
    return canvas;
  }
  return { analyze, shadedPanels, mergePanel, detect, rectangle, masked, crop, margin };
})();

if (typeof module !== "undefined") module.exports = OcrImages;
