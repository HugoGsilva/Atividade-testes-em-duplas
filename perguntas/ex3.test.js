// Testar que a função executaCallback(cb) chama cb exatamente 3 vezes e com os argumentos 1, 2 e 3.
function executaCallback(cb) {
  cb(1);
  cb(2);
  cb(3);
}