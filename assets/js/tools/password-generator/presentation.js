const reducedMotion = matchMedia("(prefers-reduced-motion: reduce)");

export function colorCredential(element, text, reveal = false) {
  const fragment = document.createDocumentFragment();
  const password = element.id === "resPassword";
  const animate = reveal && !reducedMotion.matches && text.length <= (password ? 64 : 256);
  for (const [index, character] of Array.from(text).entries()) {
    const glyph = document.createElement("span");
    glyph.className = /[A-Z]/.test(character) ? "upper" : /[a-z]/.test(character) ? "lower"
      : /[0-9]/.test(character) ? "number" : "symbol";
    glyph.textContent = character;
    // Only the decorative layer scrambles. Selection and clipboard data stay intact.
    // Keep word separators and email punctuation steady during the reveal.
    if (animate && (password || glyph.className !== "symbol")) {
      const mask = document.createElement("i");
      mask.setAttribute("aria-hidden", "true");
      mask.style.setProperty("--delay", (index * 280 / text.length) + "ms");
      mask.style.setProperty("--phase", -(index * 29 % 175) + "ms");
      glyph.append(mask);
    }
    fragment.append(glyph);
  }
  element.replaceChildren(fragment);
}

export function showStrength(label, bits, strength) {
  const card = label.closest(".strength-card");
  const dial = card.querySelector(".dial");
  const segments = card.querySelectorAll(".shield-band");
  const level = [10, 25, 50, 75, 100].indexOf(strength.percent) + 1;
  card.style.setProperty("--tone", strength.color);
  label.textContent = strength.label;
  dial.querySelector("b").textContent = String(Math.floor(bits));
  dial.classList.toggle("wide", bits >= 10000);
  dial.querySelector(".meter").style.strokeDashoffset = String(100 - strength.percent);
  segments.forEach((band, index) => band.classList.toggle("lit", index < level));
  card.classList.toggle("full", strength.percent === 100);
}

export function syncRanges() {
  document.querySelectorAll(".slider-wrap input").forEach(input => {
    const fraction = (input.valueAsNumber - Number(input.min)) / Math.max(1, input.max - input.min);
    const wrap = input.parentElement;
    wrap.style.setProperty("--fill", (100 * fraction) + "%");
    wrap.style.setProperty("--offset", (9 - fraction * 18) + "px");
    wrap.lastElementChild.textContent = input.value;
  });
}

export function setupPresentation() {
  for (const card of document.querySelectorAll(".strength-card")) {
    const template = document.getElementById("meterTemplate");
    card.prepend(template.content.cloneNode(true));
  }
  for (const input of document.querySelectorAll('input[type="range"]')) {
    const wrap = document.createElement("div");
    wrap.className = "slider-wrap";
    const bubble = document.createElement("span");
    bubble.setAttribute("aria-hidden", "true");
    input.before(wrap);
    wrap.append(input, bubble);
  }
  syncRanges();
  document.addEventListener("input", syncRanges);
  document.getElementById("monochrome").addEventListener("change", event => {
    document.getElementById("panel-password").classList.toggle("monochrome", event.target.checked);
  });
}
