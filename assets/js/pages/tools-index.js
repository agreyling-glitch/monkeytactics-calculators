(() => {
  "use strict";
  const $ = selector => document.querySelector(selector);
  const all = selector => [...document.querySelectorAll(selector)];
  const main = $("main");
  const search = $("#toolSearch");
  const dock = $(".dir-sticky");
  const jump = $(".directory-jump");
  const groups = all("[data-tool-group]");
  const cards = all(".dir-card");
  const byId = new Map(cards.map(card => [card.dataset.id, card]));
  const fields = new Map(cards.map(card => {
    const link = card.querySelector("a");
    const group = card.closest("section").querySelector("h2 button").textContent;
    return [card, [link.dataset.search, link.textContent, group,card.dataset.tags].join(" ").toLowerCase()];
  }));
  const favoriteKey = "monkeytactics.menu-favorites";
  const historyKey = "monkeytactics.recent-tools";
  const viewKey = "monkeytactics.directory-view";
  const mobile = matchMedia("(max-width: 780px)");
  const reduced = matchMedia("(prefers-reduced-motion: reduce)");
  const motion = () => !reduced.matches && !main.classList.contains("motion-paused");
  const aliases = {calculators:"finance",generators:"productivity","text-data":"productivity"};
  const legacy = {
    calculators: card => card.closest("#finance,#health,#construction") || ["date-difference-calculator","time-zone-converter"].includes(card.dataset.id),
    generators: card => ["qr-code-generator","password-generator"].includes(card.dataset.id),
    "text-data": card => ["unit-converter","tip-calculator","qr-code-decoder","word-character-counter","ocr-utility"].includes(card.dataset.id)
  };
  const params = new URLSearchParams(location.search);
  let filter = params.get("category") === "qr" ? "qr" : "all";
  let pins = [], recent = [], results = [], active = -1;
  let collapsed = new Set();
  let celebrateTimer;
  let dockHeight = 0;
  search.value = params.get("q") || "";
  if (/Mac|iPhone|iPad/.test(navigator.platform)) $(".search-field kbd").textContent = "⌘ K";

  function read(key) {
    try { return JSON.parse(localStorage.getItem(key)); } catch { return null; }
  }

  function say(text) {
    $("#dir-status").textContent = text;
  }

  function layout(view) {
    main.dataset.layout = view === "list" ? "list" : "grid";
    for (const b of all("[data-view]")) b.setAttribute("aria-pressed", String(b.dataset.view === main.dataset.layout));
  }
  layout(read(viewKey));
  for (const b of all("[data-view]")) b.onclick = () => {
    layout(b.dataset.view);
    try { localStorage.setItem(viewKey, JSON.stringify(b.dataset.view)); } catch { /* optional */ }
  };

  function shortcuts(section, ids) {
    const links = ids.map(id => byId.get(id)).filter(Boolean).map(card => {
      const link = document.createElement("a");
      link.href = card.querySelector("a").href;
      link.textContent = card.querySelector("strong").textContent;
      return link;
    });
    section.querySelector("div").replaceChildren(...links);
    section.hidden = !links.length;
  }

  function sync() {
    const state = read(favoriteKey);
    pins = state?.version === 1 && Array.isArray(state.tool_ids) ? state.tool_ids : [];
    const saved = read(historyKey);
    recent = Array.isArray(saved) ? saved.slice(0,6) : [];
    shortcuts($("#pinned-tools"), pins);
    shortcuts($("#recent-tools"), recent);
    for (const star of all(".dir-card .pin")) {
      const card = star.closest("article");
      const on = pins.includes(card.dataset.id);
      star.hidden = false;
      star.textContent = on ? "★" : "☆";
      star.title = (on ? "Unfavorite " : "Favorite ") + card.querySelector("strong").textContent;
      star.setAttribute("aria-label", star.title);
      star.setAttribute("aria-pressed", String(on));
    }
    apply();
  }
  for (const name of ["storage","mt-refresh","pageshow"]) window.addEventListener(name, sync);
  document.addEventListener("click", event => {
    if (event.target.closest(".mt-favorite-toggle")) setTimeout(sync,0);
  });
  $("#clear-recent").onclick = () => {
    try { localStorage.removeItem(historyKey); } catch { return say("History couldn't be cleared."); }
    window.dispatchEvent(new Event("mt-refresh"));
    say("History cleared.");
  };

  function favorite(card) {
    const id = card.dataset.id;
    const adding = !pins.includes(id);
    if (adding && pins.length >= 12) {
      return feedback("You have 12 favorites. Remove one to save another.");
    }
    const next = adding ? [...pins,id] : pins.filter(value => value !== id);
    try { localStorage.setItem(favoriteKey, JSON.stringify({version:1,tool_ids:next})); }
    catch { return feedback("Enable browser storage to save favorites."); }
    const top = card.getBoundingClientRect().top;
    window.dispatchEvent(new Event("mt-refresh"));
    if (card.hidden) search.focus({preventScroll:true});
    else if (top > dockHeight) window.scrollBy({top:card.getBoundingClientRect().top - top,behavior:"instant"});
    feedback(adding ? "Added to favorites" : "Removed from favorites");
  }

  let notice;
  function feedback(text) {
    say(text);
    $("#dir-status").className = "dir-notice";
    clearTimeout(notice);
    notice = setTimeout(() => { $("#dir-status").className = "visually-hidden"; },2100);
  }

  function accepts(card) {
    const id = card.dataset.id;
    if (Object.hasOwn(legacy,filter)) return legacy[filter](card);
    switch (filter) {
      case "all": return true;
      case "qr": return card.closest("section").id === "qr";
      case "favorites": return pins.includes(id);
      case "recent": return recent.includes(id);
      case "updates": return !!card.querySelector(".mt-badge");
      default: return card.dataset.tags.split(" ").includes(filter);
    }
  }
  function highlight(el, query) {
    const str = el.textContent;
    const i = query ? str.toLowerCase().indexOf(query) : -1;
    if (i < 0) {
      if (el.children.length) el.textContent = str;
      return;
    }
    const mark = document.createElement("mark");
    mark.textContent = str.slice(i,i+query.length);
    el.replaceChildren(str.slice(0,i),mark,str.slice(i+query.length));
  }
  function expand(group, open) {
    const grid = group.querySelector(".directory-grid");
    grid.classList.toggle("opening", grid.hidden && open);
    grid.hidden = !open;
    group.querySelector("h2 button").setAttribute("aria-expanded", String(open));
  }
  function apply() {
    const query = search.value.trim().toLowerCase();
    const filtered = Boolean(query) || filter !== "all";
    // Rust returns all matching IDs, including batch shortcuts. The HTML
    // text index also covers applications and works without WebAssembly.
    search.dataset.query = query;
    delete search.dataset.matches;
    if (query) window.dispatchEvent(new Event("mt-directory-search"));
    const ranked = (search.dataset.matches || "").split(" ");
    active = -1;
    results = [];
    for (const card of cards) {
      const match = !query || ranked.includes(card.dataset.id) || fields.get(card).includes(query);
      card.hidden = !match || !accepts(card);
      card.classList.remove("active");
      if (!card.hidden) {
        results.push(card);
        for (const el of card.querySelectorAll("strong,small")) highlight(el,query);
      }
    }
    if (query) {
      const score = card => {
        const title = card.querySelector("strong").textContent.toLowerCase();
        if (title.startsWith(query)) return -2;
        if (title.includes(query)) return -1;
        const rank = ranked.indexOf(card.dataset.id);
        return rank < 0 ? Infinity : rank;
      };
      results.sort((a,b) => score(a)-score(b));
    }
    for (const group of groups) {
      const n = group.querySelectorAll(".dir-card:not([hidden])").length;
      group.hidden = !n;
      group.querySelector("h2 span").textContent = n;
      expand(group, filtered || !collapsed.has(group.id));
      jump.querySelector('[href="#' + group.id + '"]').classList.toggle("muted", !n);
    }
    for (const button of all("[data-filter]")) button.setAttribute("aria-pressed", String(filter === button.dataset.filter));
    $("#my-tools").hidden = filtered || ($("#pinned-tools").hidden && $("#recent-tools").hidden);
    $("#visibleCount").textContent = results.length;
    $("#resetDirectory").hidden = !filtered;
    $("#noResults").hidden = !!results.length;
    $("#noResults p").textContent = filter === "favorites" && !pins.length ? "Use the star on a tool to save it here." :
      filter === "recent" && !recent.length ? "Tools you open will appear here on this device." : "Try another name, category or task.";
    track();
  }
  function reset() {
    filter = "all";
    search.value = "";
    if (params.has("category") || params.has("q") || Object.hasOwn(legacy,location.hash.slice(1))) history.replaceState(null,"",location.pathname);
    apply();
  }
  for (const b of all("#resetDirectory,#noResults button")) b.onclick = reset;
  for (const b of all("[data-filter]")) b.onclick = () => {
    if (b.dataset.filter === "all") return reset();
    filter = b.dataset.filter;
    apply();
  };
  for (const group of groups) {
    group.querySelector("h2 button").onclick = () => {
      const open = group.querySelector(".directory-grid").hidden;
      expand(group, open);
      if (open) collapsed.delete(group.id);
      else collapsed.add(group.id);
    };
  }
  for (const card of cards) {
    const pin = card.querySelector(".pin");
    if (pin) pin.onclick = () => favorite(card);
    const more = card.querySelector(".more");
    more.hidden = false;
    more.onclick = () => more.setAttribute("aria-expanded",String(card.classList.toggle("expanded")));
  }

  search.oninput = () => {
    if (filter === "qr" || Object.hasOwn(legacy,filter)) filter = "all";
    apply();
    if (dockHeight > 10 && dock.getBoundingClientRect().top <= 0) $(".dir-controls").scrollIntoView({behavior:"instant"});
    clearTimeout(celebrateTimer);
    $(".librarian").classList.remove("celebrate");
    if (results.length && search.value.trim()) celebrateTimer = setTimeout(() => $(".librarian").classList.add("celebrate"),200);
  };
  search.onpointermove = event => {
    const bounds = search.getBoundingClientRect();
    main.style.setProperty("--look", ((event.clientX-bounds.left)/bounds.width * 10 - 5) + "px");
  };
  document.addEventListener("keydown", e => {
    if ($(".mt-mobile-drawer[open]") || e.isComposing) return;
    const typing = e.target.matches("input,textarea,select,[contenteditable]");
    if (((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") || (e.key === "/" && !typing)) {
      e.preventDefault();
      e.stopImmediatePropagation();
      search.focus();
      search.select();
      return;
    }
    if (e.target !== search) return;
    if (e.key === "Escape") { reset(); search.blur(); return; }
    if (!results.length) return;
    if (e.key === "Enter") {
      e.preventDefault();
      results[Math.max(0,active)].querySelector("a").click();
    } else if (["ArrowDown","ArrowUp"].includes(e.key)) {
      e.preventDefault();
      results[active]?.classList.remove("active");
      const delta = e.key === "ArrowDown" ? 1 : -1;
      active = active === -1 ? (delta === 1 ? 0 : results.length-1) : (active+delta+results.length)%results.length;
      const card = results[active];
      expand(card.closest("section"),true);
      card.classList.add("active");
      card.scrollIntoView({block:"nearest",behavior:"instant"});
      say(card.querySelector("strong").textContent + ", " + (active+1) + " of " + results.length);
    }
  },true);

  function compact() {
    collapsed = new Set(mobile.matches ? groups.slice(1).map(g => g.id) : []);
    apply();
  }
  function jumpTo(id, animate = false) {
    const group = groups.find(g => g.id === (aliases[id] || id));
    if (!group) return;
    if (Object.hasOwn(legacy,id)) {
      filter = id;
      search.value = "";
      apply();
    } else if (group.hidden || Object.hasOwn(legacy,filter)) reset();
    collapsed.delete(group.id);
    expand(group,true);
    group.scrollIntoView({block:"start",behavior:animate && motion() ? "smooth" : "instant"});
  }
  jump.addEventListener("click", event => {
    const link = event.target.closest("a");
    if (!link) return;
    event.preventDefault();
    if (location.hash !== link.hash) history.pushState(null,"",location.pathname + link.hash);
    jumpTo(link.hash.slice(1), true);
  });
  window.addEventListener("hashchange", () => {
    if (location.hash) jumpTo(location.hash.slice(1));
    else if (Object.hasOwn(legacy,filter)) reset();
  });
  function track() {
    $("#dir-top").hidden = scrollY < 550 || $("#site-footer").getBoundingClientRect().top < innerHeight;
    const visible = groups.filter(g => !g.hidden);
    const nearEnd = scrollY + innerHeight >= document.documentElement.scrollHeight - 8;
    const current = nearEnd ? visible.at(-1) :
      visible.findLast(g => g.getBoundingClientRect().top <= dockHeight+30) || visible[0];
    const prev = jump.querySelector("[aria-current]");
    if (prev && prev.hash.slice(1) === current?.id) return;
    prev?.removeAttribute("aria-current");
    if (!current) return;
    const link = jump.querySelector('[href="#'+current.id+'"]');
    link.setAttribute("aria-current","location");
    const delta = link.getBoundingClientRect().left - jump.getBoundingClientRect().left;
    if (delta < 0 || delta+link.offsetWidth > jump.clientWidth) {
      jump.scrollLeft += delta - (jump.clientWidth-link.offsetWidth)/2;
    }
  }
  function measure() {
    dockHeight = getComputedStyle(dock).position === "sticky" ? dock.offsetHeight+10 : 10;
    main.style.setProperty("--dock", dockHeight+"px");
    track();
  }
  mobile.addEventListener("change",compact);
  window.addEventListener("scroll",track,{passive:true});
  new ResizeObserver(measure).observe(dock);
  window.addEventListener("mt-badges-ready",apply);
  window.addEventListener("mt-directory-ready",apply);
  const dice = $("#surprise");
  dice.onclick = () => {
    const pool = cards.filter(c => !c.closest("#applications,#batch-automation"));
    const link = pool[Math.floor(Math.random()*pool.length)].querySelector("a");
    if (dice.classList.contains("rolling")) return;
    dice.classList.add("rolling");
    main.classList.add("rolling-dice");
    setTimeout(() => { dice.classList.remove("rolling"); main.classList.remove("rolling-dice"); link.click(); },motion()?420:0);
  };
  const pause = $("#pauseDirectory");
  pause.onclick = () => {
    const paused = main.classList.toggle("motion-paused");
    pause.setAttribute("aria-label",paused ? "Resume animations" : "Pause animations");
    pause.textContent = paused ? "▶" : "II";
  };
  pause.hidden = dice.hidden = $(".dir-controls").hidden = false;
  main.classList.add("js-directory");
  if (innerWidth < 370) search.placeholder = "Search tools and apps";
  compact();
  sync();
  measure();
  if (location.hash) requestAnimationFrame(() => jumpTo(location.hash.slice(1)));
  if (motion()) {
    const stats = all(".dir-stats b").map(el => [el,Number(el.textContent)]);
    const start = performance.now();
    function frame(now) {
      const t = motion() ? Math.min(1,Math.max(0,(now-start)/650)) : 1;
      for (const [el,n] of stats) el.textContent = Math.round(n*(1-(1-t)**3));
      if (t < 1) requestAnimationFrame(frame);
    }
    requestAnimationFrame(frame);
  }
})();
