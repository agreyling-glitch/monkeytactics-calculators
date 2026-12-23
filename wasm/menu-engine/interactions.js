// Rust owns the directory, search ranking and saved state. This adapter manages
// browser-specific interactions with the native modal, pointer and keyboard.
function enhanceMenu() {
  const root = document.querySelector("#mt-header");
  const dialog = root?.querySelector("#mt-mobile-drawer");
  if (!dialog) return;
  const trigger = root.querySelector(".mt-hamburger");
  const close = dialog.querySelector(".mt-drawer-heading button");
  const slot = dialog.querySelector(".mt-slot");
  const box = document.querySelector(".mt-search");
  const input = box.querySelector("input");
  const originalPlaceholder = () => box.closest("#home-search") ? "What would you like to do?" : "Search tools, apps and guides";
  const mobile = matchMedia("(max-width: 819px)");
  const favoritesKey = "monkeytactics.menu-favorites";
  const refresh = () => window.dispatchEvent(new Event("mt-refresh"));
  const pins = () => {
    try { return JSON.parse(localStorage.getItem(favoritesKey))?.tool_ids || []; }
    catch { return []; }
  };
  const message = dialog.querySelector(".mt-message");
  let timer;
  function notify(text, smile = false) {
    clearTimeout(timer);
    message.textContent = text;
    dialog.classList.toggle("mt-happy", smile);
    timer = setTimeout(() => {
      message.textContent = "";
      dialog.classList.remove("mt-happy");
    }, 2300);
  }

  root.insertAdjacentHTML("afterbegin", menuArtwork);
  function graphic(name) {
    const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
    svg.classList.add("mt-graphic");
    svg.setAttribute("aria-hidden", "true");
    const use = document.createElementNS(svg.namespaceURI, "use");
    use.setAttribute("href", "#mt-" + name);
    svg.append(use);
    return svg;
  }
  for (const holder of root.querySelectorAll(".mt-brand-logo,.mt-peek")) {
    const svg = graphic("face");
    const face = root.querySelector("#mt-face");
    svg.setAttribute("viewBox", face.getAttribute("viewBox"));
    svg.setAttribute("fill", "none");
    svg.setAttribute("stroke-linecap", "round");
    svg.replaceChildren(...Array.from(face.children, child => child.cloneNode(true)));
    holder.append(svg);
  }
  const logos = {snip:"snipsecure.png", dupe:"dupeharbor.png", commander:"monkey-commander.svg"};
  function icon(name) {
    if (!Object.hasOwn(logos, name)) return graphic(name);
    const image = new Image(32, 32);
    image.alt = "";
    image.className = "mt-graphic";
    image.src = "/assets/images/" + logos[name];
    return image;
  }
  const lifetimeDays = 30;
  const releases = {
    "crossword-solver": ["Updated", "2026-12-23"],
    "loan-mortgage-calculator": ["Updated", "2026-12-23"],
    "calorie-calculator": ["Updated", "2026-12-23"],
    "password-generator": ["Updated", "2026-12-21"],
    "commander": ["New", "2026-12-09"]
  };
  function badge(link, id) {
    if (!Object.hasOwn(releases, id)) return;
    const [label, date] = releases[id];
    const age = (Date.now() - Date.parse(date)) / 86400000;
    if (age < 0 || age >= lifetimeDays) return;
    const pill = document.createElement("span");
    pill.className = "mt-badge";
    pill.textContent = label;
    link.append(pill);
  }

  // Both surfaces use the same release calendar and expiry.
  for (const item of document.querySelectorAll("#toolsDirectory [data-release]")) {
    badge(item, item.dataset.release);
  }
  window.dispatchEvent(new Event("mt-badges-ready"));
  const directory = new Map();
  const groups = dialog.querySelector(".mt-groups");
  function decorate() {
    for (const item of dialog.querySelectorAll("[data-icon]:not(.mt-decorated)")) {
      item.classList.add("mt-decorated");
      item.prepend(icon(item.dataset.icon));
      if (item.matches("a")) badge(item.querySelector("strong"), item.dataset.icon);
    }
    for (const row of groups.querySelectorAll(".mt-tool-row:not([data-ready])")) {
      row.dataset.ready = "1";
      const summary = row.closest("details").querySelector("summary");
      const link = row.querySelector("a");
      directory.set(row.dataset.tool, {icon:summary.dataset.icon, label:Array.from(summary.childNodes).find(node => node.nodeType === Node.TEXT_NODE)?.textContent || "Tool"});
      if (link.pathname === location.pathname.replace(/\.html$/, "") && summary.dataset.icon !== "batch") {
        row.closest("details").open = true;
        link.setAttribute("aria-current", "page");
      }
      badge(link, row.dataset.tool);
    }
    for (const row of dialog.querySelectorAll(".mt-favorites-list .mt-tool-row:not([draggable])")) {
      row.draggable = true;
      const name = row.querySelector("a").textContent;
      const handle = document.createElement("button");
      handle.className = "mt-grip";
      handle.type = "button";
      handle.title = "Move " + name + " with arrow keys, drag, or tap to move up";
      handle.setAttribute("aria-label", handle.title);
      handle.textContent = "⠿";
      row.prepend(handle);
    }
  }
  new MutationObserver(decorate).observe(dialog, {childList:true, subtree:true});
  decorate();

  function highlight(span, term) {
    const label = span.textContent;
    const start = label.toLowerCase().indexOf(term);
    if (!term || start < 0) {
      if (span.children.length) span.textContent = label;
      return;
    }
    const mark = document.createElement("mark");
    mark.textContent = label.slice(start, start + term.length);
    span.replaceChildren(label.slice(0,start), mark, label.slice(start + term.length));
  }
  function renderOptions() {
    const query = input.value.trim().toLowerCase();
    if (query) message.textContent = "";
    for (const option of box.querySelectorAll('[role="option"]')) {
      if (option.dataset.query === query) continue;
      option.dataset.query = query;
      const id = option.id.slice("mt-search-option-".length);
      const group = directory.get(id);
      const caption = option.querySelector("small");
      if (group && caption.textContent === "Tool") caption.textContent = group.label;
      if (!option.querySelector(".mt-graphic")) {
        option.prepend(icon(group?.icon || (id.startsWith("app-") ? id.slice(4) : "guide")));
      }
      highlight(option.querySelector("span"), query);
    }
    const active = box.querySelector(".active");
    if (active) {
      const list = active.parentElement;
      const offset = active.getBoundingClientRect().top - list.getBoundingClientRect().top;
      if (offset < 0) list.scrollTop += offset;
      else if (offset + active.offsetHeight > list.clientHeight) list.scrollTop += offset + active.offsetHeight - list.clientHeight;
    }
  }
  new MutationObserver(renderOptions).observe(box, {childList:true,subtree:true});
  input.addEventListener("input", () => queueMicrotask(renderOptions));
  box.querySelector("kbd").textContent = /Mac|iPhone|iPad/.test(navigator.platform) ? "⌘ K" : "Ctrl K";

  let savedScroll = 0;
  let anchor;
  let returnFocus;
  let command = false;
  function syncModal() {
    if (trigger.getAttribute("aria-expanded") === "true" && !dialog.open) {
      message.textContent = "";
      refresh();
      returnFocus = document.activeElement;
      anchor = document.createComment("search");
      box.before(anchor);
      slot.append(box);
      input.placeholder = originalPlaceholder();
      dialog.showModal();
      dialog.scrollTop = command ? 0 : savedScroll;
      (command ? input : close).focus({preventScroll:true});
      if (command) input.select();
      command = false;
    } else if (trigger.getAttribute("aria-expanded") === "false" && dialog.open) {
      savedScroll = dialog.scrollTop;
      input.value = "";
      input.dispatchEvent(new Event("input", {bubbles:true}));
      anchor.replaceWith(box);
      input.placeholder = originalPlaceholder();
      message.textContent = "";
      dialog.close();
      (returnFocus?.isConnected && returnFocus !== document.body ? returnFocus : trigger).focus({preventScroll:true});
    }
  }
  new MutationObserver(syncModal).observe(trigger, {attributes:true,attributeFilter:["aria-expanded"]});
  dialog.addEventListener("cancel", event => { event.preventDefault(); close.click(); });
  dialog.addEventListener("click", event => {
    if (event.target === dialog) {
      const b = dialog.getBoundingClientRect();
      if (event.clientX < b.left || event.clientX > b.right || event.clientY < b.top || event.clientY > b.bottom) close.click();
    }
    if (event.target.closest("a")) setTimeout(() => close.click(), 0);
  });
  document.addEventListener("keydown", event => {
    if ((event.ctrlKey || event.metaKey) && !event.altKey && event.key.toLowerCase() === "k" && root.getClientRects().length) {
      event.preventDefault();
      if (dialog.open) { input.focus(); input.select(); }
      else { command = true; trigger.click(); }
    }
    if (!dialog.open || event.key !== "Tab") return;
    const targets = [...dialog.querySelectorAll("button:not([disabled]),input,summary,a[href]:not([tabindex='-1'])")]
      .filter(el => el.getClientRects().length);
    const first = targets[0], last = targets.at(-1);
    if (event.shiftKey && event.target === first || !event.shiftKey && event.target === last) {
      event.preventDefault();
      (event.shiftKey ? last : first).focus();
    }
  });
  let touch;
  dialog.addEventListener("touchstart", event => {
    touch = mobile.matches && event.touches.length === 1 && !event.target.closest("input,.mt-grip") ? event.touches[0] : null;
  }, {passive:true});
  dialog.addEventListener("touchend", event => {
    const end = event.changedTouches[0];
    if (touch && end.clientX - touch.clientX > 85 && Math.abs(end.clientY - touch.clientY) < 50) close.click();
    touch = null;
  }, {passive:true});

  const favoriteRow = target => target.closest(".mt-favorites-list .mt-tool-row");
  function move(id, to) {
    const ids = pins();
    const from = ids.indexOf(id);
    if (from < 0 || to < 0 || to >= ids.length || from === to) return;
    ids.splice(from, 1);
    ids.splice(to, 0, id);
    try {
      localStorage.setItem(favoritesKey, JSON.stringify({version:1, tool_ids:ids}));
    } catch { notify("This browser couldn't save the new order."); return; }
    refresh();
    queueMicrotask(() => dialog.querySelectorAll(".mt-grip")[to]?.focus());
    notify("Moved to position " + (to + 1) + " of " + ids.length);
  }
  dialog.addEventListener("keydown", event => {
    if (!event.target.matches(".mt-grip")) return;
    const id = favoriteRow(event.target).dataset.tool;
    const ids = pins();
    const i = ids.indexOf(id);
    const positions = {ArrowLeft:i-1, ArrowRight:i+1, ArrowUp:i-1, ArrowDown:i+1, Home:0, End:ids.length-1};
    if (Object.hasOwn(positions,event.key)) {
      event.preventDefault();
      move(id, positions[event.key]);
    }
  });
  // Touch dragging starts on the grip so the rest of the card can scroll.
  let touchDrag;
  dialog.addEventListener("pointerdown", event => {
    if (event.pointerType !== "touch" || !event.target.matches(".mt-grip")) return;
    touchDrag = {id:favoriteRow(event.target).dataset.tool, x:event.clientX, y:event.clientY};
    event.target.setPointerCapture(event.pointerId);
  });
  dialog.addEventListener("pointermove", event => {
    if (!touchDrag || Math.hypot(event.clientX-touchDrag.x, event.clientY-touchDrag.y) < 8) return;
    const target = document.elementFromPoint(event.clientX,event.clientY);
    const row = target && favoriteRow(target);
    touchDrag.moving = true;
    dialog.querySelector(".mt-drop")?.classList.remove("mt-drop");
    row?.classList.add("mt-drop");
  });
  dialog.addEventListener("pointercancel", () => {
    touchDrag = null;
    dialog.querySelector(".mt-drop")?.classList.remove("mt-drop");
  });
  dialog.addEventListener("pointerup", () => {
    if (touchDrag?.moving) {
      const row = dialog.querySelector(".mt-drop");
      row?.classList.remove("mt-drop");
      if (row) move(touchDrag.id, pins().indexOf(row.dataset.tool));
    }
    setTimeout(() => { touchDrag = null; }, 0);
  });
  let dragged;
  dialog.addEventListener("dragstart", event => {
    const row = favoriteRow(event.target);
    if (!row) return;
    dragged = row.dataset.tool;
    event.dataTransfer.setData("text/plain", dragged);
    event.dataTransfer.effectAllowed = "move";
  });
  dialog.addEventListener("dragover", event => {
    const row = favoriteRow(event.target);
    if (!dragged || !row) return;
    event.preventDefault();
    row.classList.add("mt-drop");
  });
  dialog.addEventListener("dragleave", event => favoriteRow(event.target)?.classList.remove("mt-drop"));
  dialog.addEventListener("dragend", () => {
    dragged = null;
    dialog.querySelectorAll(".mt-drop").forEach(row => row.classList.remove("mt-drop"));
  });
  dialog.addEventListener("drop", event => {
    const row = favoriteRow(event.target);
    if (!dragged || !row) return;
    event.preventDefault();
    move(dragged, pins().indexOf(row.dataset.tool));
    dragged = null;
  });
  dialog.addEventListener("click", event => {
    if (event.target.closest(".mt-grip")) {
      if (touchDrag?.moving) return;
      const id = favoriteRow(event.target).dataset.tool;
      const ids = pins();
      move(id, (ids.indexOf(id) + ids.length - 1) % ids.length);
    }
    if (event.target.closest(".mt-clear")) {
      setTimeout(() => {
        close.focus({preventScroll:true});
        notify(dialog.querySelector(".mt-recent") ? "History couldn't be cleared." : "History cleared.");
        refresh();
      }, 0);
    }
    const star = event.target.closest(".mt-favorite-toggle");
    if (!star || !dialog.open) return;
    const row = star.closest(".mt-tool-row");
    const id = row.dataset.tool;
    const adding = star.getAttribute("aria-pressed") !== "true";
    const index = [...dialog.querySelectorAll(".mt-favorites-list .mt-favorite-toggle")].indexOf(star);
    if (adding && pins().length >= 12) {
      event.stopPropagation();
      notify("12 favorites saved. Remove one to add another.");
      return;
    }
    setTimeout(() => {
      const saved = pins().includes(id) === adding;
      if (!saved) refresh();
      notify(!saved ? "Enable browser storage to save favorites." :
        adding ? "Added to favorites" : "Removed from favorites", adding && saved);
      if (index >= 0) {
        const buttons = dialog.querySelectorAll(".mt-favorites-list .mt-favorite-toggle");
        (buttons[index] || buttons[index-1] || close).focus({preventScroll:true});
      }
    }, 0);
  }, true);
}
