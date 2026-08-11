/* formato/json.format.js — Adaptador JSON: serializa y parsea la lista de usuarios. */
window.Alke = window.Alke || {}; Alke.formato = Alke.formato || {}; Alke.formato.adapters = Alke.formato.adapters || {};
(function (Alke) {
  "use strict";
  Alke.formato.adapters.json = {
    nombre: "json", ext: "json", mime: "application/json",
    serializar: (usuarios) => JSON.stringify({ usuarios }, null, 2),
    parsear: (texto) => { const d = JSON.parse(texto); return d.usuarios || []; }
  };
})(window.Alke);
