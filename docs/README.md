# Documentación del proyecto LTI (Talent Tracking System)

> Migration note: this `docs/` tree is now legacy reference material. Active Spec-Driven Development flow continues in `openspec/`.

Este directorio concentra la documentación bajo un enfoque de **desarrollo guiado por especificación (Spec Driven Development)**. El orden sugerido del ciclo es:

1. **Especificación y arquitectura** (`spec/`) — visión, dominio y decisiones técnicas alineadas al stack.
2. **Requisitos** (`requirements/`) — características, historias de usuario y requisitos no funcionales.
3. **Cambios e implementación** (`change-requests/`, `implementation/`) — solicitudes formales de cambio y peticiones de implementación enlazadas a las especificaciones.
4. **Usuario** (`user/`) — guías y ayuda para quien usa el sistema.
5. **API** (`api/`) — contratos del backend Express (OpenAPI, ejemplos, convenciones).

## Stack de referencia

| Capa | Tecnología |
|------|------------|
| Frontend | React (Create React App) |
| Backend | Node.js, Express, TypeScript |
| Datos | Prisma ORM, PostgreSQL |
| Infra local | Docker Compose |

## Mapa de carpetas

| Carpeta | Contenido |
|---------|-----------|
| [`spec/`](./spec/) | Visión, glosario de dominio, modelo conceptual y decisiones de arquitectura (incl. ADRs). |
| [`requirements/`](./requirements/) | Épicas/características, historias de usuario y requisitos no funcionales. |
| [`change-requests/`](./change-requests/) | Solicitudes de cambio (RFC/CR) con impacto en spec y código. |
| [`implementation/`](./implementation/) | Solicitudes de implementación y notas técnicas por entrega. |
| [`user/`](./user/) | Manual de usuario, FAQs y tutoriales. |
| [`api/`](./api/) | Especificación y ejemplos de la API REST. |

## Convenciones

- Cada solicitud de cambio o de implementación debe **referenciar** la historia o característica correspondiente y, cuando aplique, el fragmento de especificación o contrato de API afectado.
- Los nombres de archivos pueden usar prefijos numéricos opcionales (`001-`, `002-`) para orden cronológico o de prioridad.
- Mantener **un solo lugar de verdad**: si el dominio cambia, actualizar `spec/` y reflejar el impacto en Prisma/API/documentación de usuario según corresponda.
