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
- Listagem exclusiva de bebidas disponíveis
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

Execução da versão compilada:

```bash
npm start
```

## Endpoints principais

| Método | Endpoint | Descrição |
|---|---|---|
| GET | /bebidas | Lista bebidas com filtros e paginação |
| GET | /bebidas/disponiveis | Lista somente bebidas disponíveis |
| GET | /bebidas/:id | Busca bebida por identificador |
| POST | /bebidas | Cadastra uma bebida |
| PUT | /bebidas/:id | Substitui uma bebida |
| PATCH | /bebidas/:id | Atualiza parcialmente uma bebida |
| DELETE | /bebidas/:id | Remove uma bebida |

### Filtros da listagem

A rota `GET /bebidas` permite utilizar os seguintes parâmetros:

- `busca`: pesquisa pelo nome.
- `tamanhoMl`: filtra pelo tamanho.
- `precoMin` e `precoMax`: definem a faixa de preço.
- `disponivel`: filtra pela disponibilidade.
- `ordem`: campo de ordenação (`nome`, `tamanhoMl` ou `preco`).
- `direcao`: direção da ordenação (`asc` ou `desc`).
- `pagina`: número da página.
- `limite`: quantidade de registros por página, com máximo de 100.

A resposta da listagem contém `dados`, `total`, `pagina` e `limite`.

## Regras de negócio

| Regra | Status HTTP |
|---|---|
| O preço da bebida deve ser maior que zero. | 422 |
| Não é permitido cadastrar bebidas com nomes duplicados. | 409 |
| Uma bebida disponível não pode ser removida. É necessário desativá-la primeiro. | 409 |
| O tamanho da bebida deve ser 200, 300 ou 500 ml. | 422 |

## Códigos HTTP utilizados

- `200`: operação realizada com sucesso.
- `201`: bebida cadastrada com sucesso.
- `204`: bebida removida com sucesso, sem conteúdo na resposta.
- `400`: requisição com dados inválidos.
- `404`: recurso ou rota não encontrada.
- `405`: método HTTP não permitido.
- `409`: conflito com uma regra de negócio.
- `415`: tipo de conteúdo não suportado.
- `422`: entidade recebida viola uma regra de validação.

## Testes com Postman

A coleção e o ambiente utilizados nos testes estão disponíveis na pasta `postman/`:

- `API de Cafeteria.postman_collection.json`
- `Local.postman_environment.json`

Para executar os testes:

1. Importe a Collection e o Environment no Postman.
2. Selecione o ambiente `Local`.
3. Inicie o servidor e confirme que o banco está populado.
4. Abra a coleção `API Cafeteria`.
5. Execute os testes utilizando o Collection Runner.

A variável `ultimo_id` é utilizada para compartilhar o identificador da bebida cadastrada entre as requisições.

## Documentação

Com o servidor em execução, acesse:

http://localhost:3000/docs

## Autor

Henrique Cezana Sandre

Desenvolvido como trabalho acadêmico da disciplina Desenvolvimento Backend II.