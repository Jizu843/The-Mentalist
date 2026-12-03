// Retrato del hero: carga con fallback (B3) y tono negativo/original.
import { LS } from "./storage.js";

export function initRetrato() {
  const retrato = document.getElementById("retrato");
  const img = document.getElementById("obsImg");
  const wrap = document.getElementById("imgWrap");
  const fallback = document.getElementById("imgFallback");
  const retry = document.getElementById("imgRetry");
  const toneBtn = document.getElementById("toneBtn");
  const src = img.getAttribute("src"); // única fuente de la ruta: el HTML

  function showFallback() {
    wrap.hidden = true;
    fallback.hidden = false;
    toneBtn.disabled = true;
  }

  img.addEventListener("error", showFallback);
  // la imagen pudo fallar ANTES de que este módulo se ejecutara
  if (img.complete && img.naturalWidth === 0) showFallback();

  retry.addEventListener("click", () => {
    fallback.hidden = true;
    wrap.hidden = false;
    toneBtn.disabled = false;
    img.src = src + "?r=" + Date.now(); // reintento sin caché
  });

  // tono: negativo integrado al fondo negro, u original
  let treated = LS.get("obs.tone", "original") !== "original";

  function applyTone() {
    retrato.classList.toggle("treated", treated);
    toneBtn.textContent = treated ? "VER ORIGINAL" : "VER EN NEGRO";
    toneBtn.setAttribute("aria-pressed", String(treated));
  }

  toneBtn.addEventListener("click", () => {
    treated = !treated;
    LS.set("obs.tone", treated ? "negro" : "original");
    applyTone();
  });

  applyTone();
}
