(function (T, V) {
  T.test("montoValido acepta positivo", () => { const r = V.montoValido("1000"); T.assertTrue(r.ok); T.assertEqual(r.valor, 1000); });
  T.test("montoValido rechaza cero", () => T.assertTrue(!V.montoValido("0").ok));
  T.test("montoValido rechaza texto", () => T.assertTrue(!V.montoValido("abc").ok));
})(window.AlkeTest, window.Alke.utils.validation);
