(function (T, Fmt) {
  const muestra = [{
    nombre: "Ana", email: "a@a.cl", password: "x", saldo: 100,
    contactos: [{ nombre: "B", cuenta: "CL-1" }],
    movimientos: [{ id: 1, ts: 1749600000000, tipo: "deposito", detalle: "d", monto: 50 }]
  }];
  const eq = (a, b) => JSON.stringify(a) === JSON.stringify(b);
  const J = Fmt.adapters.json, X = Fmt.adapters.xml;
  T.test("JSON ida y vuelta conserva los datos", () => T.assertTrue(eq(J.parsear(J.serializar(muestra)), muestra)));
  T.test("XML ida y vuelta conserva los datos", () => T.assertTrue(eq(X.parsear(X.serializar(muestra)), muestra)));
  T.test("detectar reconoce XML por contenido", () => T.assertTrue(Fmt.detectar("<wallet></wallet>") === X));
  T.test("detectar reconoce JSON por contenido", () => T.assertTrue(Fmt.detectar('{"usuarios":[]}') === J));
})(window.AlkeTest, window.Alke.formato);
