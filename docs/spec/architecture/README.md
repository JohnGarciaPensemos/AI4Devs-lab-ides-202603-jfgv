# Arquitectura (especificación técnica)

Documentación por **capa del stack** del proyecto **LTI / ATS**. Cada documento amplía decisiones que deben reflejarse en código y en ADRs cuando sea relevante. La capacidad funcional por fases está en [`../capacidades-y-flujo-ats.md`](../capacidades-y-flujo-ats.md).

## Documentos

| Archivo | Enfoque |
|---------|---------|
| [`stack-overview.md`](./stack-overview.md) | Vista general y comunicación entre frontend, backend, ORM y base de datos. |
| [`frontend-react.md`](./frontend-react.md) | React (CRA): estructura de `frontend/src`, enrutamiento, estado, convenciones de UI. |
| [`backend-express.md`](./backend-express.md) | Express + TypeScript: capas, rutas, validación, errores, puerto (p. ej. 3010). |
| [`data-prisma-postgres.md`](./data-prisma-postgres.md) | Prisma, migraciones, PostgreSQL y coherencia con el modelo de dominio. |
| [`infrastructure-docker.md`](./infrastructure-docker.md) | Docker Compose, variables de entorno y entornos local/despliegue. |

## ADRs

Decisiones que merecen historial y contexto van en [`../adrs/`](../adrs/).
