
# API de Cafeteria

API RESTful desenvolvida como trabalho final da disciplina Desenvolvimento Backend II, utilizando Node.js, Express, TypeScript, Prisma e MySQL.

## Tecnologias utilizadas

- Node.js
- Express 5
- TypeScript
- Prisma ORM 7
- MySQL
- Swagger / OpenAPI 3.0.3

## Funcionalidades

- Cadastro de bebidas
- Consulta de bebidas
- Busca por identificador e nome
- Atualização completa e parcial
- Remoção de bebidas
- Filtros por tamanho, preço e disponibilidade
- Ordenação e paginação
- Validações e regras de negócio
- Documentação interativa com Swagger

## Requisitos

- Node.js instalado
- MySQL instalado e em execução
- npm

## Instalação

Clone o repositório:

```bash
git clone https://github.com/HenriqueCezana/api-cafeteria.git
```

Entre na pasta:

```bash
cd api-cafeteria
```

Instale as dependências:

```bash
npm install
```

## Configuração do ambiente

Crie um arquivo `.env` na raiz do projeto, utilizando `.env.example` como referência.

Configure as variáveis:

```env
PORTA=3000
NODE_ENV=development
LIMITE_CORPO=10kb
DATABASE_URL="mysql://usuario:senha@localhost:3306/api_cafeteria"
```

Crie o banco de dados `api_cafeteria` no MySQL antes de executar as migrações.

## Banco de dados

Execute as migrações:

```bash
npx prisma migrate deploy
```

Gere o Prisma Client:

```bash
npx prisma generate
```

Popule o banco com os dados iniciais:

```bash
npx prisma db seed
```

## Executando o projeto

Modo desenvolvimento:

```bash
npm run dev
```

Compilação:

```bash
npm run build
```

## Endpoints principais

| Método | Endpoint | Descrição |
|---|---|---|
| GET | /bebidas | Lista bebidas |
| GET | /bebidas/:id | Busca bebida |
| POST | /bebidas | Cadastra bebida |
| PUT | /bebidas/:id | Substitui bebida |
| PATCH | /bebidas/:id | Atualiza bebida |
| DELETE | /bebidas/:id | Remove bebida |

## Documentação

Com o servidor em execução, acesse:

http://localhost:3000/docs

## Autor

Henrique Cezana Sandre

Desenvolvido como trabalho acadêmico da disciplina Desenvolvimento Backend II.
