test('idade entre 18 e 30', () => {
  const idade = 21;
  expect(idade).toBeGreaterThan(18);
  expect(idade).toBeLessThan(30);
});