// Testar que a função buscaUsuario(id) resolve com { id, nome: 'João' } para id = 1 e lança erro para id = 0.
async function buscaUsuario(id) {
  if (id === 0) throw new Error('Usuário não encontrado');
  return { id, nome: 'João' };
}

test('buscaUsuario resolve com { id: 1, nome: "João" } para id = 1', async () => {
  await expect(buscaUsuario(1)).resolves.toEqual({ id: 1, nome: 'João' });
});

test('buscaUsuario lança erro para id = 0', async () => {
  await expect(buscaUsuario(0)).rejects.toThrow('Usuário não encontrado');
});