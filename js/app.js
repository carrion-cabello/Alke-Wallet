/* app.js — Router de vistas (SPA) + manejo de archivo (Guardar/Cargar). */
(function (Alke) {
  "use strict";
  const PAGES = Alke.pages;

  function mostrarVista(nombre) {
    document.querySelectorAll(".view").forEach((v) => v.classList.remove("is-active"));
    document.getElementById(`view-${nombre}`).classList.add("is-active");
    document.getElementById("app-shell").classList.toggle("d-none", nombre === "login");
    document.querySelectorAll(".app-navbar .nav-link").forEach((a) =>
      a.classList.toggle("active", a.getAttribute("data-view") === nombre));
    const p = PAGES[nombre];
    if (p && typeof p.render === "function") p.render();
  }
  Alke.router = { mostrarVista };

  function conectarArchivo() {
    document.getElementById("btn-save").addEventListener("click", () => {
      const fmt = document.getElementById("file-format").value;
      Alke.services.archivo.guardar(fmt);
    });
    document.getElementById("file-input").addEventListener("change", (e) => {
      const file = e.target.files[0];
      if (!file) return;
      Alke.services.archivo.leerSubido(file)
        .then(() => { Alke.services.auth.logout(); mostrarVista("login"); Alke.ui.mensaje("login-error", "success", "Archivo cargado. Inicia sesión."); })
        .catch(() => Alke.ui.mensaje("login-error", "danger", "No pude leer el archivo (¿formato JSON/XML válido?)."));
      e.target.value = "";
    });
  }

  document.addEventListener("DOMContentLoaded", () => {
    Object.values(PAGES).forEach((p) => { if (typeof p.init === "function") p.init(); });
    document.querySelectorAll("a[data-view]").forEach((a) =>
      a.addEventListener("click", (e) => { e.preventDefault(); mostrarVista(a.getAttribute("data-view")); }));
    document.getElementById("logout").addEventListener("click", () => { Alke.services.auth.logout(); mostrarVista("login"); });
    conectarArchivo();

    Alke.services.archivo.cargarIniciales()
      .then(() => mostrarVista("login"))
      .catch((e) => {
        console.warn("No se pudo leer el archivo inicial:", e);
        mostrarVista("login");
        Alke.ui.mensaje("login-error", "warning",
          "No pude leer el archivo. Ábrelo con Live Server, o usa 'Cargar archivo' y elige data/usuarios.json (o .xml).");
      });
  });
})(window.Alke);
