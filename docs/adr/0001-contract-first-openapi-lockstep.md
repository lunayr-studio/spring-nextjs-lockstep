# ADR 0001: Contract-First OpenAPI Lockstep Between Spring Boot and Next.js

- **Status:** Accepted
- **Date:** 2026-12-29

## Context

In polyglot full-stack systems (Java/Spring Boot backend + TypeScript/Next.js frontend), hand-maintained DTOs on both sides inevitably drift. Enum additions, field renames, or nullability changes often compile cleanly on each side independently and only fail at runtime in production.

## Decision

1. **Single Source of Truth:** The Spring Boot API defines request/response contracts (`CreateProjectRequest`, `ProjectResponse`, `ProjectStatus`) and publishes the OpenAPI 3 specification at `/v3/api-docs`, tracked in `contracts/openapi.json`.
2. **Generated TypeScript Types:** `frontend/src/lib/openapi.d.ts` is generated from `contracts/openapi.json` via `openapi-typescript`. Hand-written domain code imports stable aliases from `frontend/src/lib/api-types.ts`.
3. **CI Drift Gate:** GitHub Actions regenerates `frontend/src/lib/openapi.d.ts` from `contracts/openapi.json` and runs `git diff --exit-code` so stale frontend types fail the pull request immediately.

## Consequences

- Zero manual duplication of API DTOs in TypeScript.
- Breaking backend contract changes surface as TypeScript compiler errors during CI instead of silent runtime failures.
