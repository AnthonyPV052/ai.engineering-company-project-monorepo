# Brasaland Digital — AI-Powered Restaurant Operations Platform

[![4Geeks Academy](https://img.shields.io/badge/4Geeks-Academy-blue)](https://4geeksacademy.com)
[![AI Engineering](https://img.shields.io/badge/track-AI%20Engineering-green)](https://4geeksacademy.com/es/programas-de-carrera/ingenieria-ia)
[![Next.js](https://img.shields.io/badge/Next.js-16-purple)](https://nextjs.org)
[![FastAPI](https://img.shields.io/badge/FastAPI-0.111-009485)](https://fastapi.tiangolo.com)
[![Python](https://img.shields.io/badge/Python-3.12-blue)](https://python.org)
[![TypeScript](https://img.shields.io/badge/TypeScript-5-blue)](https://typescriptlang.org)

> **A monorepo for the Brasaland Digital transformation** — an end-to-end AI Engineering portfolio project built during the [4Geeks Academy AI Engineering Career Program](https://4geeksacademy.com/es/programas-de-carrera/ingenieria-ia).

---

## 📖 Table of Contents

- [Overview](#-overview)
- [The Problem](#-the-problem)
- [The Solution](#-the-solution)
- [Tech Stack](#-tech-stack)
- [Architecture Overview](#-architecture-overview)
- [Repository Structure](#-repository-structure)
- [Quick Start](#-quick-start)
- [Visual Demos](#-visual-demos)
- [Milestones & Roadmap](#-milestones--roadmap)
- [Future Improvements](#-future-improvements)
- [Documentation](#-documentation)
- [License](#-license)

---

## 🏢 Overview

**Brasaland Digital** is a comprehensive internal platform built for [Brasaland](https://4geeksacademy.com), a 14-location restaurant chain operating across Colombia and Florida (USA). The project transforms a business that relied on WhatsApp orders, paper reports, and scattered spreadsheets into a modern, data-driven operation powered by AI agents, RAG pipelines, real-time dashboards, and automated workflows.

This repository is the full monorepo — a professional portfolio piece demonstrating end-to-end AI Engineering skills across the full stack: from static web pages to semantic search, from REST APIs to agentic memory systems, from data pipelines to real-time telemetry.

---

## 🔍 The Problem

Brasaland is a profitable restaurant chain, but it was operating with tools designed for a single restaurant:

- ❌ **No centralized visibility** — Felipe (Operations Director) couldn't see real-time sales or stock levels across 14 locations.
- ❌ **WhatsApp procurement** — Ingredient orders placed via phone, causing oversupply in some locations and stockouts in others.
- ❌ **Paper shift reports** — Employee reports filled in notebooks and sent weekly.
- ❌ **Outdated web presence** — A static site with no digital loyalty program, no customer analytics.
- ❌ **Tribal knowledge** — Critical operational patterns lived in people's heads, not in any system.

> **"We need the tools, systems, and automations that let Brasaland operate like a modern company — without losing the soul of what it has always been."** — Mariana Restrepo, CEO

---

## ✅ The Solution

A fully integrated platform built incrementally across 11 milestones:

| Area | What was built |
|------|----------------|
| 🌐 **Web Presence** | Corporate website with SEO, application form, and supplier directory UI |
| 🔐 **Auth & Profiles** | JWT-based authentication, user profiles, password recovery via Resend |
| ⚙️ **Backend API** | FastAPI monolith with incident management, supplier CRUD, RAG queries, memory system |
| 📊 **Telemetry Pipeline** | Data processing pipeline for KPIs (cost, waste, stock-outs) with weekly reporting |
| 🧠 **RAG System** | Semantic knowledge base over company docs (menus, allergens, waste protocols) with Qdrant vector store |
| 🤖 **Agentic AI** | Intelligent support agent with memory system (propose → approve → persist), session management |
| 🔄 **Workflows** | Celery async task orchestration, nightly export jobs, Redis-backed queues |
| 📈 **Dashboards** | real-time and weekly operation dashboards (Next.js) |
| 🛡️ **Security** | OWASP-aligned protections, prompt injection safeguards, rate limiting, NIST AI RMF audit |

---

## 🛠 Tech Stack

### Backend
| Technology | Purpose |
|------------|---------|
| **Python 3.12** | Core language |
| **FastAPI** | REST API framework |
| **PostgreSQL + pgvector** | Primary database + vector search for agent memories |
| **Qdrant** | Vector store for curated RAG knowledge base |
| **Redis** | Caching, Celery broker, rate limiting |
| **Celery + Flower** | Async task queue and monitoring |
| **TinyDB** | Lightweight embedded DB (supplier directory MVP) |
| **Pydantic** | Data validation & serialization |

### Frontend
| Technology | Purpose |
|------------|---------|
| **Next.js 16 + React 19** | Website and backoffice portal |
| **TypeScript 5** | Type-safe development |
| **Tailwind CSS 4** | Utility-first styling |
| **Tailwind UI** | Component library |

### AI & Infrastructure
| Technology | Purpose |
|------------|---------|
| **LangChain / Agent Graph** | Agent orchestration and routing |
| **Qdrant + pgvector** | Hybrid semantic retrieval |
| **LLM Gateway** | Configurable model routing (OpenRouter, etc.) |
| **Docker Compose** | Containerized services (API, worker, Redis, Qdrant) |
| **PostgreSQL + Supabase** | Cloud database with vector extension |

---

## 🧱 Architecture Overview

```text
┌─────────────────────────────────────────────────────────┐
│                      Frontend (Next.js)                  │
│  ┌──────────┐  ┌─────────────┐  ┌───────────────────┐  │
│  │ Website  │  │ Application  │  │ Talent Pipeline   │  │
│  │ (Public) │  │ (Backoffice) │  │ Tracker (Next.js) │  │
│  └──────────┘  └─────────────┘  └───────────────────┘  │
└─────────────────────────────────────────────────────────┘
                           │
                    HTTP / WebSockets
                           ▼
┌─────────────────────────────────────────────────────────┐
│                   Backend API (FastAPI)                   │
│  ┌──────────┐  ┌──────────┐  ┌──────────┐  ┌────────┐  │
│  │ Routes   │  │  Agent   │  │  Memory  │  │  RAG   │  │
│  │ (REST)   │  │  Graph   │  │  System  │  │  Query │  │
│  └──────────┘  └──────────┘  └──────────┘  └────────┘  │
└─────────────────────────────────────────────────────────┘
           │              │              │
           ▼              ▼              ▼
┌──────────┐  ┌──────────────┐  ┌──────────────────┐
│ Qdrant   │  │ PostgreSQL   │  │ Redis             │
│ (Vectors)│  │ + pgvector   │  │ Cache / Queue     │
└──────────┘  └──────────────┘  └──────────────────┘
                           │
                           ▼
┌─────────────────────────────────────────────────────────┐
│              Data Pipeline (Celery + Python)              │
│  ┌──────────┐  ┌──────────┐  ┌──────────┐  ┌────────┐  │
│  │Ingestion │  │Transform │  │  Eval    │  │Export  │  │
│  │ (CSV)    │  │ (KPI)    │  │ (Recall) │  │(Night) │  │
│  └──────────┘  └──────────┘  └──────────┘  └────────┘  │
└─────────────────────────────────────────────────────────┘
```

For detailed architecture documentation, see [docs/architecture/](docs/architecture/).

---

## 📁 Repository Structure

```text
brasaland-digital/
│
├── 📄 README.md                 # ← You are here
├── README.es.md                 # Spanish translation
├── docker-compose.yml           # Service orchestration
├── .gitignore                   # Git ignore rules
├── .env.example                 # Environment template
├── skills-lock.json             # Skill dependency lockfile
│
├── apps/                        # Standalone applications
│   ├── supplier-directory-api/  #   FastAPI + TinyDB supplier management
│   └── talent-pipeline-tracker/ #   Next.js candidate tracking portal
│
├── packages/                    # Shared libraries
│   └── shared/                  #   TypeScript types, data samples, utilities
│
├── services/                    # Backend services
│   ├── api/                     #   FastAPI monolith (main backend)
│   └── reporting/               #   Reporting module
│
├── uis/                         # User interfaces
│   ├── website/                 #   Next.js public website + backoffice
│   └── application/             #   Static HTML/CSS application forms
│
├── data/                        # Data assets & pipelines
│   ├── raw/                     #   Raw CSV source data
│   ├── process/                 #   Processing scripts & artifacts
│   ├── pipelines/               #   RAG, pipeline design, ETL
│   ├── eval/                    #   Evaluation datasets & recall tests
│   ├── results/                 #   Validation/analysis outputs
│   ├── incidents.json           #   Incident dataset
│   ├── profiles.json            #   User profiles data
│   ├── suppliers.json           #   Supplier directory data
│   └── users.json               #   User accounts data
│
├── docs/                        # Documentation
│   ├── architecture/            #   Architecture proposals, memory system design, agents
│   ├── context/                 #   Company briefings, pipeline context
│   ├── reports/                 #   Caching optimization report, NIST AI RMF audit
│   ├── decisions/               #   ADRs (Architecture Decision Records)
│   ├── rag/                     #   RAG system design docs
│   ├── security/                #   OWASP baseline & corrections
│   ├── telemetry/               #   Telemetry & nightly export docs
│   ├── company-knowledge-base/  #   Curated company docs (allergens, menus, etc.)
│   └── serialization-*.md       #   Serialization audit & verification
│
├── agents/                      # AI agent definitions
│   ├── _template/               #   Agent template (base class)
│   └── tools/                   #   Agent tool definitions & docs
│
├── .agents/                     # Agent runtime configuration (hidden)
│   ├── rules/                   #   Agent behavioral rules (security, patterns)
│   └── skills/                  #   Agent skill definitions
│
├── skills/                      # Reusable AI skills
│   ├── _template/               #   Skill template
│   ├── code-review/             #   Code review skill
│   ├── data-analysis/           #   Data analysis skill
│   └── research/                #   Research skill
│
├── mcps/                        # MCP (Model Context Protocol) servers
│   └── brasaland/               #   Brasaland-specific MCP implementations
│
├── workflows/                   # Workflow automation documentation
├── migrations/                  # Database migrations (SQL)
├── scripts/                     # Utility scripts (analysis, seeding, E2E runs)
├── rfp-requests/                # RFP (Request for Proposal) artifacts
├── memory-bank/                 # AI agent working memory (project brief, progress)
├── tests/                       # Python test suite
│
└── shared/                      # Shared cross-repo resources & conventions
```

---

## 🚀 Quick Start

### Prerequisites
- Python 3.11+
- Node.js 22+
- Docker & Docker Compose (recommended)
- Redis (for local development without Docker)

### Option A: Docker (Recommended)

```bash
# 1. Clone and enter
git clone <repo-url>
cd brasaland-digital

# 2. Configure environment
cp .env.example .env
# Edit .env with your credentials (DATABASE_URL, JWT_SECRET_KEY, etc.)

# 3. Start all services
docker compose up -d

# 4. Verify health
curl http://localhost:8020/health
```

### Option B: Local Development

<details>
<summary>Click to expand local setup instructions</summary>

#### Backend API

```bash
cd services/api
uv sync
# Ensure services/api/.env has required credentials

# Start Redis
redis-server --daemonize yes --bind 127.0.0.1 --port 6379
redis-cli ping  # → PONG

# Start Qdrant (vector store)
mkdir -p .local/bin .local/qdrant
curl -L --fail --silent --show-error \
  https://github.com/qdrant/qdrant/releases/download/v1.15.5/qdrant-x86_64-unknown-linux-gnu.tar.gz \
  | tar -xz -C .local/bin
QDRANT__STORAGE__STORAGE_PATH="$PWD/.local/qdrant" \
  .local/bin/qdrant --uri http://127.0.0.1:6333

# Start the API
cd services/api
set -a && . ./.env && set +a
REDIS_URL=redis://127.0.0.1:6379/0 \
QDRANT_URL=http://127.0.0.1:6333 \
  uv run uvicorn main:app --reload --host 127.0.0.1 --port 8020
```

#### Frontend (Website)

```bash
cd uis/website
npm install
npm run dev
# Opens at http://localhost:3000
```

#### Frontend (Talent Pipeline Tracker)

```bash
cd apps/talent-pipeline-tracker
npm install
npm run dev
# Opens at http://localhost:3001
```

</details>

### Verify the API

```bash
curl http://localhost:8020/health
# → {"status":"ok","version":"0.1.0"}

# Query the knowledge base
curl -X POST http://localhost:8020/knowledge/query \
  -H 'Content-Type: application/json' \
  -d '{"question":"¿Cuál es el protocolo de alérgenos?"}'
```

---

## 📸 Visual Demos

### 🖼️ Screenshots

> **[PENDING: Insert screenshot of Brasaland corporate website — homepage hero section]**
>
> **[PENDING: Insert screenshot of Backoffice dashboard showing incident summary and KPIs]**
>
> **[PENDING: Insert screenshot of Supplier Directory management interface]**
>
> **[PENDING: Insert screenshot of Agent Memory conversation — proposal/approval flow]**
>
> **[PENDING: Insert screenshot of RAG Knowledge Base query interface]**

### 🎥 GIF Demonstrations

> **[PENDING: Insert GIF demonstrating website navigation — homepage → menu → suppliers → backoffice login]**
>
> **[PENDING: Insert GIF showing incident creation, filtering, and status updates]**
>
> **[PENDING: Insert GIF of RAG query — asking about allergens and receiving context-aware answer]**
>
> **[PENDING: Insert GIF of agent memory cycle — asking a question, agent proposes saving, user approves]**

### 🎬 Video Demo

> **[PENDING: Insert link to full walkthrough video (YouTube/Loom) covering the entire platform end-to-end]**

---

## 🗺 Milestones & Roadmap

| # | Milestone | Focus Area | Key Deliverables | Status |
|---|-----------|------------|-------------------|--------|
| 0 | Prework | Environment setup | Dev environment, API keys | ✅ |
| 1 | **Web** | Corporate site + forms | Static website, SEO, application form | ✅ |
| 2 | **Programming** | Business logic | Scoring algorithms, calculations | ✅ |
| 3 | AI-driven UI | AI-generated interfaces | Dynamic UI components | ✅ |
| 4 | **Next.js** | Portals | Backoffice, loyalty app, operations UI | ✅ |
| 5 | **Backend** | Central API | FastAPI: incidents, suppliers, auth, profiles | ✅ |
| 6 | **Telemetry** | Data pipeline | KPI pipeline, dashboards, nightly export | ✅ |
| 7 | **RAG & Memory** | Semantic search | Qdrant knowledge base, agent memory system | ✅ |
| 8 | **Agents** | Intelligent agents | Support agent with propose/approve workflow | ✅ |
| 9 | **Workflows** | Automations | Celery tasks, n8n integration docs | ✅ |
| 10 | **Real-time** | Live data | SSE notifications, live dashboards | ✅ |

---

## 🔮 Future Improvements

- **Multi-agent orchestration** — Route complex queries across specialized agents (incidents, suppliers, training).
- **Agentic RAG** — Self-improving knowledge base where the agent proposes doc updates from conversations.
- **Real-time WebSocket dashboards** — Live ingredient stock levels, order status across all 14 locations.
- **Predictive analytics** — ML models for demand forecasting, waste prediction, optimal pricing.
- **Mobile-first PWA** — Progressive web app for location managers on tablets in kitchens.
- **CI/CD pipeline** — GitHub Actions for automated testing, linting, and deployment.
- **Observability stack** — Prometheus + Grafana for service-level metrics and agent tracing.
- **Expanded MCP servers** — More MCP integrations for external tools (inventory systems, payroll).

---

## 📚 Documentation

| Document | Description |
|----------|-------------|
| [Architecture Overview](docs/architecture/) | System design, memory architecture, agent overview |
| [Context Briefings](docs/context/) | Company profile, pipeline context, incident manager spec |
| [Setup Guide](docs/README.md) | Development environment setup details |
| [NIST AI RMF Audit](docs/reports/nist-ai-rmf-report.md) | AI risk management framework assessment |
| [Caching Report](docs/reports/caching-report.md) | Frontend performance optimization analysis |
| [Architecture Decisions](docs/decisions/) | ADRs (company selection, pending decisions) |
| [RAG Design](docs/rag/rag-design.md) | Semantic retrieval system design |
| [Security](docs/security/) | OWASP baseline, security corrections |
| [Serialization Audit](docs/serialization-audit.md) | Data serialization verification |

---

## 📄 License

This project is created for educational purposes as part of the 4Geeks Academy AI Engineering Career Program. All company contexts (Brasaland, TrackFlow, Nexova) are fictional scenarios designed for learning.

---

<p align="center">
  <sub>Built with ❤️ as part of the <a href="https://4geeksacademy.com">4Geeks Academy</a> AI Engineering program</sub>
</p>

This template was built as part of the 4Geeks Academy AI Engineering Career Program by [@marcogonzalo](https://www.linkedin.com/in/marcogonzalo) and [@alezanchezr](https://x.com/alesanchezr) and many other contributors. Find out more about our [AI Engineering Course](https://4geeksacademy.com/en/career-programs/ai-engineering), and [other courses](https://4geeksacademy.com/en/program-comparison).

You can find other templates and resources like this at the [4Geeks Academy GitHub page](https://github.com/4geeksacademy).

_This template is maintained by 4Geeks Academy for the AI Engineering track. For exclusive use in the programme._
