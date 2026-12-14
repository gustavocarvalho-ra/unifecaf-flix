const prisma = require("../config/database");

const listarTodos = async () => {
  return await prisma.filme.findMany({
    orderBy: {
      id: "asc",
    },
  });
};

const buscarPorId = async (id) => {
  return await prisma.filme.findUnique({
    where: {
      id: Number(id),
    },
  });
};

const filtrar = async (nome) => {
  return await prisma.filme.findMany({
    where: {
      OR: [
        {
          nome: {
            contains: nome,
          },
        },
        {
          sinopse: {
            contains: nome,
          },
        },
      ],
    },
    orderBy: {
      id: "asc",
    },
  });
};

module.exports = {
  listarTodos,
  buscarPorId,
  filtrar,
};
