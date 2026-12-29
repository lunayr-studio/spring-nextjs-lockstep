# spring-nextjs-lockstep

Production-oriented B2B SaaS starter pairing **Java 21 / Spring Boot 3** (Clean Architecture, Virtual Threads, PostgreSQL 16, Flyway, OpenAPI 3, RFC 7807 Problem Details) with **Next.js 15 / TypeScript** via contract-first type generation (`openapi-typescript`) and an automated **CI contract-drift gate**.

---

## Why This Matters

In polyglot stacks, backend Java DTOs and frontend TypeScript interfaces drift silently: an enum value is added or a field becomes nullable, both sides compile independently, and production breaks at runtime.

```mermaid
flowchart LR
    A[Spring Boot DTOs & Controllers] --> B[OpenAPI Spec]
    B --> C[Generated TypeScript Types<br/>openapi.d.ts]
    C --> D[Next.js API Client]
    D --> E{CI Drift Check}
    E -- Out of sync --> F[Fail Build]
    E -- In sync --> G[Ready to Merge]
```

## Architecture

- **`backend/`** - Java 21 + Spring Boot 3.4 REST API (`domain`, `application`, `infrastructure`, `api`), Flyway migrations (`V1__init_projects.sql`), `ddl-auto: validate`, Bean Validation, RFC 7807 `problemdetails`, externalized CORS (`WebConfig.java`), Actuator `/actuator/health`, and `springdoc-openapi`.
- **`contracts/`** - Tracked OpenAPI 3 specification (`contracts/openapi.json`) acting as the single contract source of truth.
- **`frontend/`** - Next.js 15 App Router + TypeScript strict mode (`standalone` output), generated `openapi.d.ts` + stable `api-types.ts` re-exports, typed `api-client.ts`, `CreateProjectForm` client component, and contract unit tests (`npm test`).
- **`scripts/sync-contracts.sh`** - Regenerates `frontend/src/lib/openapi.d.ts` from `contracts/openapi.json` (or `--live` from `:8080/v3/api-docs`).
- **`docs/adr/`** - Architecture Decision Records ([ADR 0001](docs/adr/0001-contract-first-openapi-lockstep.md)).
- **`docker-compose.yml`** - Orchestrates PostgreSQL 16 (`pg_isready`) -> Spring Boot API (`/actuator/health`) -> Next.js frontend.

## Quickstart (Docker Compose)

```bash
cp .env.example .env
docker compose up --build
```

- Frontend: `http://localhost:3000`
- Backend API: `http://localhost:8080/api/v1/projects`
- Swagger UI: `http://localhost:8080/swagger-ui.html`
- OpenAPI JSON: `http://localhost:8080/v3/api-docs`
- Healthcheck: `http://localhost:8080/actuator/health`

## Syncing Contracts (Lockstep Workflow)

From the repository root:

```bash
# Regenerate TypeScript types from contracts/openapi.json
./scripts/sync-contracts.sh

# Or pull the live OpenAPI spec from a running backend on :8080 first
./scripts/sync-contracts.sh --live
```

In CI (`.github/workflows/ci.yml`), `contract-drift` runs `./scripts/sync-contracts.sh` and fails via `git diff --exit-code frontend/src/lib/openapi.d.ts` if generated types are out of date.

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
npm test
npm run dev
```

## License

MIT - [LUNAYR Studio](https://lunayr.fr)

## Lunayr Studio Reference Stack

Part of the open-source engineering portfolio maintained by [Lunayr Studio](https://lunayr.fr):

| Repository | Stack | Focus |
| :--- | :--- | :--- |
| [`spring-nextjs-lockstep`](https://github.com/lunayr-studio/spring-nextjs-lockstep) | Java 21 · Spring Boot · Next.js · OpenAPI | Type-safe full-stack contract sync & drift prevention |
| [`angular-spring-enterprise-starter`](https://github.com/lunayr-studio/angular-spring-enterprise-starter) | Java 21 · Spring Boot 3.4 · Angular | Enterprise patterns: RFC 7807 `ProblemDetail`, MDC correlation IDs, HTTP interceptors |
| [`playwright-release-gate`](https://github.com/lunayr-studio/playwright-release-gate) | TypeScript · Playwright · GitHub Actions | Reusable CI release gate for `a11y`, `layout`, `links`, and `seo` |
| [`async-llm-worker-kit`](https://github.com/lunayr-studio/async-llm-worker-kit) | Python · Async Worker · Docker | Queue-backed asynchronous LLM job processing with decoupled API & worker |
