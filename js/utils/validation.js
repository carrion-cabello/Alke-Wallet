/* utils/validation.js — Validaciones (puras). */
window.Alke = window.Alke || {}; Alke.utils = Alke.utils || {};
(function (Alke) {
  "use strict";
  function montoValido(entrada) {
    const valor = Number(entrada);
    if (entrada === "" || isNaN(valor)) return { ok: false, error: "Ingresa un número." };
    if (!isFinite(valor)) return { ok: false, error: "El monto no es válido." };
    if (valor <= 0) return { ok: false, error: "El monto debe ser mayor a 0." };
    return { ok: true, valor };
  }
  const campoNoVacio = (texto) => typeof texto === "string" && texto.trim().length > 0;
  Alke.utils.validation = { montoValido, campoNoVacio };
})(window.Alke);
