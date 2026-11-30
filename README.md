# PetCare — Sistema de Gestão de Pet Shop

Projeto **Programação Web II**, implementado com Node.js, Express, Sequelize, SQLite, HTML, CSS e JavaScript usando `fetch()`.

## Funcionalidades

- CRUD completo de **Clientes**, **Pets** e **Serviços** (criar, listar, buscar por ID, atualizar e excluir).
- Entidade adicional **Agendamentos**, relacionada a cliente, pet e serviço, com endpoints CRUD.
- Banco relacional SQLite com chaves estrangeiras e associações Sequelize.
- Interface responsiva com formulários, listagens dinâmicas, contadores, edição e exclusão.
- Carga inicial demonstrativa feita automaticamente na primeira inicialização.

## Requisitos

- Node.js 18 ou superior e npm.
- Não é necessário instalar um servidor de banco de dados separado: SQLite é um arquivo local.

## Como executar

1. Extraia o ZIP.
2. Abra um terminal na pasta `api`:
   ```bash
   cd api
   npm install
   npm start
   ```
3. Aguarde a mensagem `PetCare API rodando em http://localhost:3000`.
4. Abra `site/index.html` no navegador. Se preferir, use a extensão **Live Server** do VS Code para servir a pasta `site`.
5. O banco `api/petcare.sqlite` e suas tabelas são criados automaticamente. Os dados de demonstração são inseridos se as tabelas estiverem vazias.

> Mantenha o terminal da API aberto enquanto usa o site. O frontend chama a API em `http://localhost:3000/api`.

## Endpoints REST

Para os quatro recursos, `:id` é o identificador numérico do registro.

| Método | Endpoint | Descrição | Resposta esperada |
|---|---|---|---|
| GET | `/api/health` | Verifica se a API está ativa | 200 |
| POST | `/api/clientes` | Cria cliente | 201 |
| GET | `/api/clientes` | Lista clientes | 200 |
| GET | `/api/clientes/:id` | Busca cliente | 200 ou 404 |
| PUT | `/api/clientes/:id` | Atualiza cliente | 200 ou 404 |
| DELETE | `/api/clientes/:id` | Exclui cliente | 200 ou 404 |
| POST/GET | `/api/pets` | Cria/lista pets | 201/200 |
| GET/PUT/DELETE | `/api/pets/:id` | Busca/atualiza/exclui pet | 200 ou 404 |
| POST/GET | `/api/servicos` | Cria/lista serviços | 201/200 |
| GET/PUT/DELETE | `/api/servicos/:id` | Busca/atualiza/exclui serviço | 200 ou 404 |
| POST/GET | `/api/agendamentos` | Cria/lista agendamentos | 201/200 |
| GET/PUT/DELETE | `/api/agendamentos/:id` | Busca/atualiza/exclui agendamento | 200 ou 404 |

### Exemplos de JSON

Cliente:
```json
{"nome":"Ana Silva","email":"ana@email.com","telefone":"(49) 98888-1234"}
```
Pet:
```json
{"nome":"Bob","especie":"Cachorro","raca":"Labrador","idade":4,"clienteId":1}
```
Serviço:
```json
{"nome":"Banho","descricao":"Banho e secagem","preco":45.00,"duracaoMinutos":40}
```
Agendamento:
```json
{"dataHora":"2026-12-10T14:00:00.000Z","status":"Agendado","observacao":"Levar shampoo próprio","clienteId":1,"petId":1,"servicoId":1}
```

## Banco de dados e relacionamentos

- **Clientes 1:N Pets** — um tutor pode ter vários pets.
- **Clientes 1:N Agendamentos** — um tutor pode fazer vários agendamentos.
- **Pets 1:N Agendamentos** — um pet pode ter vários agendamentos.
- **Serviços 1:N Agendamentos** — um serviço pode aparecer em vários agendamentos.

O arquivo `database/banco.sql` documenta a estrutura relacional e contém carga inicial de exemplo. Na execução normal, o Sequelize cria a estrutura em `api/petcare.sqlite` e inclui dados de demonstração.

## Estrutura do projeto

```text
petcare/
├── api/
│   ├── server.js
│   └── src/
│       ├── config/database.js
│       ├── models/          # entidades e associações Sequelize
│       ├── controllers/     # operações CRUD reutilizáveis
│       └── routes/          # endpoints REST
├── site/
│   ├── index.html
│   ├── css/style.css
│   └── js/script.js         # fetch, eventos e renderização dinâmica
├── database/banco.sql
└── README.md
```