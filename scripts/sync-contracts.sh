#!/usr/bin/env bash
set -euo pipefail

# Sync TypeScript contracts from the committed OpenAPI specification
# (or pass --live to fetch from a running Spring Boot backend on :8080).
if [[ "${1:-}" == "--live" ]]; then
  curl -fsSL http://localhost:8080/v3/api-docs -o contracts/openapi.json
fi

npx --prefix frontend openapi-typescript contracts/openapi.json -o frontend/src/lib/openapi.d.ts
