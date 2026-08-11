/* services/contacts.service.js */
window.Alke = window.Alke || {}; Alke.services = Alke.services || {};
(function (Alke) {
  "use strict";
  const listar = () => { const u = Alke.services.state.currentUser(); return u ? u.contactos : []; };
  function agregar(nombre, cuenta) { Alke.services.state.currentUser().contactos.push({ nombre, cuenta }); }
  const buscar = (texto) => { const t = texto.toLowerCase(); return listar().filter((c) => c.nombre.toLowerCase().includes(t)); };
  Alke.services.contacts = { listar, agregar, buscar };
})(window.Alke);
