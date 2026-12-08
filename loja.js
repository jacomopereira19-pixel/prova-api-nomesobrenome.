const express = require("express");

const app = express();
const port = 3000;

app.use(express.json());

const produtos = [
  { id: 1, nome: "Nebula Commander", preco: 129.90 , promocao: false},
  { id: 2, nome: "Controle Pixel Force", preco: 249.50 , promocao: false},
  { id: 3, nome: "Aventura no Castelo", preco: 89.99 , promocao: false }
];

let proximoId = 4;

app.get("/produtos", (req, res) => {
  res.status(200).json(produtos);
});

app.get("/produtos/:id", (req, res) => {
  const id = Number(req.params.id);
 const posicao = -1;
 for (let i = 0; i < produtos.length; i++) {
    if (produtos[i].id === id) {
      posicao = i;
      break;
    }
 }
 if (posicao === -1) {
    return res.status(404).json({ mensagem: "Produto não encontrado" });
 }
 res.status(200).json(produtos[posicao]);
});

app.post("/produtos", (req, res) => {
 let novoproduto = {
    id: proximoId++,
    nome: req.body.nome,
    preco: req.body.preco,
    promocao: req.body.preco < 100
  
  };
  proximoId++;
  produtos.push(novoproduto);
res.status(201).json(novoproduto);
});

app.delete("/produtos/:id", (req, res) => {
  let id = Number(req.params.id);
  let posicao = -1;
  for (let i = 0; i < produtos.length; i++) {
    if (produtos[i].id === id) {
      posicao = i;
      break;
    }
  }

    if (posicao === -1) {
        produtos.splice(posicao, 1);
        return res.status(404).json({ mensagem: "Produto não encontrado" });
    }
    produtos.splice(posicao, 1);
    res.status(200).json({ mensagem: "Produto removido com sucesso" });
});

app.listen(port, () => {
  console.log(`Servidor rodando em http://localhost:${port}`);
});