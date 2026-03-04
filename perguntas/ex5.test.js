// Testar que todos os itens do objeto pedido têm propriedade produto definida, nenhuma 
// quantidade é ≤0 e o total é a soma das quantidades multiplicadas por 10.
const pedido = {
  id: 1,
  itens: [
    { produto: 'A', qtd: 2 },
    { produto: 'B', qtd: 3 },
    { produto: 'C', qtd: 1 }
  ],
  total: 60
};

test('todos os itens têm propriedade produto definida', () => {
  pedido.itens.forEach(item => {
    expect(item.produto).toBeDefined();
  });
});

test('nenhuma quantidade é menor ou igual a 0', () => {
  pedido.itens.forEach(item => {
    expect(item.qtd).toBeGreaterThan(0);
  });
});

test('total é a soma das quantidades multiplicadas por 10', () => {
  const somaEsperada = pedido.itens.reduce((acc, item) => acc + item.qtd * 10, 0);
  expect(pedido.total).toBe(somaEsperada);
});