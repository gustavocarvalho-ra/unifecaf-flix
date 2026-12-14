
# 🎬 UniFECAF Flix — API de Filmes

API REST desenvolvida como parte de um estudo de caso acadêmico da UniFECAF. O projeto tem como objetivo disponibilizar informações sobre filmes, permitindo listar registros, consultar filmes específicos e realizar pesquisas por nome ou sinopse.

A aplicação foi desenvolvida utilizando Node.js, Express, MySQL e Prisma ORM, seguindo o padrão de arquitetura MVC.

## 📌 Funcionalidades

- Listar todos os filmes cadastrados.
- Buscar um filme específico pelo seu ID.
- Filtrar filmes pelo nome ou por palavras presentes na sinopse.
- Validar os parâmetros recebidos nas requisições.
- Retornar respostas HTTP adequadas para cada situação.
- Integrar a aplicação com um banco de dados MySQL utilizando Prisma ORM.

## 🚀 Tecnologias utilizadas

- **Node.js:** ambiente de execução JavaScript.
- **Express:** framework para criação da API REST.
- **MySQL:** banco de dados relacional.
- **Prisma ORM:** ferramenta de comunicação entre a aplicação e o banco de dados.
- **JavaScript:** linguagem utilizada no desenvolvimento.
- **Zod:** biblioteca utilizada para validação de dados.
- **CORS:** configuração de acesso entre diferentes origens.
- **Postman:** ferramenta utilizada para testar os endpoints.

## 📁 Estrutura do projeto

```text
unifecaf-flix/
├── docs/
│   └── prints/
│       ├── listar-filmes.png
│       ├── buscar-filme-id.png
│       ├── filtrar-filmes.png
│       ├── filme-nao-encontrado-404.png
│       ├── id-invalido-400.png
│       └── filtro-sem-parametro-400.png
├── prisma/
│   └── schema.prisma
├── src/
│   ├── config/
│   │   └── database.js
│   ├── controllers/
│   │   └── filmeController.js
│   ├── middlewares/
│   │   └── errorHandler.js
│   ├── models/
│   │   └── filmeModel.js
│   ├── routes/
│   │   └── filmeRoutes.js
│   ├── app.js
│   └── server.js
├── .env
├── package.json
└── prisma.config.ts
```

## 🗄️ Banco de dados

O projeto utiliza o MySQL com um banco de dados chamado `unifecafflix` e uma tabela chamada `tbl_filmesflix`.

A tabela armazena as seguintes informações:

| Campo | Tipo | Descrição |
|---|---|---|
| id | INT | Identificador único do filme |
| nome | VARCHAR(100) | Nome do filme |
| sinopse | TEXT | Sinopse do filme |
| diretor | VARCHAR(100) | Diretor responsável |
| lancamento | DATE | Data de lançamento |

Foram cadastrados 50 registros para realização dos testes e consultas da API.

### Configuração do banco

Antes de iniciar a aplicação, crie o banco de dados MySQL:

```sql
CREATE DATABASE unifecafflix;
```

Execute também o script SQL de criação da tabela e inserção dos registros disponibilizado junto ao projeto, caso esteja incluído no repositório.

## ⚙️ Instalação e configuração

### 1. Clone o repositório

```bash
git clone https://github.com/gustavocarvalho-ra/unifecaf-flix.git
```

### 2. Acesse a pasta do projeto

```bash
cd unifecaf-flix
```

### 3. Instale as dependências

```bash
npm install
```

### 4. Configure as variáveis de ambiente

Crie um arquivo `.env` na raiz do projeto:

```env
DATABASE_URL="mysql://root:SUA_SENHA@localhost:3306/unifecafflix"
PORT=3000
```

Substitua `SUA_SENHA` pela senha configurada no seu MySQL.


### 5. Gere o Prisma Client

```bash
npx prisma generate
```

### 6. Inicie a aplicação

Modo desenvolvimento:

```bash
npm run dev
```

Modo produção:

```bash
npm start
```

Após iniciar o servidor, a API estará disponível em:

```text
http://localhost:3000
```

## 🔗 Endpoints disponíveis

A API utiliza o prefixo:

```text
/v1/controle-filmes
```

### 1. Listar todos os filmes

**Método:** `GET`

**Rota:**

```http
GET /v1/controle-filmes/filme
```

Retorna todos os filmes cadastrados no banco de dados.

**Exemplo de resposta:**

```json
{
  "sucesso": true,
  "quantidade": 50,
  "filmes": [
    {
      "id": 1,
      "nome": "Nome do filme",
      "sinopse": "Sinopse do filme",
      "diretor": "Nome do diretor",
      "lancamento": "2000-01-01T00:00:00.000Z"
    }
  ]
}
```

**Teste no Postman:**

<img width="723" height="591" alt="total" src="https://github.com/user-attachments/assets/844ea6f3-6db4-4b16-9819-e7c076eb16e4" />


### 2. Buscar filme por ID

**Método:** `GET`

**Rota:**

```http
GET /v1/controle-filmes/filme/:id
```

Permite consultar um filme específico utilizando seu identificador.

**Exemplo:**

```http
GET /v1/controle-filmes/filme/1
```

**Teste no Postman:**

<img width="727" height="305" alt="porId" src="https://github.com/user-attachments/assets/3d01c29a-3152-45b7-8d65-37f4e6a8bd13" />


### 3. Filtrar filmes por nome ou sinopse

**Método:** `GET`

**Rota:**

```http
GET /v1/controle-filmes/filtro/filme?nome=termo
```

Permite pesquisar filmes utilizando o nome ou palavras presentes na sinopse.

**Exemplo:**

```http
GET /v1/controle-filmes/filtro/filme?nome=Toy
```

**Teste no Postman:**

<img width="729" height="304" alt="porNome" src="https://github.com/user-attachments/assets/1dbef7e0-574a-40cf-917e-7d2ddf025c89" />


## ⚠️ Validações e tratamento de erros

A API realiza validações para evitar requisições inválidas e retorna códigos HTTP de acordo com o resultado da operação.

| Código HTTP | Descrição |
|---|---|
| 200 | Requisição realizada com sucesso |
| 400 | Parâmetros inválidos ou obrigatórios ausentes |
| 404 | Filme ou rota não encontrada |
| 500 | Erro interno no servidor |

### Exemplos de testes de erro

**Filme não encontrado — 404**

<img width="725" height="280" alt="nEncontrado" src="https://github.com/user-attachments/assets/10d3c179-baae-499f-9ff3-26d08e956798" />


**ID inválido — 400**

<img width="725" height="273" alt="idInvalido" src="https://github.com/user-attachments/assets/462ab72b-a776-4e2c-98b7-04d31c59a619" />


**Filtro sem parâmetro — 400**

<img width="730" height="264" alt="semParametro" src="https://github.com/user-attachments/assets/6aa33725-14dd-4c13-a010-fe77facce446" />


## 🧪 Testes da API

Os endpoints foram testados utilizando o Postman, verificando:

- Listagem dos filmes cadastrados.
- Consulta de filmes por ID.
- Pesquisa por nome.
- Pesquisa por palavras presentes na sinopse.
- Consulta de IDs inválidos.
- Consulta de filmes inexistentes.
- Requisições de filtro sem parâmetros obrigatórios.

Os testes confirmaram o funcionamento das rotas e das validações implementadas.

## 🏗️ Arquitetura MVC

O projeto utiliza o padrão MVC (Model-View-Controller), organizando as responsabilidades da aplicação:

- **Model:** responsável pela comunicação com o banco de dados por meio do Prisma ORM.
- **View:** neste projeto, as respostas são disponibilizadas no formato JSON, sem uma interface gráfica.
- **Controller:** responsável por receber as requisições, validar os dados e retornar as respostas.
- **Routes:** responsável por definir os caminhos e direcionar as requisições aos controllers.

Essa organização facilita a manutenção, a leitura e a evolução do código.

## 🎯 Objetivo acadêmico

O desenvolvimento da UniFECAF Flix permitiu aplicar conhecimentos de desenvolvimento back-end, criação de APIs REST, integração com banco de dados relacional, utilização de ORM, organização de código com arquitetura MVC e testes de endpoints.

Projeto desenvolvido como atividade acadêmica da **UniFECAF**, com foco no desenvolvimento back-end utilizando Node.js, Express, MySQL e Prisma ORM.
