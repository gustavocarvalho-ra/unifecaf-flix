const errorHandler = (error, req, res, next) => {
  console.error("Erro na aplicação:", error);

  return res.status(500).json({
    sucesso: false,
    mensagem: "Erro interno no servidor.",
  });
};

module.exports = errorHandler;
