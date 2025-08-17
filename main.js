const express = require('express');
const app = express();
const port = 3000;

// Middleware
app.use(express.json());

// Simulação de persistência em memória
let produtos = [];
let idCounter = 1;

// Criar produto (POST)
app.post('/produtos', (req, res) => {
    const { nome, preco } = req.body;
    const novoProduto = { id: idCounter++, nome, preco };
    produtos.push(novoProduto);
    res.status(201).json(novoProduto);
});

// Listar todos os produtos (GET)
app.get('/produtos', (req, res) => {
    res.json(produtos);
});

// Buscar produto por ID (GET /:id)
app.get('/produtos/:id', (req, res) => {
    const id = parseInt(req.params.id);
    const produto = produtos.find(p => p.id === id);
    if (!produto) return res.status(404).json({ erro: `Produto com id ${id} não encontrado` });
    res.json(produto);
});

// Atualização total (PUT)
app.put('/produtos/:id', (req, res) => {
    const id = parseInt(req.params.id);
    const { nome, preco } = req.body;
    const produto = produtos.find(p => p.id === id);
    if (!produto) return res.status(404).json({ erro: `Produto com id ${id} não encontrado` });

    produto.nome = nome;
    produto.preco = preco;
    res.json(produto);
});

// Atualização parcial (PATCH)
app.patch('/produtos/:id', (req, res) => {
    const id = parseInt(req.params.id);
    const { nome, preco } = req.body;
    const produto = produtos.find(p => p.id === id);
    if (!produto) return res.status(404).json({ erro: `Produto com id ${id} não encontrado` });

    if (nome) produto.nome = nome;
    if (preco) produto.preco = preco;
    res.json(produto);
});

// Remover produto (DELETE)
app.delete('/produtos/:id', (req, res) => {
    const id = parseInt(req.params.id);
    const produto = produtos.find(p => p.id === id);
    if (!produto) return res.status(404).json({ erro: `Produto com id ${id} não encontrado` });

    produtos = produtos.filter(p => p.id !== id);
    res.status(204).send();
});
app.listen(port, () => {
    console.log(`Servidor rodando na porta ${port}`);
});
