/* utils/format.js — Formato para mostrar (puras). */
window.Alke = window.Alke || {}; Alke.utils = Alke.utils || {};
(function (Alke) {
  "use strict";
  const formatoPesos = (n) => `$ ${Number(n).toLocaleString("es-CL")}`;
  const formatoFecha = (ts) => new Date(ts).toLocaleDateString("es-CL");
  Alke.utils.format = { formatoPesos, formatoFecha };
})(window.Alke);
