(() => {
  const button = document.getElementById("installApp");
  const help = document.getElementById("installHelp");
  if (!("serviceWorker" in navigator)) return;
  navigator.serviceWorker.register("/password-generator-sw.js", { scope: "/tools/password-generator" })
    .catch(() => {
      help.hidden = false;
      help.textContent = "Offline setup failed. Reload while online to retry.";
    });
  if (matchMedia("(display-mode: standalone)").matches || navigator.standalone) return;
  let pending;
  button.hidden = false;
  window.addEventListener("beforeinstallprompt", event => {
    event.preventDefault();
    pending = event;
    help.hidden = true;
  });
  window.addEventListener("appinstalled", () => {
    button.hidden = help.hidden = true;
  });
  button.addEventListener("click", async () => {
    if (pending) {
      const prompt = pending;
      pending = null;
      await prompt.prompt();
      return;
    }
    help.hidden = !help.hidden;
    help.textContent = "In your browser menu, choose Install app or Add to Home Screen if available. On iPhone or iPad, use Share → Add to Home Screen. Breach checks need a connection.";
  });
})();
