"use strict";

const OcrReview = (() => {
  function difficult(data) {
    const count = data.words.length;
    return !data.text.trim() || data.confidence < 85 ||
      (count > 0 && data.words.filter(w => w.confidence < 75).length >= count / 5);
  }

  function validDate(a, b, c) {
    const year = Number(a.length === 4 ? a : c.length === 2 ? "20" + c : c);
    const valid = (month, day) => month >= 1 && month <= 12 && day >= 1 &&
      day <= new Date(Date.UTC(year, month, 0)).getUTCDate();
    return a.length === 4 ? valid(+b, +c) : valid(+a, +b) || valid(+b, +a);
  }

  // Only reconcile explicit two-decimal amounts. Skip mixed currencies,
  // multiple receipts and adjustments that cannot be classified safely.
  function checks(text, sourceRows) {
    const issues = [], sums = [], rows = [], currencies = new Set();
    function flag(start, token, message) {
      if (issues.length < 100) issues.push({ start, end: start + token.length, message });
    }
    for (const date of text.matchAll(/\b(\d{4}|\d{1,2})([-/])(\d{1,2})\2(\d{4}|\d{2})\b/g)) {
      if (date[1].length === 4 && date[4].length === 4) continue;
      if (!validDate(date[1], date[3], date[4])) flag(date.index, date[0], "Check calendar date");
    }
    for (const token of text.matchAll(/(?:^|(?<=[\s$€£]))[0-9OoIl]+(?:[.,][0-9OoIl]+)*(?=$|[\s,;:])/g)) {
      if (/\d/.test(token[0]) && /[OoIl]/.test(token[0])) flag(token.index, token[0], "Check O/0 or I/l/1");
    }
    let ambiguous = false;
    const receipt = /\b(?:sub[ -]?total|total)\b/i.test(text);
    // OCR can emit the labels and amounts in separate columns. Rebuild
    // visual lines while retaining the offset of each amount in the editor.
    const lines = sourceRows ? sourceRows.map(row => {
      const raw = row.map(word => word.text).join(" ");
      return { 0: raw, row };
    }) : text.matchAll(/[^\r\n]+/g);
    for (const line of lines) {
      const raw = line[0].trimEnd();
      const amount = /(?:^|\s)(-?[$€£]?-?\d[\d.,]*)(?:\s+(USD|EUR|GBP|CAD|AUD))?$/i.exec(raw);
      const label = raw.slice(0, amount ? amount.index : raw.length).trim().replace(/:$/, "");
      const type = /^sub[ -]?total$/i.test(label) ? "subtotal"
        : /^(grand total|total|amount due|balance due)$/i.test(label) ? "total"
        : /^(?:(?:\w+ )*tax|vat|gst|hst)(?: \d+(?:[.,]\d+)?%)?$/i.test(label) ? "tax"
        : /^(cash|visa|credit|paid|change|payment|card|debit|mastercard)\b/i.test(label) ? "payment" : "item";
      if (!amount) {
        if (/^(sub[ -]?total|total|tax|vat|gst|hst)\b/i.test(label)) ambiguous = true;
        continue;
      }
      const token = amount[1];
      const start = line.row ? line.row.at(amount[2] ? -2 : -1)?.start
        : line.index + amount.index + amount[0].indexOf(token);
      if (line.row && (start == null || text.slice(start, start + token.length) !== token)) {
        ambiguous = true;
        continue;
      }
      const number = token.replace(/[$€£]/, "");
      const money = /^(-?)(\d{1,3}(?:,\d{3})+|\d+)\.(\d{2})$/.exec(number) ||
        /^(-?)(\d{1,3}(?:\.\d{3})+|\d+),(\d{2})$/.exec(number);
      const explicit = /[$€£]/.test(token) || amount[2] || ["subtotal", "total", "tax"].includes(type);
      if (!money) {
        if (explicit || (/^-?\d+[.,]\d$/.test(number) && label.length && receipt)) {
          ambiguous = true;
          if (/^-?\d{3,}$/.test(number)) flag(start, token, "Possible missing decimal separator");
          else if (/[.,]/.test(number)) flag(start, token, "Check price format");
        }
        continue;
      }
      const cents = (Number(money[2].replace(/[.,]/g, "")) * 100 + Number(money[3])) * (money[1] ? -1 : 1);
      if (!Number.isSafeInteger(cents) || Math.abs(cents) > 1e11) ambiguous = true;
      const currency = amount[2]?.toUpperCase() || token.match(/[$€£]/)?.[0];
      if (currency) currencies.add(currency);
      rows.push({ type, cents, start, token });
    }
    const subtotal = rows.filter(row => row.type === "subtotal");
    const total = rows.filter(row => row.type === "total");
    const format = cents => (cents / 100).toFixed(2);
    function reconcile(parts, target, title) {
      const expected = parts.reduce((sum, row) => sum + row.cents, 0);
      const matches = expected === target.cents;
      sums.push(title + " " + format(expected) + (matches ? " matches " : " differs from ") +
        target.type + " " + format(target.cents));
      if (!matches) flag(target.start, target.token, "Check " + target.type + " against detected amounts");
    }
    if (!ambiguous && currencies.size <= 1 && subtotal.length === 1 && total.length === 1 &&
        rows.indexOf(subtotal[0]) < rows.indexOf(total[0])) {
      const items = rows.slice(0, rows.indexOf(subtotal[0]));
      if (items.length && items.every(row => row.type === "item")) reconcile(items, subtotal[0], "Items");
      const taxes = rows.slice(rows.indexOf(subtotal[0]) + 1, rows.indexOf(total[0]));
      if (taxes.every(row => row.type === "tax")) reconcile([subtotal[0], ...taxes], total[0],
        taxes.length ? "Subtotal + tax" : "Subtotal");
    }
    return { issues: issues.sort((a, b) => a.start - b.start), sums };
  }
  return { checks, difficult };
})();

if (typeof module !== "undefined") module.exports = OcrReview;
