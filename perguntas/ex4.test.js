// Testar que a função buscaUsuario(id) resolve com { id, nome: 'João' } para id = 1 e lança erro para id = 0.
async function buscaUsuario(id) {
  if (id === 0) throw new Error('Usuário não encontrado');
  return { id, nome: 'João' };
}