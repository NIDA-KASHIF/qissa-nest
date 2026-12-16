// The install button, and the worker that makes the app open offline.
{
  let offer = null;
  const installed = matchMedia("(display-mode: standalone)").matches || navigator.standalone === true;
  if ("serviceWorker" in navigator) navigator.serviceWorker.register("sw.js").catch(() => {});
  addEventListener("beforeinstallprompt", e => { e.preventDefault(); offer = e; });
  addEventListener("appinstalled", () => { const b = document.getElementById("install"); if (b) b.remove(); });
  const box = document.getElementById("install"), help = document.getElementById("installHelp");
  if (installed) box?.remove();
  else if (box) {
    document.getElementById("installGo").onclick = () => { if (!offer) return help.showModal(); const o = offer; offer = null; o.prompt(); };
    document.getElementById("installOk").onclick = () => help.close();
    help.onclick = e => { if (e.target === help) help.close(); };
  }
}
