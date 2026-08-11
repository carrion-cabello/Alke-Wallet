/* pages/transactions.page.js */
window.Alke = window.Alke || {}; Alke.pages = Alke.pages || {};
(function (Alke) {
  "use strict";
  const F = Alke.utils.format, S = Alke.services.state, W = Alke.services.wallet, UI = Alke.ui;
  function fila(m) {
    const ingreso = W.esIngreso(m.tipo);
    const signo = ingreso ? "+ " : "- ";
    const clase = ingreso ? "tx-income" : "tx-expense";
    return `<tr><td>${F.formatoFecha(m.ts)}</td><td>${m.tipo}</td><td>${m.detalle}</td>
      <td class="text-end ${clase}">${signo}${F.formatoPesos(m.monto)}</td></tr>`;
  }
  function pintar() {
    const cuerpo = document.getElementById("transactions-body");
    cuerpo.querySelectorAll("tr:not(#empty-row)").forEach((tr) => tr.remove());
    const movs = S.currentUser().movimientos;
    const vacia = document.getElementById("empty-row");
    if (!movs.length) { vacia.style.display = ""; return; }
    vacia.style.display = "none";
    cuerpo.insertAdjacentHTML("beforeend", movs.slice().reverse().map(fila).join(""));
  }
  Alke.pages.transactions = {
    init() {
      document.getElementById("btn-clear").addEventListener("click", () => { S.currentUser().movimientos = []; pintar(); });
    },
    render() { UI.pintarSaldo(); pintar(); }
  };
})(window.Alke);
