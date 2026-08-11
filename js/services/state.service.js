/* services/state.service.js — Estado EN MEMORIA (se llena desde el archivo). */
window.Alke = window.Alke || {}; Alke.services = Alke.services || {};
(function (Alke) {
  "use strict";
  const estado = { usuarios: [], sesion: null };
  const setUsuarios = (lista) => { estado.usuarios = lista; };
  const listarUsuarios = () => estado.usuarios;
  const currentUser = () => estado.sesion;
  const setSession = (usuario) => { estado.sesion = usuario; };
  const clearSession = () => { estado.sesion = null; };
  const findCredentials = (email, password) =>
    estado.usuarios.find((u) => u.email === email && u.password === password) || null;
  Alke.services.state = { setUsuarios, listarUsuarios, currentUser, setSession, clearSession, findCredentials };
})(window.Alke);
