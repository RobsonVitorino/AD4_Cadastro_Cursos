# Cadastro de Cursos com Node.js, Express e SQLite

Projeto de uma API RESTful para cadastro de cursos, com front-end em HTML, CSS e JavaScript puro consumindo os dados de um banco SQLite.

## Tecnologias usadas

- Node.js
- Express
- SQLite
- sqlite3
- CORS
- HTML, CSS e JavaScript puro

## Como rodar o projeto

1. Instale as dependencias:

```bash
npm install
```

2. Inicie o servidor:

```bash
npm start
```

3. Acesse a aplicacao no navegador:

```text
http://localhost:3000
```

Ao iniciar o servidor, o arquivo `database.sqlite` sera criado automaticamente na raiz do projeto. A tabela `cursos` tambem sera criada automaticamente caso ainda nao exista.

## Interface

![Tela de cadastro de cursos](docs/images/interface.png)

## Estrutura principal

```text
.
+-- config/
|   +-- database.js
+-- controllers/
|   +-- cursosController.js
+-- public/
|   +-- index.html
|   +-- script.js
|   +-- style.css
+-- routes/
|   +-- cursos.js
|   +-- index.js
+-- index.js
+-- package.json
+-- README.md
```

## Rotas da API

### Listar cursos

```http
GET /cursos
```

### Buscar curso por ID

```http
GET /cursos/:id
```

### Criar curso

```http
POST /cursos
```

Exemplo de corpo da requisicao:

```json
{
  "nome": "Tecnologia em Sistemas para Internet",
  "sigla": "TSI",
  "descricao": "Curso focado no desenvolvimento de aplicacoes web e mobile.",
  "id_coordenador": 1
}
```

### Atualizar curso

```http
PUT /cursos/:id
```

Exemplo de corpo da requisicao:

```json
{
  "nome": "Tecnologia em Sistemas para Internet",
  "sigla": "TSI",
  "descricao": "Descricao atualizada do curso.",
  "id_coordenador": 2
}
```

### Excluir curso

```http
DELETE /cursos/:id
```

## Banco de dados

A tabela `cursos` possui a seguinte estrutura:

```sql
CREATE TABLE IF NOT EXISTS cursos (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    nome TEXT NOT NULL,
    sigla TEXT NOT NULL,
    descricao TEXT NOT NULL,
    id_coordenador INTEGER NOT NULL
);
```
