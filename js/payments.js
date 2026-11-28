import { toast } from "./ui/dom.js";

export const PIX_PAYLOAD = "00020126330014br.gov.bcb.pix0111015619225015204000053039865802BR5921FABIO SILVA DOS ANJOS6009Sao Paulo62290525REC6AF09CB01264A2203363336304C140";
const PIX_QR_PATH = "./assets/images/pix-qr.svg";
let returnFocus;

function closeSupportModal() {
  const root = document.querySelector("#modal-root");
  root.replaceChildren();
  document.removeEventListener("keydown", handleModalKeydown);
  returnFocus?.focus();
}

function handleModalKeydown(event) {
  if (event.key === "Escape") {
    closeSupportModal();
    return;
  }
  if (event.key !== "Tab") return;
  const modal = document.querySelector(".modal");
  const focusable = [...modal.querySelectorAll("button, a[href], textarea, input, select, [tabindex]:not([tabindex='-1'])")];
  if (!focusable.length) return;
  const first = focusable[0];
  const last = focusable.at(-1);
  if (event.shiftKey && document.activeElement === first) {
    event.preventDefault();
    last.focus();
  } else if (!event.shiftKey && document.activeElement === last) {
    event.preventDefault();
    first.focus();
  }
}

export function openSupportModal() {
  const root = document.querySelector("#modal-root");
  if (!root) return;
  returnFocus = document.activeElement;
  root.innerHTML = `
    <div class="modal-backdrop" data-modal-backdrop>
      <section class="modal" role="dialog" aria-modal="true" aria-labelledby="support-title" aria-describedby="support-description" tabindex="-1">
        <div class="modal-header">
          <div>
            <p class="eyebrow">APOIO AO PROJETO</p>
            <h2 id="support-title">Ajude o desenvolvedor</h2>
          </div>
          <button class="icon-button modal-close" type="button" aria-label="Fechar janela" data-action="close-modal">×</button>
        </div>
        <p id="support-description">Se este curso está ajudando você, sua contribuição apoia a criação de novas aulas. O pagamento é voluntário.</p>
        <img class="pix-qr" src="${PIX_QR_PATH}" width="280" height="280" alt="QR Code PIX para apoiar o BearInforCurso">
        <label class="form-field" for="pix-code"><span>Código PIX copia e cola</span>
          <textarea id="pix-code" class="pix-code" rows="3" readonly>${PIX_PAYLOAD}</textarea>
        </label>
        <button class="button button-primary" type="button" data-action="copy-pix">Copiar código PIX</button>
        <p class="muted" id="pix-copy-feedback" aria-live="polite"></p>
      </section>
    </div>`;
  root.querySelector(".modal").focus();
  document.addEventListener("keydown", handleModalKeydown);
}

export async function copyPixCode() {
  try {
    if (navigator.clipboard?.writeText) {
      await navigator.clipboard.writeText(PIX_PAYLOAD);
    } else {
      const field = document.querySelector("#pix-code");
      field?.focus();
      field?.select();
      if (!document.execCommand("copy")) throw new Error("A cópia não foi autorizada pelo navegador.");
    }
    const feedback = document.querySelector("#pix-copy-feedback");
    if (feedback) feedback.textContent = "Código PIX copiado.";
    toast("Código PIX copiado.");
  } catch (error) {
    const feedback = document.querySelector("#pix-copy-feedback");
    if (feedback) feedback.textContent = "Não foi possível copiar automaticamente. Selecione e copie o código acima.";
    toast("Selecione o código PIX para copiá-lo manualmente.");
  }
}

export function closeModal() {
  closeSupportModal();
}

export function handleModalBackdrop(event) {
  if (event.target.matches("[data-modal-backdrop]")) closeSupportModal();
}
