/* pages/deposit.page.js */
window.Alke = window.Alke || {}; Alke.pages = Alke.pages || {};
(function (Alke) {
  "use strict";
  const V = Alke.utils.validation, F = Alke.utils.format, W = Alke.services.wallet, UI = Alke.ui;
  function operar(tipo, etiqueta, detalle) {
    const v = V.montoValido(document.getElementById("deposit-amount").value);
    if (!v.ok) return UI.mensaje("deposit-msg", "danger", v.error);
    const r = W.ejecutar(tipo, detalle, v.valor);
    if (!r.ok) return UI.mensaje("deposit-msg", "danger", r.error);
    UI.pintarSaldo();
    document.getElementById("deposit-amount").value = "";
    UI.mensaje("deposit-msg", "success", `${etiqueta}: ${F.formatoPesos(v.valor)}`);
  }
  Alke.pages.deposit = {
    init() {
      document.getElementById("btn-deposit").addEventListener("click", () => operar("deposito", "Depósito realizado", "Depósito a tu cuenta"));
      document.getElementById("btn-withdraw").addEventListener("click", () => operar("retiro", "Retiro realizado", "Retiro de fondos"));
    },
    render() { UI.pintarSaldo(); }
  };
})(window.Alke);
