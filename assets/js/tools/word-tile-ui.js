"use strict";

// The solvers own the feedback states. This layer only renders them.
const WordTileUI = (() => {
  const count = document.getElementById("letter-count");
  const reduced = matchMedia("(prefers-reduced-motion: reduce)");
  const starters = document.getElementById("shared-starters");
  const words = {
    4: ["SALT", "RAIN", "CODE"],
    5: ["SLATE", "CRANE", "AUDIO"],
    6: ["PLANET", "STREAM", "CASTLE"]
  };

  function updateCount(word, length = 5) {
    count.textContent = word.length + " / " + length + " letters";
    count.classList.toggle("complete", word.length === length);
  }

  function renderTile(tile, character, state, label) {
    const letter = (character || "–").toUpperCase();
    const changed = tile.textContent !== letter || tile.className !== state;
    tile.textContent = letter;
    tile.className = state;
    tile.toggleAttribute("data-filled", Boolean(character));
    tile.setAttribute("aria-label", label);
    if (changed && character && tile.animate && !reduced.matches) {
      tile.animate([{ transform: "scale(.9) rotateX(20deg)" }, { transform: "none" }], { duration: 170 });
    }
  }

  function updateRow(tiles, word, feedback, labels) {
    updateCount(word);
    tiles.forEach((tile, i) => {
      const name = word[i] || "Letter " + (i + 1);
      renderTile(tile, word[i], feedback[i], name + ": " + labels[feedback[i]]);
    });
  }

  function updateStarters(length, show, selectWord) {
    if (!starters) return;
    starters.hidden = !show;
    if (starters.dataset.length === String(length)) return;
    starters.dataset.length = length;
    starters.querySelectorAll("button").forEach((button, i) => {
      button.textContent = words[length][i];
      button.onclick = () => selectWord(button.textContent);
    });
  }

  return { updateCount, renderTile, updateRow, updateStarters };
})();
