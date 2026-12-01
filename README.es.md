# Brasaland Digital — Plataforma de Operaciones con Inteligencia Artificial

[![4Geeks Academy](https://img.shields.io/badge/4Geeks-Academy-blue)](https://4geeksacademy.com)
[![AI Engineering](https://img.shields.io/badge/track-AI%20Engineering-green)](https://4geeksacademy.com/es/programas-de-carrera/ingenieria-ia)

_Monorepo del proyecto transversal de Ingeniería de IA — 4Geeks Academy._

_Las instrucciones están [disponibles en inglés](./README.md)._

---

## Propósito

**Brasaland Digital** es la plataforma interna construida para Brasaland, una cadena de 14 restaurantes que opera en Colombia y Florida (EE.UU.). El proyecto transforma una empresa que funcionaba con pedidos por WhatsApp, reportes en papel y hojas de cálculo dispersas en una operación moderna impulsada por agentes de IA, búsqueda semántica (RAG), dashboards en tiempo real y flujos de trabajo automatizados.

---

## Estructura del repositorio

```text
brasaland-digital/
├── README.md                   # Documentación principal (inglés)
├── README.es.md                # Esta documentación (español)
├── docker-compose.yml          # Orquestación de servicios
├── .gitignore                  # Reglas de exclusión Git
├── .env.example                # Plantilla de variables de entorno
│
├── apps/                       # Aplicaciones del producto
│   ├── supplier-directory-api/ #   API de directorio de proveedores (FastAPI + TinyDB)
│   └── talent-pipeline-tracker/#   Portal de seguimiento de candidatos (Next.js)
│
├── packages/
│   └── shared/                 # Tipos, datos de ejemplo y utilidades compartidas
│
├── services/                   # Servicios backend
│   ├── api/                    #   API monolítica FastAPI (incidencias, RAG, agentes, memoria)
│   └── reporting/              #   Módulo de reportes
│
├── uis/                        # Interfaces de usuario
│   ├── website/                #   Sitio web público + backoffice (Next.js)
│   └── application/            #   Formularios HTML/CSS estáticos
│
├── data/                       # Datos, pipelines y evaluaciones
├── docs/                       # Documentación técnica y de negocio
├── agents/                     # Definiciones de agentes de IA
├── skills/                     # Skills reutilizables (code-review, data-analysis, research)
├── mcps/                       # Servidores MCP (Model Context Protocol)
├── workflows/                  # Documentación de automatizaciones
├── migrations/                 # Migraciones de base de datos (SQL)
├── scripts/                    # Scripts de utilidad (análisis, seed, E2E)
├── tests/                      # Suite de pruebas Python
└── memory-bank/                # Memoria de trabajo del agente de IA
```

---

## Tecnologías principales

- **Backend:** Python 3.12, FastAPI, PostgreSQL + pgvector, Qdrant, Redis, Celery
- **Frontend:** Next.js 16, React 19, TypeScript 5, Tailwind CSS 4
- **IA:** LangChain, RAG semántico, sistema de memoria agente (proponer → aprobar → persistir), gateway de LLMs configurable
- **Infraestructura:** Docker Compose, Supabase

---

## Documentación

| Documento | Descripción |
|-----------|-------------|
| [docs/architecture/](docs/architecture/) | Arquitectura del sistema, diseño de memoria, agentes |
| [docs/context/](docs/context/) | Briefings de empresa, contexto de pipeline, gestor de incidencias |
| [docs/decisions/](docs/decisions/) | Registro de decisiones arquitectónicas (ADRs) |
| [docs/reports/](docs/reports/) | Informes técnicos (caching, auditoría NIST AI RMF) |
| [docs/setup.md](docs/setup.md) | Guía de configuración del entorno de desarrollo |
| [docs/deployment.md](docs/deployment.md) | Guía de despliegue a producción |

---

## Hitos (referencia)

| Hito | Enfoque       | Entregables típicos                              |
| ---- | ------------- | ------------------------------------------------ |
| 0    | Prework       | Configuración del entorno, primeros prompts      |
| 1    | Web           | Sitio corporativo, formularios, SEO              |
| 2    | Programación  | Lógica de negocio, puntuación, cálculos          |
| 3    | UI con IA     | Interfaces generadas con IA                      |
| 4    | Next.js       | Portales, app de fidelización, UI de operaciones |
| 5    | Backend       | API central (ubicaciones, menús, ventas, etc.)   |
| 6    | Telemetría    | Pipeline de datos, dashboards                    |
| 7    | RAG y memoria | Base de conocimiento semántica, búsqueda         |
| 8    | Agentes       | Agentes de soporte, onboarding, formación        |
| 9    | Workflows     | Automatizaciones con n8n                         |
| 10   | Tiempo real   | Dashboards en vivo, alertas, streaming           |

---

## Enlaces

- [4Geeks Academy — Ingeniería de IA](https://4geeksacademy.com/es/programas-de-carrera/ingenieria-ia)
- [Cómo empezar un proyecto de código](https://4geeks.com/lesson/how-to-start-a-project)

---

## Contribuidores

Esta plantilla fue creada como parte del Programa de Carrera de Ingeniería de IA de 4Geeks Academy por [@marcogonzalo](https://www.linkedin.com/in/marcogonzalo) y [@alezanchezr](https://x.com/alesanchezr), junto a otros muchos colaboradores. Descubre más sobre nuestro [Curso de Ingeniería de IA](https://4geeksacademy.com/es/programas-de-carrera/ingenieria-ia) y sobre [otros cursos](https://4geeksacademy.com/es/comparar-programas).

Puedes encontrar otras plantillas y recursos similares en la [página de GitHub de 4Geeks Academy](https://github.com/4geeksacademy).

_Esta plantilla la mantiene 4Geeks Academy para el track de Ingeniería de IA. Uso exclusivo del programa._
