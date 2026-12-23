const byId = id => document.getElementById(id);
const menu = byId("mt-header");
const search = byId("home-search");
const suggestions = byId("category-suggestions");
const categories = [...document.querySelectorAll(".category")];
const recentKey = "monkeytactics.recent-tools";
const favoritesKey = "monkeytactics.menu-favorites";
const tools = new Map();
const motion = matchMedia("(prefers-reduced-motion: no-preference)");

function read(key) {
  try { return JSON.parse(localStorage.getItem(key)); } catch { return null; }
}

function favorites() {
  const saved = read(favoritesKey);
  return saved?.version === 1 && Array.isArray(saved.tool_ids) ? saved.tool_ids : [];
}

function pinState(button, active) {
  const label = tools.get(button.dataset.pin)?.label;
  button.hidden = !label;
  button.textContent = active ? "★" : "☆";
  button.setAttribute("aria-pressed", String(active));
  button.title = active ? "Remove " + label + " from favorites" : "Add " + label + " to favorites";
  button.setAttribute("aria-label", button.title);
}

function drawList(section, ids, pinned) {
  const items = [];
  for (const id of ids) {
    const tool = tools.get(id);
    if (!tool) continue;
    const item = document.createElement("span");
    const link = document.createElement("a");
    link.href = tool.url;
    link.textContent = tool.label;
    const button = document.createElement("button");
    button.type = "button";
    button.dataset.pin = id;
    pinState(button, pinned.includes(id));
    item.append(link, button);
    items.push(item);
  }
  section.querySelector(".shortcut-items").replaceChildren(...items);
  section.hidden = !items.length;
}

function renderShortcuts() {
  const pinned = favorites();
  const recent = read(recentKey);
  drawList(byId("pins"), pinned, pinned);
  drawList(byId("recent"), Array.isArray(recent) ? recent.slice(0, 6) : [], pinned);
  byId("shortcuts").hidden = byId("pins").hidden && byId("recent").hidden;
  for (const button of document.querySelectorAll(".popular [data-pin]")) {
    pinState(button, pinned.includes(button.dataset.pin));
  }
}

const control = byId("motion");
control.hidden = false;
control.addEventListener("click", () => {
  const paused = control.closest("main").classList.toggle("motion-paused");
  control.textContent = paused ? "\u25b6" : "II";
  control.setAttribute("aria-label", paused ? "Resume animations" : "Pause animations");
});
let timer;
function announce(text) {
  clearTimeout(timer);
  timer = setTimeout(() => { byId("home-status").textContent = ""; }, 3500);
  byId("home-status").textContent = text;
}

document.addEventListener("click", event => {
  const pin = event.target.closest("[data-pin]");
  if (event.target.closest(".mt-favorite-toggle")) {
    // The Rust click listener can run after this document listener.
    setTimeout(() => { if (!byId("shortcuts").contains(document.activeElement)) renderShortcuts(); }, 0);
    return;
  }
  if (!pin) return;
  const id = pin.dataset.pin;
  const tool = tools.get(id);
  const ids = favorites();
  const add = !ids.includes(id);
  if (add && ids.length >= 12) {
    announce("You can save 12 favorites. Remove one before adding another.");
    return;
  }
  const section = pin.closest("section");
  const next = [...section.querySelectorAll("[data-pin]")].indexOf(pin);
  // Let the mounted Rust menu own its reactive state and persistence.
  const row = [...menu.querySelectorAll(".mt-tool-row a")].find(link => link.getAttribute("href") === tool.url);
  const toggle = row?.parentElement.querySelector(".mt-favorite-toggle");
  if (toggle) {
    if ((toggle.getAttribute("aria-pressed") === "true") !== add) toggle.click();
  } else {
    // The directory also works on hosts where the WASM header is unavailable.
    try {
      localStorage.setItem(favoritesKey, JSON.stringify({ version: 1, tool_ids: add ? [...ids, id] : ids.filter(value => value !== id) }));
    } catch { announce("Enable browser storage to save favorites."); return; }
  }
  renderShortcuts();
  if (!pin.isConnected) {
    const buttons = section.querySelectorAll("[data-pin]");
    (buttons[next] || buttons[buttons.length - 1] || document.querySelector(".mt-search input")).focus({ preventScroll: true });
  }
  announce(favorites().includes(id) === add
    ? tool.label + (add ? " added to favorites." : " removed from favorites.")
    : "Your browser couldn't save that change.");
});

byId("clear-history").addEventListener("click", () => {
  try { localStorage.removeItem(recentKey); } catch { announce("Could not clear history."); return; }
  renderShortcuts();
  announce("Recent tools cleared.");
  search.querySelector("input").focus({ preventScroll: true });
});
window.addEventListener("pageshow", renderShortcuts);
window.addEventListener("mt-refresh", renderShortcuts);
window.addEventListener("storage", event => {
  if (!event.key || [recentKey, favoritesKey].includes(event.key)) renderShortcuts();
});

function suggest(input) {
  const query = input.value.trim().toLowerCase();
  const matches = query ? categories.filter(link => link.querySelector("strong").textContent.toLowerCase().includes(query)) : [];
  suggestions.replaceChildren(...matches.map(link => {
    const option = document.createElement("a");
    option.href = link.href;
    option.textContent = "Browse " + link.querySelector("strong").textContent + " →";
    return option;
  }));
  suggestions.hidden = !matches.length;
}
search.addEventListener("input", event => suggest(event.target));
search.addEventListener("keydown", event => {
  if (event.key === "Escape") suggestions.hidden = true;
  if (event.key !== "Enter" || event.target.tagName !== "INPUT" || !event.target.value.trim()) return;
  const first = search.querySelector(".mt-search-results a");
  if (search.querySelector(".mt-search-results .active")) return;
  const link = first || suggestions.querySelector("a");
  if (link) {
    event.preventDefault();
    link.click();
  }
});
function dismissSearch(event) {
  if (search.contains(event.target)) return;
  const input = search.querySelector("input");
  if (!input?.value) { suggestions.hidden = true; return; }
  input.value = "";
  input.dispatchEvent(new Event("input", { bubbles: true }));
}
document.addEventListener("pointerdown", dismissSearch);
document.addEventListener("focusin", dismissSearch);

// Move the live combobox with its Rust keyboard handlers, rather than run two searches.
function mountSearch() {
  const box = menu.querySelector(".mt-search");
  if (!box) return;
  const fallback = search.querySelector("form");
  const input = box.querySelector("input");
  const value = fallback.elements.q.value;
  const focused = fallback.contains(document.activeElement);
  input.placeholder = "What would you like to do?";
  input.autocomplete = "off";
  fallback.replaceWith(box);
  menu.classList.add("home-menu");
  if (focused) input.focus();
  if (value) {
    input.value = value;
    input.dispatchEvent(new Event("input", { bubbles: true }));
  }
  observer.disconnect();
}
const observer = new MutationObserver(mountSearch);
observer.observe(menu, {childList: true, subtree: true});
mountSearch();

function countUp() {
  if (!motion.matches || !("IntersectionObserver" in window)) return;
  const stats = document.querySelector(".home-stats");
  const numbers = [...stats.querySelectorAll("dd[id]")].map(el => [el, Number(el.textContent)]);
  const watcher = new IntersectionObserver(entries => {
    if (!entries[0].isIntersecting) return;
    watcher.disconnect();
    const start = performance.now();
    function draw(now) {
      const progress = motion.matches && !stats.closest(".motion-paused")
        ? Math.max(0, Math.min(1, (now - start) / 750)) : 1;
      for (const [el, total] of numbers) el.textContent = Math.round(total * (1 - (1 - progress) ** 3));
      if (progress < 1) requestAnimationFrame(draw);
    }
    requestAnimationFrame(draw);
  });
  watcher.observe(stats);
}

async function loadDirectory() {
  const response = await fetch("/assets/wasm/menu/tools-manifest.json?v=20260915-anagram-architect");
  if (!response.ok) return;
  const groups = new Map();
  function index(items) {
    for (const item of items) {
      if (item.children?.length) {
        groups.set(item.id, item.children.length);
        index(item.children);
      } else if (item.url.startsWith("/tools/")) tools.set(item.id, item);
    }
  }
  index(await response.json());
  const fallback = search.querySelector("form");
  if (fallback) {
    const list = document.createElement("datalist");
    list.id = "directory-options";
    for (const tool of tools.values()) list.append(new Option(tool.label, tool.label));
    fallback.append(list);
    fallback.elements.q.setAttribute("list", list.id);
    fallback.addEventListener("submit", event => {
      const selected = [...tools.values()].find(tool => tool.label === fallback.elements.q.value);
      if (selected) {
        event.preventDefault();
        location.assign(selected.url);
      }
    });
  }
  byId("tool-total").textContent = new Set([...tools.values()].map(tool => tool.url.split("#")[0])).size;
  byId("app-total").textContent = document.querySelectorAll(".home-app").length;
  byId("build-total").textContent = groups.get("construction-calculators") || 7;
  renderShortcuts();
  countUp();
}
loadDirectory().catch(() => announce("Your saved tools will appear when the directory is available."));
