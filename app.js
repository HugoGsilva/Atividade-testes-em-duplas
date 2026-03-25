const express = require('express');

const app = express();
app.use(express.json());

let livros = [];

// GET /livros/disponíveis (ou disponiveis)
app.get([encodeURI('/livros/disponíveis'), '/livros/disponiveis'], (req, res) => {
  const disponiveis = livros.filter(l => l.disponivel);
  res.json(disponiveis);
});

// GET /livros/:id
app.get('/livros/:id', (req, res) => {
  const livro = livros.find(l => l.id === parseInt(req.params.id));
  if (livro) {
    res.json(livro);
  } else {
    res.status(404).json({ erro: 'Livro não encontrado' });
  }
});

// POST /livros
app.post('/livros', (req, res) => {
  const novoLivro = {
    id: livros.length + 1,
    titulo: req.body.titulo,
    autor: req.body.autor,
    disponivel: req.body.disponivel !== undefined ? req.body.disponivel : true
  };
  livros.push(novoLivro);
  res.status(201).json(novoLivro);
});

// PUT /livros/:id
app.put('/livros/:id', (req, res) => {
  const livroId = parseInt(req.params.id);
  const index = livros.findIndex(l => l.id === livroId);

  if (index !== -1) {
    livros[index] = {
      ...livros[index],
      titulo: req.body.titulo !== undefined ? req.body.titulo : livros[index].titulo,
      autor: req.body.autor !== undefined ? req.body.autor : livros[index].autor,
      disponivel: req.body.disponivel !== undefined ? req.body.disponivel : livros[index].disponivel
    };
    res.json(livros[index]);
  } else {
    res.status(404).json({ erro: 'Livro não encontrado' });
  }
});

// DELETE /livros/:id
app.delete('/livros/:id', (req, res) => {
  const livroId = parseInt(req.params.id);
  const index = livros.findIndex(l => l.id === livroId);

  if (index !== -1) {
    livros.splice(index, 1);
    res.json({ mensagem: 'Livro removido com sucesso' });
  } else {
    res.status(404).json({ erro: 'Livro não encontrado' });
  }
});


// Função auxiliar para testes
app.resetLivros = (estadoInicial = []) => {
  livros = [...estadoInicial];
};

app.getLivros = () => livros;

module.exports = app;
