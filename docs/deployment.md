# Deployment Guide

> **Deployment strategy for Brasaland Digital platform**

---

## Architecture Overview

The platform consists of several deployable units:

| Unit | Type | Deployment Target |
|------|------|-------------------|
| **Backend API** | Python/FastAPI | Docker container (GCP Cloud Run / AWS ECS / Railway) |
| **Celery Worker** | Python/Celery | Docker container (background worker) |
| **Redis** | Cache/Queue | Managed service (Upstash / Redis Cloud / Docker) |
| **Qdrant** | Vector Store | Managed service (Qdrant Cloud / self-hosted) |
| **PostgreSQL + pgvector** | Database | Managed service (Supabase / Neon / AWS RDS) |
| **Website** | Next.js | Vercel / Netlify / Cloudflare Pages |
| **Talent Pipeline Tracker** | Next.js | Vercel / Netlify |

---

## Docker Deployment

### 1. Build Images

```bash
# Backend API
docker build -t brasaland-api -f services/Dockerfile .

# UI Application (if containerized)
docker build -t brasaland-ui -f uis/Dockerfile uis/
```

### 2. Configure Production Environment

Create a production `.env` file with:
- `DATABASE_URL` — Production PostgreSQL with pgvector
- `JWT_SECRET_KEY` — Strong random secret
- `REDIS_URL` — Production Redis with TLS
- `QDRANT_URL` — Production Qdrant endpoint
- `LLM_GATEWAY` / `LLM_API_KEY` — Production LLM gateway
- `CORS_ORIGINS` — Allowed frontend origins
- `ENVIRONMENT=production`

### 3. Deploy Backend (Cloud Run Example)

```bash
# Authenticate
gcloud auth login

# Deploy API
gcloud run deploy \
  --image brasaland-api \
  --service-name brasaland-api \
  --port 8020 \
  --env-vars-file .env.production

# Deploy Worker
gcloud run deploy \
  --image brasaland-api \
  --service-name brasaland-worker \
  --command "celery -A celery_app worker" \
  --env-vars-file .env.production
```

### 4. Deploy Frontends (Vercel)

```bash
# Website
cd uis/website
vercel --prod

# Talent Pipeline Tracker
cd apps/talent-pipeline-tracker
vercel --prod
```

---

## Database Migrations

Apply migrations in order:

```bash
# Migration 001 — Job runs table
psql $DATABASE_URL -f migrations/001_create_job_runs.sql

# Migration 002 — Celery dead letter queue
psql $DATABASE_URL -f migrations/002_celery_dead_letter_queue.sql

# Migration 003 — Agent memory tables (requires pgvector)
psql $DATABASE_URL -f migrations/003_create_agent_memory.sql
```

---

## CI/CD Pipeline (Recommended)

A GitHub Actions workflow could:

1. **Test** — Run Python tests and TypeScript linting on every push
2. **Build** — Build Docker images and Next.js static assets
3. **Deploy** — Push images to container registry, deploy to Cloud Run / Vercel
4. **Migrate** — Run database migrations as part of release workflow

---

## Environment-Specific Configuration

### Development
```bash
ENVIRONMENT=development
LOG_LEVEL=DEBUG
CORS_ORIGINS=http://localhost:3000,http://localhost:3001
```

### Staging
```bash
ENVIRONMENT=staging
LOG_LEVEL=INFO
CORS_ORIGINS=https://staging.brasaland.app
```

### Production
```bash
ENVIRONMENT=production
LOG_LEVEL=WARNING
CORS_ORIGINS=https://brasaland.app
RATE_LIMIT_ENABLED=true
```

---

## Monitoring & Observability

- **Health endpoint:** `GET /health` — returns API status, version, and dependency health
- **Celery Flower:** Task monitoring dashboard at port 5555
- **Agent Audit Log:** All agent interactions logged to `memory_audit_log` table
- **Logging:** Structured JSON logging configurable via `LOG_LEVEL`

---

## Security Checklist

Before production deployment, ensure:

- [ ] `JWT_SECRET_KEY` is a strong, unique secret
- [ ] `REDIS_PASSWORD` is set and matches production Redis
- [ ] CORS origins are restricted to known frontend domains
- [ ] Rate limiting is enabled
- [ ] LLM gateway access is scoped and monitored
- [ ] Database credentials are rotated from defaults
- [ ] All `.env` files are in `.gitignore`
- [ ] TLS/SSL is configured for all endpoints
- [ ] Prompt injection protections are active (see `services/api/prompt_injection.py`)