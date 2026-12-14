const express = require("express");
const cors = require("cors");

const filmeRoutes = require("./routes/filmeRoutes");
const errorHandler = require("./middlewares/errorHandler");

const app = express();

// Middlewares principais
app.use(cors());
app.use(express.json());

// Rota inicial
app.get("/", (req, res) => {
  return res.status(200).json({
    sucesso: true,
    mensagem: "Bem-vindo à API UniFECAF Flix!",
    versao: "1.0.0",
  });
});

// Rotas de filmes
app.use("/v1/controle-filmes", filmeRoutes);

// Rota para endereços não encontrados
app.use((req, res) => {
  return res.status(404).json({
    sucesso: false,
    mensagem: "Rota não encontrada.",
  });
});

// Middleware de tratamento de erros
app.use(errorHandler);

module.exports = app;
