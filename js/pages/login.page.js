/* pages/login.page.js */
window.Alke = window.Alke || {}; Alke.pages = Alke.pages || {};
(function (Alke) {
  "use strict";
  const V = Alke.utils.validation, A = Alke.services.auth, UI = Alke.ui;
  Alke.pages.login = {
    init() {
      document.getElementById("login-form").addEventListener("submit", (e) => {
        e.preventDefault();
        const email = document.getElementById("login-email").value.trim();
        const pass = document.getElementById("login-password").value;
        if (!V.campoNoVacio(email) || !V.campoNoVacio(pass)) return UI.mensaje("login-error", "danger", "Completa correo y contraseña.");
        const r = A.login(email, pass);
        if (r.ok) Alke.router.mostrarVista("menu");
        else UI.mensaje("login-error", "danger", r.error);
      });
    }
  };
})(window.Alke);
