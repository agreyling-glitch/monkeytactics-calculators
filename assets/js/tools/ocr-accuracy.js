"use strict";

const OcrAccuracy = (() => {
  const segmenter = typeof Intl.Segmenter === "function"
    ? new Intl.Segmenter(undefined, { granularity: "grapheme" }) : null;
  const scripts = [
    /\p{Script=Latin}/u, /\p{Script=Cyrillic}/u, /\p{Script=Greek}/u,
    /\p{Script=Arabic}/u, /\p{Script=Hebrew}/u, /\p{Script=Devanagari}/u,
    /\p{Script=Bengali}/u, /\p{Script=Tamil}/u, /\p{Script=Thai}/u,
    /[\p{Script=Han}\p{Script=Hiragana}\p{Script=Katakana}]/u, /\p{Script=Hangul}/u
  ];

  function graphemes(text) {
    const normalized = text.normalize("NFC");
    return segmenter ? Array.from(segmenter.segment(normalized), item => item.segment) : Array.from(normalized);
  }

  function profile(token) {
    if (!/^\p{L}[\p{L}\p{M}\u200c\u200d]*$/u.test(token) || token.length > 128) return null;
    const script = scripts.findIndex(pattern => pattern.test(token));
    if (script < 0 || scripts.some((pattern, i) => i !== script && pattern.test(token))) return null;
    const joined = script >= 8;
    const letters = graphemes(token);
    if (letters.length < (joined ? 1 : script >= 3 ? 2 : 4) || letters.length > 24) return null;
    return { letters, script, joined, stretch: script <= 2 };
  }

  function eligible(text, start, end) {
    const info = profile(text.slice(start, end));
    if (!info) return false;
    if (info.joined) return !/\p{N}/u.test(text[start - 1] || "") && !/\p{N}/u.test(text[end] || "");
    // Do not correct parts of identifiers, hyphenated codes or prices.
    return (!start || /[\s(“«]/u.test(text[start - 1])) &&
      (end === text.length || /[\s),.!?;:،؟”»]/u.test(text[end]));
  }

  function plausible(before, after) {
    const a = profile(before), b = profile(after);
    if (!a || !b || a.script !== b.script || a.letters.length !== b.letters.length) return false;
    const changed = a.letters.filter((letter, i) => letter !== b.letters[i]).length;
    return changed > 0 && changed <= Math.max(1, Math.floor(a.letters.length / 3));
  }

  function passes(accuracy, cleanup) {
    if (accuracy === "high") {
      if (cleanup === "auto") return ["grayscale", "threshold", "restore"].map(mode => ({ mode, scale: 1 }));
      return [1, .86, .73].map(scale => ({ mode: cleanup, scale }));
    }
    const modes = cleanup !== "auto" ? [cleanup] : accuracy === "fast"
      ? ["grayscale"] : ["grayscale", "threshold", "shadow", "original"];
    return modes.map(mode => ({ mode, scale: 1 }));
  }

  // Give readable coverage some weight so a single confident fragment
  // doesn't beat an otherwise good page.
  function score(data) {
    const count = (data.text.match(/[\p{L}\p{N}]/gu) || []).length;
    if (!count) return data.text.trim() ? 0 : -1;
    return (Number(data.confidence) || 0) * Math.log2(2 + count) ** .45;
  }

  function orientation(samples) {
    const best = samples.reduce((a, b) => b.score > a.score ? b : a);
    return best.score > samples[0].score * 1.1 + 5 && best.confidence >= 50 ? best.angle : 0;
  }

  // Page segmentation can discard an isolated label entirely. Look for
  // one continuous band of ink, tolerating small gaps above diacritics.
  function singleLine({ data, width, height }) {
    if (width < height * 1.6) return false;
    let first = -1, last = -1, gap = 0;
    for (let y = 0; y < height; y++) {
      let ink = 0;
      for (let i = y * width * 4; i < (y + 1) * width * 4; i += 4) {
        if (data[i] + data[i + 1] + data[i + 2] < 510) ink++;
      }
      if (ink < width * .005) continue;
      if (first === -1) first = y;
      else gap = Math.max(gap, y - last - 1);
      last = y;
    }
    const band = last - first + 1;
    return band >= 6 && band < height * .8 && gap <= Math.max(2, band * .08);
  }

  // Use positions in the common deskewed plane, relative to the image
  // center. Different cleanup passes can split or omit entire words.
  function bounds(word, pass) {
    const { x0, y0, x1, y1 } = word.bbox;
    return {
      x: (x0 + x1 - pass.width) / (2 * pass.scale), y: (y0 + y1 - pass.height) / (2 * pass.scale),
      w: (x1 - x0) / pass.scale, h: (y1 - y0) / pass.scale
    };
  }

  function matchingWord(box, candidates) {
    let top = .55, match = null;
    for (const other of candidates) {
      const dx = Math.abs(box.x - other.x), dy = Math.abs(box.y - other.y);
      const w = Math.min(box.w, other.w, (box.w + other.w) / 2 - dx);
      const h = Math.min(box.h, other.h, (box.h + other.h) / 2 - dy);
      if (w <= 0 || h <= 0) continue;
      const overlap = w * h / (box.w * box.h + other.w * other.h - w * h);
      if (overlap > top) { top = overlap; match = other.token; }
    }
    return match;
  }

  // Both engines read the same pixels. Offer only aligned, confident single tokens.
  function compare(best, second, peers, uncertain) {
    const { data } = best;
    const plane = { width: 0, height: 0, scale: 1 };
    const candidates = second.words.filter(w => w.bbox && w.confidence >= 80 && /^\S{1,64}$/u.test(w.text.trim()))
      .map(w => ({ ...bounds(w, plane), token: w.text.trim() }));
    for (const word of data.words.filter(w => w.bbox && w.confidence < 75).slice(0, 256)) {
      const token = matchingWord(bounds(word, plane), candidates);
      if (token && token !== word.text.trim()) word.alternative = token;
    }
    // Require the full model and another cleanup pass to agree before changing a word.
    // Keep the original available for manual review, even after an automatic change.
    const pending = uncertain.filter(({ word }) => word.alternative);
    const originals = new Map(pending.map(({ word }) => [word, word.text]));
    const full = { ...best, words: second.words };
    for (const peer of peers) {
      if (!pending.length) break;
      const changed = vote(best, [full, peer], pending);
      for (const word of changed) word.alternative = originals.get(word);
    }
  }

  function vote(best, others, uncertain) {
    const peers = others.map(pass => pass.words.filter(word => word.bbox && word.confidence >= 85)
      .map(word => ({ ...bounds(word, pass), token: word.text.trim().normalize("NFC") })));
    const accepted = new Set();
    if (peers.length !== 2) return accepted;
    // Reverse order keeps offsets correct even when a grapheme changes length.
    for (const { word, start, end } of uncertain.slice(0, 256).reverse()) {
      if (!word.bbox || !eligible(best.data.text, start, end)) continue;
      const box = bounds(word, best);
      const first = matchingWord(box, peers[0]);
      if (!first || first !== matchingWord(box, peers[1])) continue;
      if (word.text.normalize("NFC") !== first) {
        if (!plausible(word.text, first)) continue;
        best.data.text = best.data.text.slice(0, start) + first + best.data.text.slice(end);
        word.text = first;
      }
      // A unanimous reading should not be overturned by isolated crops.
      accepted.add(word);
    }
    return accepted;
  }

  return { profile, eligible, plausible, passes, score, orientation, singleLine, vote, compare };
})();

if (typeof module !== "undefined") module.exports = OcrAccuracy;
