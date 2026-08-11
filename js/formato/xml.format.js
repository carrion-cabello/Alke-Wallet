/* formato/xml.format.js — Adaptador XML: serializa y parsea (DOMParser). */
window.Alke = window.Alke || {}; Alke.formato = Alke.formato || {}; Alke.formato.adapters = Alke.formato.adapters || {};
(function (Alke) {
  "use strict";
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) =>
    ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

  function serializar(usuarios) {
    const p = ['<?xml version="1.0" encoding="UTF-8"?>', "<wallet>"];
    usuarios.forEach((u) => {
      p.push(`  <usuario nombre="${esc(u.nombre)}" email="${esc(u.email)}" password="${esc(u.password)}" saldo="${u.saldo}">`);
      p.push("    <contactos>");
      u.contactos.forEach((c) => p.push(`      <contacto nombre="${esc(c.nombre)}" cuenta="${esc(c.cuenta)}"/>`));
      p.push("    </contactos>");
      p.push("    <movimientos>");
      u.movimientos.forEach((m) =>
        p.push(`      <movimiento id="${m.id}" ts="${m.ts}" tipo="${esc(m.tipo)}" detalle="${esc(m.detalle)}" monto="${m.monto}"/>`));
      p.push("    </movimientos>");
      p.push("  </usuario>");
    });
    p.push("</wallet>");
    return p.join("\n");
  }

  function parsear(texto) {
    const doc = new DOMParser().parseFromString(texto, "application/xml");
    if (doc.getElementsByTagName("parsererror").length) throw new Error("XML inválido");
    return Array.from(doc.getElementsByTagName("usuario")).map((u) => ({
      nombre: u.getAttribute("nombre"),
      email: u.getAttribute("email"),
      password: u.getAttribute("password"),
      saldo: Number(u.getAttribute("saldo")),
      contactos: Array.from(u.getElementsByTagName("contacto")).map((c) => ({
        nombre: c.getAttribute("nombre"), cuenta: c.getAttribute("cuenta")
      })),
      movimientos: Array.from(u.getElementsByTagName("movimiento")).map((m) => ({
        id: Number(m.getAttribute("id")), ts: Number(m.getAttribute("ts")),
        tipo: m.getAttribute("tipo"), detalle: m.getAttribute("detalle"), monto: Number(m.getAttribute("monto"))
      }))
    }));
  }

  Alke.formato.adapters.xml = { nombre: "xml", ext: "xml", mime: "application/xml", serializar, parsear };
})(window.Alke);
