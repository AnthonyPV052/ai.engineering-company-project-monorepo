# Architecture Documentation

This directory contains system architecture documentation for the Brasaland Digital platform.

## Contents

| File | Description |
|------|-------------|
| [memory-architecture.md](memory-architecture.md) | Agent persistent memory system — PostgreSQL + pgvector design, write/read contracts, approval workflow, and audit trail |
| [agents-overview.md](agents-overview.md) | Overview of AI agent patterns, routing logic, and tool definitions used across the platform |

## Key Architecture Decisions

1. **Monorepo structure** — All applications, services, packages, and documentation live in a single repository for ease of development, shared types, and CI simplicity.
2. **FastAPI monolith with modular routes** — The backend API is a single service with clear route separation (incidents, suppliers, users, knowledge, agents, memory) rather than microservices, appropriate for the platform's scale.
3. **Hybrid vector storage** — Qdrant for curated, read-only RAG knowledge base; PostgreSQL + pgvector for agent memories (which require transactions, audit trails, and approval workflows).
4. **Agent memory as propose/approve cycle** — The agent never writes directly to long-term memory. It proposes facts, users approve/reject, and only approved facts are persisted. This prevents hallucination pollution of the knowledge base.
5. **Next.js + TypeScript for frontends** — Shared types via `@repo/shared` package, consumed via tsconfig path aliases.

## Related Documents

- [RAG Design](../rag/rag-design.md) — Semantic retrieval system architecture
- [NIST AI RMF Report](../reports/nist-ai-rmf-report.md) — AI risk management framework assessment
- [Security Baseline](../security/OWASP-TOP10-2025-BASELINE.md) — OWASP security posture