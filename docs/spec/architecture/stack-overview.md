# Vista general del stack

## Diagrama lógico (núcleo)

```mermaid
flowchart LR
  subgraph client
    React[React CRA]
  end
  subgraph server
    Express[Express TypeScript]
    Prisma[Prisma Client]
  end
  DB[(PostgreSQL)]
  React -->|HTTP REST| Express
  Express --> Prisma
  Prisma --> DB
```

## Integraciones externas (ATS)

El ATS prevé **servicios de terceros** que no viven en este repositorio; el backend actúa como **orquestador** y persiste referencias y estados.

```mermaid
flowchart TB
  subgraph lti[LTI producto]
    API[Express API]
    UI[React SPA]
  end
  subgraph ext[Sistemas externos - ejemplos]
    JobBoards[Portales de empleo]
    Social[Redes sociales / APIs]
    Calendar[Google Calendar / Outlook]
    Tests[Plataformas de tests]
    Sign[Firma digital]
  end
  UI --> API
  API --> JobBoards
  API --> Social
  API --> Calendar
  API --> Tests
  API --> Sign
```

Cada integración debería tener **límite claro** (adaptador, cola, reintentos) y decisiones registradas en ADRs cuando afecte seguridad, modelo de datos o UX.

## Puertos (referencia README del repositorio)

| Servicio | Puerto típico |
|----------|-----------------|
| Frontend React | 3000 |
| Backend Express | 3010 |
| PostgreSQL (Docker) | 5432 |

## Flujo de datos

1. **Reclutadores y candidatos** interactúan con la SPA React (portal interno y/o página de carreras pública según diseño).
2. El cliente consume **API REST** del backend Express (vacantes, solicitudes, pipeline, entrevistas, etc.).
3. El backend persiste en **PostgreSQL** vía Prisma y **invoca integraciones** cuando el flujo lo requiere (publicación, calendario, tests, firma).

## Evolución

_Completar cuando existan: autenticación (JWT, sesiones), colas para multidifusión, workers para cribado pesado, almacenamiento de ficheros (CV) en disco/S3._
