// Testar se const cores = ['vermelho', 'verde', 'azul'] contém 'verde' e se 
// const carro = { marca: 'Ford', ano: 2020 } tem a propriedade marca igual a 'Ford'.
const cores = ['vermelho', 'verde', 'azul'];
const carro = { marca: 'Ford', ano: 2020 };

test('cores contém verde', () => {
  expect(cores).toContain('verde');
});

test('carro tem propriedade marca igual a Ford', () => {
  expect(carro).toHaveProperty('marca', 'Ford');
});