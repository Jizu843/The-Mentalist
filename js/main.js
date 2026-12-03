// Punto de entrada. Los módulos se ejecutan con el DOM ya parseado.
import { initRetrato } from "./retrato.js";
import { initTemario } from "./temario.js";
import { initNav, initReveal } from "./ui.js";

initRetrato();
initTemario();
initNav();
initReveal();