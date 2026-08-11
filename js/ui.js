/* ui.js — Mensajes y saldo. */
window.Alke = window.Alke || {};
(function (Alke) {
  "use strict";
  function mensaje(id, tipo, texto) {
    const caja = document.getElementById(id);
    if (!caja) return;
    caja.className = `alert alert-${tipo}`;
    caja.textContent = texto;
    $(caja).hide().fadeIn(150);
  }
  function pintarSaldo() {
    const u = Alke.services.state.currentUser();
    if (!u) return;
    const texto = Alke.utils.format.formatoPesos(u.saldo);
    document.querySelectorAll(".js-balance").forEach((el) => { el.textContent = texto; });
  }
  Alke.ui = { mensaje, pintarSaldo };
})(window.Alke);
