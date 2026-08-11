/* services/auth.service.js */
window.Alke = window.Alke || {}; Alke.services = Alke.services || {};
(function (Alke) {
  "use strict";
  function login(email, password) {
    const usuario = Alke.services.state.findCredentials(email, password);
    if (!usuario) return { ok: false, error: "Correo o contraseña incorrectos." };
    Alke.services.state.setSession(usuario);
    return { ok: true };
  }
  const logout = () => Alke.services.state.clearSession();
  Alke.services.auth = { login, logout };
})(window.Alke);
