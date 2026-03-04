// Testar que a função executaCallback(cb) chama cb exatamente 3 vezes e com os argumentos 1, 2 e 3.
function executaCallback(cb) {
  cb(1);
  cb(2);
  cb(3);
}

test('executaCallback chama cb 3 vezes com argumentos 1, 2 e 3', () => {
  const cb = jest.fn();
  executaCallback(cb);
  expect(cb).toHaveBeenCalledTimes(3);
  expect(cb).toHaveBeenCalledWith(1);
  expect(cb).toHaveBeenCalledWith(2);
  expect(cb).toHaveBeenCalledWith(3);
});