# Portifolio App

Site de portfólio pessoal construído com **Node.js + Express + MySQL** no backend e **React + Vite + TypeScript** no frontend, tudo orquestrado com **Docker Compose**.

## Arquitetura

Backend em camadas (padrão de mercado):

```
routes  →  controllers  →  services  →  repositories  →  MySQL
```

- **routes** — definição dos endpoints e wrapper de erros assíncronos
- **controllers** — recebem a request e delegam ao serviço
- **services** — regra de negócio e validação (Zod)
- **repositories** — acesso ao banco via pool `mysql2`
- **middlewares** — `errorHandler` centralizado e `asyncHandler`

```
portifolio-app/
├── backend/            # API REST (Express + TypeScript + MySQL)
│   └── src/
│       ├── config/         # variáveis de ambiente
│       ├── database/       # pool, schema.sql, migrate, seed
│       ├── repositories/   # acesso a dados
│       ├── services/       # regra de negócio + validação
│       ├── controllers/    # handlers HTTP
│       ├── routes/         # rotas /api
│       └── middlewares/    # erros e async wrapper
├── frontend/           # SPA React + Vite (servida por nginx em produção)
│   └── src/
│       ├── components/     # Navbar, Hero, Skills, Projects, ...
│       ├── styles/         # design tokens + estilos
│       ├── api.ts          # client HTTP
│       └── App.tsx
├── docker-compose.yml  # db + backend + frontend
└── .env                # configuração do stack
```

## Paleta de cores

`#252422` (fundo) · `#403d39` (superfícies) · `#ccc5b9` (texto secundário) · `#fffcf2` (texto/cards claros) · `#eb5e28` (acento)
Definida como CSS custom properties em `frontend/src/styles/global.css`.

O retrato do hero carrega de `frontend/public/portrait.jpg` (coloque sua foto lá); enquanto o arquivo não existe, aparece um monograma com as iniciais.

## Como rodar

### Com Docker (recomendado)

```bash
cp .env.example .env   # opcional; já existe um .env padrão
docker compose up --build
```

- Frontend: http://localhost:8080
- API: http://localhost:3333/api/health

O backend aplica o schema (migrate) e popula os dados (seed) automaticamente na primeira subida.

### Desenvolvimento local (sem Docker)

Requer um MySQL rodando localmente (ou suba só o banco: `docker compose up db`).

```bash
# Backend
cd backend
npm install
npm run db:seed     # cria tabelas + dados iniciais
npm run dev         # http://localhost:3333

# Frontend (em outro terminal)
cd frontend
npm install
npm run dev         # http://localhost:5173
```

O Vite faz proxy de `/api` para `http://localhost:3333`.

## Endpoints da API

| Método | Rota                  | Descrição                      |
|--------|-----------------------|--------------------------------|
| GET    | `/api/health`         | status da API e do banco       |
| GET    | `/api/profile`        | dados do perfil                |
| GET    | `/api/skills`         | lista de habilidades           |
| GET    | `/api/projects`       | projetos (`?featured=true`)    |
| GET    | `/api/projects/:slug` | projeto por slug               |
| GET    | `/api/experiences`    | histórico profissional         |
| POST   | `/api/contact`        | envia mensagem de contato      |
