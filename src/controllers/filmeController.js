const filmeModel = require("../models/filmeModel");

// GET: Listar todos os filmes
const listarFilmes = async (req, res, next) => {
  try {
    const filmes = await filmeModel.listarTodos();

    return res.status(200).json({
      sucesso: true,
      quantidade: filmes.length,
      filmes,
    });
  } catch (error) {
    next(error);
  }
};

// GET: Buscar filme por ID
const buscarFilmePorId = async (req, res, next) => {
  try {
    const { id } = req.params;

    if (!/^\d+$/.test(id) || Number(id) < 1) {
      return res.status(400).json({
        sucesso: false,
        mensagem: "ID inválido. Informe um número inteiro positivo.",
      });
    }

    const filme = await filmeModel.buscarPorId(id);

    if (!filme) {
      return res.status(404).json({
        sucesso: false,
        mensagem: "Filme não encontrado.",
      });
    }

    return res.status(200).json({
      sucesso: true,
      filme,
    });
  } catch (error) {
    next(error);
  }
};

// GET: Filtrar filmes pelo nome ou sinopse
const filtrarFilmes = async (req, res, next) => {
  try {
    const { nome } = req.query;

    if (typeof nome !== "string" || !nome.trim()) {
      return res.status(400).json({
        sucesso: false,
        mensagem: "Informe um nome ou termo para realizar a busca.",
      });
    }

    if (nome.trim().length > 100) {
      return res.status(400).json({
        sucesso: false,
        mensagem: "O termo de busca deve ter no máximo 100 caracteres.",
      });
    }

    const filmes = await filmeModel.filtrar(nome.trim());

    return res.status(200).json({
      sucesso: true,
      quantidade: filmes.length,
      filmes,
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  listarFilmes,
  buscarFilmePorId,
  filtrarFilmes,
};
