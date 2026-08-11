(function (T, F) {
  T.test("formatoPesos agrega símbolo y separador", () => T.assertEqual(F.formatoPesos(1250000), "$ 1.250.000"));
})(window.AlkeTest, window.Alke.utils.format);
