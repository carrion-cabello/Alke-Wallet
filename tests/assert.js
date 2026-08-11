window.AlkeTest = (function () {
  const resultados = [];
  function test(nombre, fn) { try { fn(); resultados.push({ nombre, ok: true }); } catch (e) { resultados.push({ nombre, ok: false, error: e.message }); } }
  function assertEqual(a, b, msg) { if (a !== b) throw new Error(`${msg || ""} Esperaba ${JSON.stringify(b)}, obtuve ${JSON.stringify(a)}`); }
  function assertTrue(c, msg) { if (!c) throw new Error(msg || "Se esperaba verdadero"); }
  function render(elId) {
    const cont = document.getElementById(elId);
    const ok = resultados.filter((r) => r.ok).length, total = resultados.length;
    cont.innerHTML = `<h2 class="${ok === total ? "all-ok" : "some-fail"}">${ok}/${total} pruebas OK</h2>` +
      resultados.map((r) => r.ok ? `<div class="t-ok">✔ ${r.nombre}</div>` : `<div class="t-fail">✘ ${r.nombre}<br><small>${r.error}</small></div>`).join("");
  }
  return { test, assertEqual, assertTrue, render };
})();
