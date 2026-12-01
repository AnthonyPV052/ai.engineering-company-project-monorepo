# Setup Guide

> **Comprehensive development environment setup for Brasaland Digital**

---

## Prerequisites

- **Python** 3.11 or later
- **Node.js** 22+ (for Next.js frontends)
- **Docker** & **Docker Compose** (optional but recommended for backend services)
- **Redis** 7+ (for local development without Docker)
- **uv** (Python package manager) — `pip install uv` or `curl -LsSf https://astral.sh/uv/install.sh | sh`

---

## 1. Clone the Repository

```bash
git clone <repository-url>
cd brasaland-digital
```

## 2. Environment Variables

Copy the example environment file and fill in the required values:

```bash
cp .env.example .env
```

### Required Variables

| Variable | Description | Where to get it |
|----------|-------------|-----------------|
| `DATABASE_URL` | PostgreSQL connection string (with pgvector) | Supabase or local PostgreSQL |
| `JWT_SECRET_KEY` | Secret key for JWT token signing | Generate with `openssl rand -hex 32` |
| `REDIS_PASSWORD` | Redis password | Set when configuring Redis |
| `LLM_GATEWAY` | LLM API endpoint | Provided by 4Geeks Academy |
| `LLM_API_KEY` | LLM API key | Provided by 4Geeks Academy |

## 3. Start Backend Services

### Option A: Docker (Recommended)

```bash
docker compose up -d
```

This starts:
- **API** at `http://localhost:8020`
- **Celery Worker** (async task processing)
- **Redis** at `localhost:6379`
- **Qdrant** at `http://localhost:6333`

### Option B: Local (without Docker)

See the [README.md Quick Start](../README.md#option-b-local-development) for detailed local setup instructions covering Redis, Qdrant, and the API.

## 4. Start Frontends

### Corporate Website & Backoffice

```bash
cd uis/website
npm install
npm run dev
# → http://localhost:3000
```

### Talent Pipeline Tracker

```bash
cd apps/talent-pipeline-tracker
npm install
npm run dev
# → http://localhost:3001
```

## 5. Seed the Database

```bash
# Seed suppliers
cd services/api
uv run python seed.py

# Seed incidents from CSV
uv run python seed_inventory.py

# Set up Qdrant knowledge base
uv run python -c "from data.pipelines.rag import setup; print(setup())"
```

## 6. Verify Everything

```bash
# Health check
curl http://localhost:8020/health

# Query knowledge base
curl -X POST http://localhost:8020/knowledge/query \
  -H 'Content-Type: application/json' \
  -d '{"question":"¿Cuál es el protocolo de alérgenos?"}'

# List incidents
curl http://localhost:8020/incidents/
```

## 7. Running Tests

```bash
# Backend tests (Python)
cd services/api
uv run pytest

# All tests
cd /workspaces/brasaland-digital
uv run pytest tests/
```

---

## Common Issues

### DNS Resolution in Docker
If the Docker container cannot resolve `LLM_GATEWAY` or Supabase hosts, ensure the container has proper DNS:
- The `docker-compose.yml` uses `network_mode: bridge` for external connectivity
- Check `/etc/resolv.conf` inside the container

### Qdrant Connection
If Qdrant is unreachable from the API container:
1. Verify Qdrant is running: `curl http://localhost:6333/health`
2. In Docker, Qdrant uses `host.docker.internal` — ensure `extra_hosts` is configured correctly

### Redis Password
Redis requires a password. Set `REDIS_PASSWORD` in your `.env` file and configure Redis accordingly:
```bash
redis-server --requirepass <your-password>
```