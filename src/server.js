require("dotenv").config();

const app = require("./app");
const prisma = require("./config/database");

const PORT = process.env.PORT || 3000;

const iniciarServidor = async () => {
  try {
    await prisma.$connect();

    console.log("Conexão com o MySQL estabelecida com sucesso!");

    app.listen(PORT, () => {
      console.log(`Servidor iniciado em http://localhost:${PORT}`);
    });
  } catch (error) {
    console.error("Erro ao iniciar a aplicação:", error);
    await prisma.$disconnect();
    process.exit(1);
  }
};

iniciarServidor();

// Encerrar a conexão corretamente
process.on("SIGINT", async () => {
  await prisma.$disconnect();
  process.exit(0);
});

process.on("SIGTERM", async () => {
  await prisma.$disconnect();
  process.exit(0);
});
