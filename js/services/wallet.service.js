/* services/wallet.service.js — evaluarOperacion (pura) + ejecutar. */
window.Alke = window.Alke || {}; Alke.services = Alke.services || {};
(function (Alke) {
  "use strict";
  const INGRESOS = ["deposito", "recepcion"];
  const esIngreso = (tipo) => INGRESOS.includes(tipo);
  function evaluarOperacion(saldo, tipo, monto) {
    if (esIngreso(tipo)) return { ok: true, saldo: saldo + monto, ingreso: true };
    if (monto > saldo) return { ok: false, error: "Saldo insuficiente.", ingreso: false };
    return { ok: true, saldo: saldo - monto, ingreso: false };
  }
  function ejecutar(tipo, detalle, monto) {
    const u = Alke.services.state.currentUser();
    const r = evaluarOperacion(u.saldo, tipo, monto);
    if (!r.ok) return r;
    u.saldo = r.saldo;
    u.movimientos.push({ id: Date.now(), ts: Date.now(), tipo, detalle, monto });
    return { ok: true, saldo: u.saldo };
  }
  Alke.services.wallet = { evaluarOperacion, ejecutar, esIngreso, INGRESOS };
})(window.Alke);
