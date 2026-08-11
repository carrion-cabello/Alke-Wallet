/* pages/sendmoney.page.js */
window.Alke = window.Alke || {}; Alke.pages = Alke.pages || {};
(function (Alke) {
  "use strict";
  const V = Alke.utils.validation, F = Alke.utils.format, W = Alke.services.wallet,
        C = Alke.services.contacts, UI = Alke.ui;
  function dibujarContactos() {
    const lista = document.getElementById("contacts-list");
    const items = C.listar();
    lista.innerHTML = items.length
      ? items.map((c) => `<li><span>${c.nombre}</span><span class="contact-account">${c.cuenta}</span></li>`).join("")
      : '<li class="text-muted">Aún no tienes contactos.</li>';
  }
  function enviar() {
    const destino = document.getElementById("send-contact-search").value.trim();
    const v = V.montoValido(document.getElementById("send-amount").value);
    if (!V.campoNoVacio(destino)) return UI.mensaje("send-msg", "danger", "Elige un contacto de destino.");
    if (!v.ok) return UI.mensaje("send-msg", "danger", v.error);
    const r = W.ejecutar("envio", `Envío a ${destino}`, v.valor);
    if (!r.ok) return UI.mensaje("send-msg", "danger", r.error);
    UI.pintarSaldo();
    document.getElementById("send-amount").value = "";
    document.getElementById("send-contact-search").value = "";
    UI.mensaje("send-msg", "success", `Enviaste ${F.formatoPesos(v.valor)} a ${destino}`);
  }
  function agregarContacto() {
    const nombre = document.getElementById("contact-name").value.trim();
    const cuenta = document.getElementById("contact-account").value.trim();
    if (!V.campoNoVacio(nombre) || !V.campoNoVacio(cuenta)) return UI.mensaje("contact-add-msg", "danger", "Completa nombre y número de cuenta.");
    C.agregar(nombre, cuenta);
    document.getElementById("contact-name").value = "";
    document.getElementById("contact-account").value = "";
    UI.mensaje("contact-add-msg", "success", "Contacto agregado.");
    dibujarContactos();
  }
  Alke.pages.sendmoney = {
    init() {
      $("#send-contact-search").on("input", function () {
        const texto = $(this).val();
        const caja = $("#send-contact-suggestions").empty();
        if (!texto) return;
        C.buscar(texto).forEach((c) => {
          $('<button type="button" class="list-group-item list-group-item-action"></button>')
            .text(`${c.nombre}  (${c.cuenta})`)
            .on("click", () => { $("#send-contact-search").val(c.nombre); caja.empty(); })
            .appendTo(caja);
        });
      });
      document.getElementById("btn-send").addEventListener("click", enviar);
      document.getElementById("btn-add-contact").addEventListener("click", agregarContacto);
    },
    render() { UI.pintarSaldo(); dibujarContactos(); }
  };
})(window.Alke);
