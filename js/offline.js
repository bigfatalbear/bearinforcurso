export async function registerOfflineSupport(onUpdateAvailable = () => {}) {
  if (!("serviceWorker" in navigator) || !location.protocol.startsWith("http")) return null;
  try {
    const registration = await navigator.serviceWorker.register("./sw.js", { scope: "./" });
    registration.addEventListener("updatefound", () => {
      const worker = registration.installing;
      worker?.addEventListener("statechange", () => {
        if (worker.state === "installed" && navigator.serviceWorker.controller) onUpdateAvailable(registration);
      });
    });
    return registration;
  } catch (error) {
    console.warn("Não foi possível ativar o modo offline.", error);
    return null;
  }
}

export function updateConnectionBanner() {
  const banner = document.querySelector("#offline-banner");
  if (banner) banner.hidden = navigator.onLine;
}

export function applyServiceWorkerUpdate(registration) {
  registration?.waiting?.postMessage({ type: "SKIP_WAITING" });
}
