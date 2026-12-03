// Temario: acordeón, marcado de lecciones y resumen de progreso.
// Fase 1: la estructura vive en el HTML; en fase 2 se renderizará desde JSON.
import { cargarProgreso, guardarProgreso, estaDesbloqueado } from "./progreso.js";
import { toast } from "./ui.js";

const $ = (s, c = document) => c.querySelector(s);
const $$ = (s, c = document) => [...c.querySelectorAll(s)];

export function initTemario() {
  const blocks = $$(".bloque");
  const totalLessons = $$(".leccion").length; // B7: el 16 ya no vive en el JS
  const hechas = cargarProgreso();

  // restaurar marcas guardadas
  $$(".leccion").forEach((l) => {
    if (hechas.has(l.dataset.l)) {
      l.classList.add("done");
      l.setAttribute("aria-pressed", "true");
    }
  });

  const leccionesDe = (bl) => $$(".leccion", bl);
  const bloqueCompleto = (bl) => leccionesDe(bl).every((l) => l.classList.contains("done"));

  function render() {
    const completos = blocks.map(bloqueCompleto);
    let total = 0;

    blocks.forEach((bl, b) => {
      const lecs = leccionesDe(bl);
      const n = lecs.filter((l) => l.classList.contains("done")).length;
      total += n;

      const unlocked = estaDesbloqueado(b, completos);
      const complete = completos[b];

      bl.classList.toggle("locked", !unlocked);
      bl.classList.toggle("complete", complete);

      const chip = $(".b-chip", bl);
      chip.className = "chip b-chip " + (complete ? "ok" : !unlocked ? "lock" : n > 0 ? "warn" : "open");
      chip.innerHTML = "<i></i>" + (complete ? "Completado" : !unlocked ? "Bloqueado" : n > 0 ? "En curso" : "Disponible");

      $(".b-count", bl).textContent = n + "/" + lecs.length;
      $(".b-bar i", bl).style.width = (n / lecs.length) * 100 + "%";

      lecs.forEach((l) => {
        l.classList.toggle("off", !unlocked);
        l.setAttribute("aria-disabled", String(!unlocked));
      });
      $(".b-locknote", bl).hidden = unlocked;
    });

    $("#pCount").textContent = total;
    $("#pTotal").textContent = totalLessons;
    const pct = Math.round((total / totalLessons) * 100);
    $("#pPct").textContent = pct + "%";
    $("#pBar").style.width = pct + "%";

    const state = $("#pState");
    state.textContent = total === totalLessons ? "COMPLETO" : total > 0 ? "EN CURSO" : "SIN EMPEZAR";
    state.classList.toggle("done", total === totalLessons);

    guardarProgreso($$(".leccion.done").map((l) => l.dataset.l));
  }

  // ---- acordeón: uno abierto a la vez ----
  function setOpen(bl, open) {
    bl.classList.toggle("open", open);
    $(".b-head", bl).setAttribute("aria-expanded", String(open));
    $(".b-panel", bl).toggleAttribute("inert", !open); // B6: cerrado = fuera del tab order
  }

  blocks.forEach((bl) => {
    $(".b-head", bl).addEventListener("click", () => {
      const wasOpen = bl.classList.contains("open");
      blocks.forEach((b) => setOpen(b, false));
      if (!wasOpen) setOpen(bl, true);
    });
  });
  blocks.forEach((bl) => setOpen(bl, false));
  setOpen(blocks[0], true);

  // ---- marcar lecciones ----
  $$(".leccion").forEach((l) =>
    l.addEventListener("click", () => {
      const bl = l.closest(".bloque");
      if (bl.classList.contains("locked")) {
        toast("Bloque bloqueado: completa el anterior para practicar.");
        return;
      }
      const b = Number(bl.dataset.b);
      const antes = bloqueCompleto(bl);
      const on = l.classList.toggle("done");
      l.setAttribute("aria-pressed", String(on));
      render();
      if (!antes && bloqueCompleto(bl)) {
        if (b < blocks.length - 1) {
          toast("<b>Bloque 0" + (b + 2) + " desbloqueado.</b> El observador asiente.");
        } else {
          toast("<b>Temario completo.</b> Dieciséis lecciones. Cero palabras de más.");
        }
      }
    })
  );

  $("#resetBtn").addEventListener("click", () => {
    $$(".leccion").forEach((l) => {
      l.classList.remove("done");
      l.setAttribute("aria-pressed", "false");
    });
    render();
    toast("Progreso reiniciado. Vuelve a empezar en silencio.");
  });

  render();
}