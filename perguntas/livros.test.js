const request = require('supertest');
const app = require('../app');

describe('API Livros', () => {

  beforeEach(() => {
    // Reseta o estado dos livros antes de cada teste
    app.resetLivros([]);
  });

  // Testes para POST /livros
  it('deve criar um novo livro', async () => {
    const res = await request(app)
      .post('/livros')
      .send({
        titulo: 'O Senhor dos Anéis',
        autor: 'J.R.R. Tolkien',
        disponivel: true
      });

    expect(res.statusCode).toBe(201);
    expect(res.body.titulo).toBe('O Senhor dos Anéis');
    expect(res.body.id).toBeDefined();
  });

  // Testes para GET /livros/:id
  it('deve retornar um livro pelo id', async () => {
    app.resetLivros([{ id: 1, titulo: '1984', autor: 'George Orwell', disponivel: true }]);

    const res = await request(app).get('/livros/1');
    expect(res.statusCode).toBe(200);
    expect(res.body.titulo).toBe('1984');
  });

  // Testes para GET /livros/disponíveis
  it('deve listar apenas livros disponíveis', async () => {
    app.resetLivros([
      { id: 1, titulo: 'Livro 1', disponivel: true },
      { id: 2, titulo: 'Livro 2', disponivel: false },
      { id: 3, titulo: 'Livro 3', disponivel: true }
    ]);

    const res = await request(app).get(encodeURI('/livros/disponíveis'));
    expect(res.statusCode).toBe(200);
    expect(res.body.length).toBe(2);
    expect(res.body[0].titulo).toBe('Livro 1');
  });

});

