(() => {
  const id = document.currentScript.dataset.recentTool;
  const key = "monkeytactics.recent-tools";
  // Use the page's fixed ID. Never persist the address, parameters or form values.
  window.addEventListener("pageshow", () => {
    try {
      let previous;
      try { previous = JSON.parse(localStorage.getItem(key)); } catch { previous = []; }
      const ids = Array.isArray(previous) ? previous.filter(value => typeof value === "string" && /^[a-z0-9-]+$/.test(value)) : [];
      localStorage.setItem(key, JSON.stringify([...new Set([id, ...ids])].slice(0, 6)));
    } catch { /* Storage can be disabled. */ }
  });
})();
