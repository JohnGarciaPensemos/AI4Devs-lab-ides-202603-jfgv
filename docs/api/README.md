# API (backend Express)

Contratos y convenciones de la **API REST** consumida por el frontend React.

## Contenido recomendado

| Recurso | Descripción |
|---------|-------------|
| `openapi.yaml` o `openapi.json` | Especificación OpenAPI 3.x generada o mantenida a mano (cuando el equipo la adopte). |
| [`candidates.md`](./candidates.md) | Alta manual de candidato (`/api/v1/candidates`), US-004001. |
| Ejemplos de petición/respuesta | Por recurso o endpoint. |
| Autenticación | Esquema (Bearer, cookies, etc.) cuando exista. |

## Convenciones con el resto de `docs/`

- Los cambios de contrato deben reflejarse en una **historia**, **CR** o **solicitud de implementación** según el proceso del equipo.
- El modelo de datos expuesto vía API debe ser coherente con `docs/spec/modelo-dominio.md` y Prisma.

## Servidor de desarrollo

Según el README del repositorio, el backend suele escuchar en **http://localhost:3010** (ajustar si cambia la configuración).
