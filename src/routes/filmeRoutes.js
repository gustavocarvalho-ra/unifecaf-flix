const express = require("express");
const router = express.Router();

const filmeController = require("../controllers/filmeController");

// Listar todos os filmes
router.get("/filme", filmeController.listarFilmes);

// Buscar filme por ID
router.get("/filme/:id", filmeController.buscarFilmePorId);

// Filtrar filmes pelo nome ou sinopse
router.get("/filtro/filme", filmeController.filtrarFilmes);

module.exports = router;
