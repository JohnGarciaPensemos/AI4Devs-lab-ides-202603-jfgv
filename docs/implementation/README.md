# Implementación

Seguimiento de **solicitudes de implementación** concretas: trabajo acordado para cerrar historias o CRs, con foco en entregables técnicos.

## Subcarpetas

| Carpeta | Uso |
|---------|-----|
| [`requests/`](./requests/) | Una petición por implementación (feature branch, sprint o ticket técnico). |

## Diferencia respecto a `change-requests/`

- **CR**: decide *si* y *cómo* a nivel de alcance o diseño.
- **Solicitud de implementación**: describe *qué* se va a construir en código en esta entrega y cómo se valida.

## Stack

Las peticiones suelen citar explícitamente tareas en:

- `frontend/` — React (CRA)
- `backend/` — Express, TypeScript, Prisma
- Infra: Docker Compose, PostgreSQL
