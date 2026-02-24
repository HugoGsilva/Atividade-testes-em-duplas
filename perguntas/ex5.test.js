// Testar que todos os itens do objeto pedido têm propriedade produto definida, nenhuma 
// quantidade é ≤0 e o total é a soma das quantidades multiplicadas por 10.
const pedido = {
  id: 1,
  itens: [
    { produto: 'A', qtd: 2 },
    { produto: 'B', qtd: 3 },
    { produto: 'C', qtd: 1 }
  ],
  total: 100
};