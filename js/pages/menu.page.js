/* pages/menu.page.js */
window.Alke = window.Alke || {}; Alke.pages = Alke.pages || {};
(function (Alke) {
  "use strict";
  const S = Alke.services.state, UI = Alke.ui;
  Alke.pages.menu = {
    render() {
      const u = S.currentUser();
      document.getElementById("menu-user-name").textContent = u.nombre;
      document.getElementById("menu-tx-count").textContent = u.movimientos.length;
      document.getElementById("menu-contacts-count").textContent = u.contactos.length;
      const ultimo = u.movimientos[u.movimientos.length - 1];
      document.getElementById("menu-last-movement").textContent = ultimo ? ultimo.detalle : "—";
      UI.pintarSaldo();
    }
  };
})(window.Alke);
