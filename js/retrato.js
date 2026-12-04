// Retrato del hero: carga con fallback y reintento.
// El estilo (blanco y negro) es fijo y vive en components.css.
export function initRetrato() {
  const img = document.getElementById("obsImg");
  const wrap = document.getElementById("imgWrap");
  const fallback = document.getElementById("imgFallback");
  const retry = document.getElementById("imgRetry");
  const src = img.getAttribute("src"); // única fuente de la ruta: el HTML

  function showFallback() {
    wrap.hidden = true;
    fallback.hidden = false;
  }

  img.addEventListener("error", showFallback);
  // la imagen pudo fallar ANTES de que este módulo se ejecutara
  if (img.complete && img.naturalWidth === 0) showFallback();

  retry.addEventListener("click", () => {
    fallback.hidden = true;
    wrap.hidden = false;
    img.src = src + "?r=" + Date.now(); // reintento sin caché
  });
}