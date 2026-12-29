# spring-nextjs-lockstep

Production-oriented B2B SaaS starter pairing **Java 21 / Spring Boot 3** (Clean Architecture, Virtual Threads, PostgreSQL 16, Flyway, OpenAPI 3, RFC 7807 Problem Details) with **Next.js 15 / TypeScript** via contract-first type generation (`openapi-typescript`).

---

## Why Lockstep

Full-stack teams lose velocity when backend DTOs and frontend TypeScript interfaces drift silently. In this template, the Spring Boot API is the single source of truth via `/v3/api-docs`, and the Next.js frontend regenerates strict TypeScript types directly from that OpenAPI contract.

## Architecture

- **`backend/`** - Java 21 + Spring Boot 3.4 REST API organized in clean layers (`domain`, `application`, `infrastructure`, `api`), Flyway migrations (`V1__init_projects.sql`), `ddl-auto: validate`, Bean Validation, RFC 7807 `problemdetails`, externalized CORS (`WebConfig.java`), Actuator `/actuator/health`, and `springdoc-openapi`.
- **`frontend/`** - Next.js 15 App Router + TypeScript strict mode (`standalone` output), decoupled `openapi.d.ts` contract + stable `api-types.ts` re-exports, typed `api-client.ts`, and interactive `CreateProjectForm` client component.
- **`docker-compose.yml`** - Orchestrates PostgreSQL 16 (`pg_isready` healthcheck) -> Spring Boot API (`/actuator/health` healthcheck) -> Next.js frontend.

## Quickstart (Docker Compose)

```bash
docker compose up --build
```

- Frontend: `http://localhost:3000`
- Backend API: `http://localhost:8080/api/v1/projects`
- Swagger UI: `http://localhost:8080/swagger-ui.html`
- OpenAPI JSON: `http://localhost:8080/v3/api-docs`
- Healthcheck: `http://localhost:8080/actuator/health`

## Syncing Frontend Types from Backend OpenAPI

With the backend running on `:8080`:

```bash
cd frontend
npm run sync:api
npm run typecheck
```

`npm run sync:api` updates `src/lib/openapi.d.ts`, while `src/lib/api-types.ts` keeps stable schema exports for the rest of the frontend.

## Local Development (Without Docker)

### Backend

```bash
cd backend
mvn test
mvn spring-boot:run
```

### Frontend

```bash
cd frontend
npm ci
npm run typecheck
npm run dev
```

## Environment Variables

| Service | Variable | Default |
|---|---|---|
| Backend | `SPRING_DATASOURCE_URL` | `jdbc:postgresql://localhost:5432/lockstep` |
| Backend | `SPRING_DATASOURCE_USERNAME` | `lockstep` |
| Backend | `SPRING_DATASOURCE_PASSWORD` | `lockstep_dev_password` |
| Backend | `CORS_ALLOWED_ORIGINS` | `http://localhost:3000` |
| Frontend | `NEXT_PUBLIC_API_BASE_URL` | `http://localhost:8080` |
| Frontend | `INTERNAL_API_BASE_URL` | `http://backend:8080` |

## License

MIT - [LUNAYR Studio](https://lunayr.fr)
