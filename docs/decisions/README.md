# Architecture Decision Records (ADRs)

This directory documents key architectural decisions made during the Brasaland Digital project. ADRs provide a historical record of why certain approaches were chosen, what alternatives were considered, and the implications of each decision.

## How to Use ADRs

Each ADR follows a lightweight template:
- **Title** — A short, descriptive name
- **Status** — Proposed, Accepted, Deprecated, or Superseded
- **Context** — The problem or forces that led to the decision
- **Decision** — The chosen approach
- **Consequences** — Trade-offs, implications, and follow-up tasks

## ADR Index

| # | File | Title | Status |
|---|------|-------|--------|
| 001 | [company-selection.md](company-selection.md) | Company Selection: Why Brasaland | Accepted |
| 002 | [pending.md](pending.md) | Pending Decisions & Technical Debt | Open |

## Decision Record

### 001 — Company Selection: Brasaland
**Status:** Accepted

**Context:** The AI Engineering program required selecting a fictional company scenario (Brasaland, TrackFlow, or Nexova) to build the transversal project around.

**Decision:** Chose Brasaland — a restaurant chain with concrete, relatable operational problems that map naturally to AI/Engineering solutions (supply chain, telemetry, knowledge management, agentic support).

**Consequences:**
- Rich domain with clear pain points (WhatsApp orders, paper reports, no centralized data)
- Natural fit for data pipeline (KPI reporting), RAG (knowledge base), agents (manager support), and real-time (dashboards)
- Spanish/English bilingual context adds realism for LatAm/US operations

### 002 — Pending Decisions
**Status:** Open

See [pending.md](pending.md) for a living list of unresolved decisions, technical debt items, and improvement candidates.