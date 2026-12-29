# spring-nextjs-lockstep

Production-oriented B2B SaaS starter pairing **Java 21 / Spring Boot 3** (Clean Architecture, Virtual Threads, PostgreSQL 16, Flyway, OpenAPI 3, RFC 7807 Problem Details) with **Next.js 15 / TypeScript** via contract-first type generation (`openapi-typescript`) and an automated **CI contract-drift gate**.

---

## Why This Matters

In polyglot stacks, backend Java DTOs and frontend TypeScript interfaces drift silently: an enum value is added or a field becomes nullable, both sides compile independently, and production breaks at runtime.

```mermaid
flowchart LR
  A["Spring Boot DTOs (Java 21)"] -->|"springdoc-openapi (/v3/api-docs)"| B["contracts/openapi.json"]
  B -->|"./scripts/sync-contracts.sh"| C["frontend/src/lib/openapi.d.ts"]
  C -->|"npm run typecheck & npm test"| D["Next.js 15 App"]
  B -->|"GitHub Actions: git diff --exit-code"| E["CI Contract-Drift Gate"]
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

## LUNAYR Reference Stack

| Repository | Purpose | Stack |
|---|---|---|
| [`spring-nextjs-lockstep`](https://github.com/lunayr-studio/spring-nextjs-lockstep) | Contract-first SaaS with CI drift gate | Java 21, Spring Boot 3, Next.js 15 |
| [`angular-spring-enterprise-starter`](https://github.com/lunayr-studio/angular-spring-enterprise-starter) | Enterprise B2B portals &amp; ERPs | Java 21, Spring Boot 3, Angular 19 |
| [`async-llm-worker-kit`](https://github.com/lunayr-studio/async-llm-worker-kit) | Async AI workers with Pydantic fallbacks | Python, FastAPI, Redis |
| [`playwright-release-gate`](https://github.com/lunayr-studio/playwright-release-gate) | Pre-deploy visual, SEO &amp; a11y CI gate | TypeScript, Playwright, GitHub Actions |
