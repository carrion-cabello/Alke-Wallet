(function (T, W) {
  T.test("depósito suma", () => T.assertEqual(W.evaluarOperacion(1000, "deposito", 500).saldo, 1500));
  T.test("retiro válido descuenta", () => T.assertEqual(W.evaluarOperacion(1000, "retiro", 400).saldo, 600));
  T.test("retiro sin fondos falla", () => T.assertTrue(!W.evaluarOperacion(1000, "retiro", 5000).ok));
})(window.AlkeTest, window.Alke.services.wallet);
