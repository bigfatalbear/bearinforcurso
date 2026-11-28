import { escapeHtml, formatShortcutText } from "./ui/dom.js";

export function renderLessonCard(card, index, total) {
  const heading = `<div class="lesson-topline"><span class="badge">Etapa ${index + 1} de ${total}</span><span class="muted">${escapeHtml(card.type)}</span></div><h2 class="lesson-card-title">${escapeHtml(card.title)}</h2>`;
  const visualPath = card.visual === "keyboard" ? "./assets/images/keyboard-demo.svg" : "./assets/icons/bearinforcurso-logo.svg";
  const visual = card.visual ? `<div class="lesson-visual" role="group" aria-label="Ilustração da etapa"><img src="${visualPath}" alt="" width="720" height="300">${renderHotspots(card.hotspots)}</div>` : "";
  const text = card.text ? `<p>${formatShortcutText(card.text)}</p>` : "";
  switch (card.type) {
    case "opening":
      return `${heading}${visual}${text}<p class="muted">Duração estimada: uma pequena prática no seu ritmo.</p>`;
    case "objective":
      return `${heading}${visual}${text}<ul>${(card.checklist ?? []).map((item) => `<li>${escapeHtml(item)}</li>`).join("")}</ul>`;
    case "demo":
    case "hotspot":
      return `${heading}${text}${visual}<div id="hotspot-feedback" class="lesson-callout" role="status" aria-live="polite">Selecione um ponto para ver sua explicação.</div>`;
    case "shortcut":
      return `${heading}${text}<div class="lesson-callout">${formatShortcutText(card.note)}</div>`;
    case "mentor":
      return `${heading}${text}<div class="mentor-tip"><strong>Na prática:</strong> ${escapeHtml(card.caution ?? "Experimente com calma e repita quando quiser.")}</div>`;
    case "challenge":
      return `${heading}${text}<div class="challenge-panel"><label><input type="checkbox" data-action="challenge-complete"> ${escapeHtml(card.check ?? "Marcar prática como concluída")}</label></div>`;
    case "enthusiast":
      return `${heading}<details class="enthusiast-panel"><summary>Mostrar explicação técnica</summary><p>${escapeHtml(card.text)}</p><p><strong>PowerShell/CMD:</strong> ${escapeHtml(card.command ?? "Use ferramentas do sistema somente quando souber o efeito do comando.")}</p><p><strong>Segurança:</strong> ${escapeHtml(card.safety ?? "Confira o contexto antes de executar qualquer ação.")}</p></details>`;
    case "review":
      return `${heading}<p>Relembre os pontos principais. Abra cada questão para conferir uma resposta.</p><div class="review-panel">${(card.questions ?? []).map((item, questionIndex) => `<details><summary>${escapeHtml(item.question)}</summary><p>${escapeHtml(item.answer)}</p></details>`).join("")}</div>`;
    case "conclusion":
      return `${heading}${visual}${text}<div class="mentor-tip">${escapeHtml(card.next ?? "Sua próxima etapa já está pronta.")}</div>`;
    default:
      return `${heading}${text}`;
  }
}

function renderHotspots(hotspots = []) {
  return hotspots.map((hotspot, index) => `
    <button class="hotspot" type="button" aria-label="${escapeHtml(hotspot.title ?? `Ponto ${index + 1}`)}"
      title="${escapeHtml(hotspot.title ?? "")}"
      style="left:${Math.max(0, Math.min(100, Number(hotspot.x) || 0))}%;top:${Math.max(0, Math.min(100, Number(hotspot.y) || 0))}%"
      data-action="hotspot" data-hotspot-title="${escapeHtml(hotspot.title ?? "")}" data-hotspot-text="${escapeHtml(hotspot.text)}">${index + 1}</button>`).join("");
}

export function getCardCount(lesson) {
  return lesson.cards.length;
}
