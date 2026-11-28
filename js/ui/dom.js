export function escapeHtml(value) {
  return String(value ?? "").replace(/[&<>"']/g, (character) => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;",
  })[character]);
}

export function formatShortcutText(value) {
  const parts = String(value ?? "").split(/<kbd>(.*?)<\/kbd>/gi);
  return parts.map((part, index) => index % 2 ? `<kbd>${escapeHtml(part)}</kbd>` : escapeHtml(part)).join("");
}

export function toast(message) {
  const region = document.querySelector("#toast-region");
  if (!region) return;
  const item = document.createElement("div");
  item.className = "toast";
  item.textContent = message;
  region.append(item);
  window.setTimeout(() => item.remove(), 3800);
}

export function setPageTitle(title) {
  document.title = `${title} · BearInforCurso`;
  const description = document.querySelector('meta[name="description"]');
  if (description) description.content = title ? `${title} — BearInforCurso, informática na prática.` : "Aprenda informática na prática, uma etapa de cada vez.";
}

export function renderProgress(percent, label = "Progresso") {
  const value = Math.max(0, Math.min(100, Number(percent) || 0));
  return `<div class="progress-track" role="progressbar" aria-label="${escapeHtml(label)}" aria-valuemin="0" aria-valuemax="100" aria-valuenow="${value}"><span style="width:${value}%"></span></div>`;
}
