// Estado del progreso. Fase 1: solo qué lecciones están marcadas.
// Fase 2: la estructura del curso vendrá de data/*.json.
import { LS } from "./storage.js";

const KEY = "obs.progress";

export function cargarProgreso() {
  return new Set(LS.get(KEY, []));
}

export function guardarProgreso(hechas) {
  LS.set(KEY, [...hechas]);
}

// Función pura: sin DOM. Será el primer objetivo de los tests (fase 4).
export function estaDesbloqueado(indiceBloque, bloquesCompletos) {
  return indiceBloque === 0 || Boolean(bloquesCompletos[indiceBloque - 1]);
}