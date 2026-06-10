# Express Microservice Starter

Express microservice starter with an API gateway, a sample user service, and PostgreSQL.

## Structure

```text
services/
  api-gateway/
    src/
      app.js
      config.js
      server.js
  user-service/
    migrations/
      001_create_users.sql
    src/
      app.js
      config.js
      server.js
      db/
      modules/users/
      middlewares/
      utils/
```

## Getting Started

```bash
cp .env.example .env
npm install
npm run db:up
npm run migrate
npm run dev
```

Gateway: `http://localhost:3000`

User service directly: `http://localhost:3001`

PostgreSQL is exposed on `localhost:5433` to avoid conflicts with an existing local Postgres on `5432`.

## Endpoints

Gateway:

- `GET /health`
- `GET /api/users`
- `POST /api/users`
- `GET /api/users/:id`

User service:

- `GET /health`
- `GET /ready`
- `GET /users`
- `POST /users`
- `GET /users/:id`

Create a user:

```bash
curl -X POST http://localhost:3000/api/users \
  -H "Content-Type: application/json" \
  -d '{"email":"dev@example.com","name":"Dev User"}'
```

## Docker

```bash
docker compose up --build
```

The user service runs migrations before it starts in Docker.

## Pattern

- `api-gateway` owns external routing and cross-service proxying.
- `user-service` owns user data, database access, and business rules.
- Controllers handle HTTP.
- Services hold use-case logic.
- Repositories isolate PostgreSQL queries.
- Migrations live with the service that owns the data.
