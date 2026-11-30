# ADR 0005 — Separate Railway services for frontend and backend

Status: Accepted · Date: 2026-11-30 · Supersedes the hosting part of ADR 0001 and the deploy rule of ADR 0004

## Decision
- One Railway project, two environments: `dev` (branch `dev`) and `production` (branch `main`).
- Each environment has two services. `frontend` is Caddy: it serves `frontend/` and proxies `/api/*` and `/health`. `backend` is FastAPI, reachable only on Railway's private network.
- A push to a connected branch deploys automatically after GitHub Actions passes. Production no longer has a separate manual approval step: merging to `main` is the approval.
- Configuration lives in `.railway/railway.ts`. `railway.json` stops being read on 2026-12-01 and was removed.
- Locally, FastAPI still serves `frontend/`, so the development workflow is unchanged.

## Consequences
+ Same origin for the browser: no CORS and no frontend code change.
+ Frontend and backend build and deploy independently.
− Two services per environment to pay for and monitor.
− Every backend route the browser needs must be under `/api/` (or be added to `Caddyfile`).
