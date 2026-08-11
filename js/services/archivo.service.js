/* services/archivo.service.js — Persistencia con archivos (JSON/XML).
   Usa los adaptadores de formato y el estado. Único punto con fetch/Blob/FileReader. */
window.Alke = window.Alke || {}; Alke.services = Alke.services || {};
(function (Alke) {
  "use strict";
  const RUTA = "data/usuarios.json";

  function descargar(texto, nombre, mime) {
    const blob = new Blob([texto], { type: mime });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url; a.download = nombre;
    document.body.appendChild(a); a.click(); a.remove();
    URL.revokeObjectURL(url);
  }

  function cargarIniciales() {
    return fetch(RUTA)
      .then((r) => { if (!r.ok) throw new Error("HTTP " + r.status); return r.text(); })
      .then((texto) => {
        const adaptador = Alke.formato.detectar(texto);
        Alke.services.state.setUsuarios(adaptador.parsear(texto));
      });
  }

  function guardar(nombreFormato) {
    const adaptador = Alke.formato.get(nombreFormato);
    const texto = adaptador.serializar(Alke.services.state.listarUsuarios());
    descargar(texto, `alke-wallet.${adaptador.ext}`, adaptador.mime);
  }

  function leerSubido(file) {
    return new Promise((resolve, reject) => {
      const r = new FileReader();
      r.onload = () => {
        try {
          const adaptador = Alke.formato.detectar(r.result);
          Alke.services.state.setUsuarios(adaptador.parsear(r.result));
          resolve();
        } catch (e) { reject(e); }
      };
      r.readAsText(file);
    });
  }

  Alke.services.archivo = { cargarIniciales, guardar, leerSubido };
})(window.Alke);
