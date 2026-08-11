/* formato/index.js — Selección de adaptador por nombre o por contenido. */
window.Alke = window.Alke || {}; Alke.formato = Alke.formato || {};
(function (Alke) {
  "use strict";
  const get = (nombre) => Alke.formato.adapters[nombre] || Alke.formato.adapters.json;
  // Detecta por el primer carácter no vacío: "<" => XML, si no => JSON.
  const detectar = (texto) =>
    texto.trimStart().startsWith("<") ? Alke.formato.adapters.xml : Alke.formato.adapters.json;
  Alke.formato.get = get;
  Alke.formato.detectar = detectar;
})(window.Alke);
