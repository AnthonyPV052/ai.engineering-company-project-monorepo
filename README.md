# Brasaland Digital — Applied AI for Restaurant Operations

[![Applied AI](https://img.shields.io/badge/focus-Applied%20AI-green)](https://4geeksacademy.com/es/programas-de-carrera/ingenieria-ia)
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
- [Applied AI Capabilities](#-applied-ai-capabilities)
- [Tech Stack](#-tech-stack)
- [Architecture Overview](#-architecture-overview)
- [Repository Structure](#-repository-structure)
- [Quick Start](#-quick-start)
- [Visual Demos](#-visual-demos)
- [Documentation](#-documentation)

---

## 🏢 Overview

**Brasaland Digital** is an Applied AI operations platform built for [Brasaland](https://4geeksacademy.com), a 14-location restaurant chain across Colombia and Florida (USA). It applies MCP, RAG, AI agents, and automated document workflows to reduce operational friction: staff can retrieve institutional knowledge, connected clients can operate business systems through tools, and RFP requests can be transformed into traceable proposals.

This monorepo demonstrates how Applied AI moves from prototype to production. The core portfolio capabilities are an authenticated MCP server for incidents and inventory, retrieval-augmented generation over company knowledge, and a multi-stage RFP intake and response pipeline with structured checkpoints, evaluation, and human approval.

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
| 🔌 **MCP Integration** | Authenticated MCP tools for incidents and inventory, enabling agents and external clients to operate business APIs securely |
| 🧠 **RAG System** | Retrieval over company knowledge (menus, allergens, waste protocols) with Qdrant, configurable embeddings, answer generation, and recall evaluation |
| 📄 **RFP Automation** | PDF intake, classification, structured extraction, response generation, department arbitration, checkpoints, and CEO approval |
| 🤖 **Agentic AI** | LangGraph support agent with tool routing, persistent memory, proposal approval, session management, and audit trails |
| ⚙️ **Applied AI Backend** | FastAPI services that combine REST APIs, RAG queries, MCP tools, agent memory, and workflow orchestration |
| 📊 **Telemetry Pipeline** | Python/Pandas and Celery pipelines transforming operational events into weekly KPIs |
| 🌐 **Product Surfaces** | Corporate website, backoffice portal, supplier directory, and talent tracker consuming the platform |
| 🔐 **Security** | OAuth-style MCP scopes, JWT authentication, prompt-injection safeguards, rate limiting, OWASP and NIST AI RMF controls |

---

## 🧩 Applied AI Capabilities

### 1. MCP: Agents can safely act on business systems

The repository includes an independent **Model Context Protocol (MCP) server** that exposes authenticated tools for incident management and inventory operations. It uses resource discovery, tool schemas, and scoped permissions (`incidents:read`, `incidents:write`, `inventory:read`) so AI clients interact with the platform through controlled capabilities instead of raw HTTP calls.

**Implemented tools:** incident creation, status updates, incident retrieval/listing, product lookup, and inventory order visibility.

### 2. RAG: Answers grounded in Brasaland knowledge

The RAG pipeline retrieves from a curated Qdrant collection and combines relevant company context with configurable generation models. It supports operational questions about menus and allergens, waste protocols, and internal knowledge, while preserving the separation between embedding and generation configuration.

**Key patterns:** semantic retrieval, metadata filtering, score thresholds, serializable retrieval payloads, recall evaluation datasets, and isolated RAG pipelines for service and portfolio use.

### 3. RFP Intake: From PDF to governed response

The RFP pipeline automates the journey from an incoming PDF to a traceable proposal. It ingests and converts documents, classifies requests, extracts structured requirements, generates department-specific responses, records arbitration decisions, persists checkpoints, and routes the final document through approval.

**Pipeline stages:** PDF intake → classification/extraction → response generation → department arbitration → checkpoint persistence → final approval and traceability.

> These three capabilities show the complete Applied AI loop: **connect knowledge and systems, reason over business context, then automate a governed action**.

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
| **LangGraph** | Agent orchestration and routing |
| **Model Context Protocol (MCP)** | Authenticated tool exposure for agent and external-client integration |
| **RAG / Qdrant** | Semantic retrieval over curated company knowledge |
| **RFP Pipeline** | PDF conversion, classification, generation, arbitration, checkpoints, and approval |
| **pgvector** | Vector memory for persistent agent context |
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
│  │ REST     │  │ MCP      │  │  RAG     │  │ RFP    │  │
│  │ Routes   │  │ Tools    │  │  Query   │  │ Graph  │  │
│  └────┬─────┘  └────┬─────┘  └────┬─────┘  └───┬────┘  │
│       └─────────────┴─────────────┴────────────┘       │
│                    Agent + Memory Graph                 │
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
│              Automation & Data Pipelines                 │
│  ┌──────────┐  ┌──────────┐  ┌──────────┐  ┌────────┐  │
│  │ RFP PDF  │  │ RAG Eval │  │Telemetry │  │ Celery │  │
│  │ Intake   │  │ (Recall) │  │  KPIs    │  │Jobs    │  │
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
git clone https://github.com/AnthonyPV052/ai.engineering-company-project-monorepo
cd ai.engineering-company-project-monorepo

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
![Panel de operaciones](docs/assets/backoffice-dashboard.webp)
### GIF
![Consulta RAG](docs/assets/rag-query.gif)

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


