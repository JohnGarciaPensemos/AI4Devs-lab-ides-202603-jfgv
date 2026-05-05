# Backend — Express (TypeScript)

## Ubicación en el repositorio

- `backend/src/` — punto de entrada (`index.ts`) y resto del servidor.
- `backend/prisma/` — esquema y migraciones.

## Responsabilidades por dominio ATS

Encaje sugerido para routers/servicios según [`../capacidades-y-flujo-ats.md`](../capacidades-y-flujo-ats.md):

| Dominio | Responsabilidad API | Dependencias típicas |
|---------|---------------------|------------------------|
| **Jobs & publications** | CRUD de vacantes, disparo de publicación multi-canal, estado por canal. | Cola o llamadas async a conectores; tabla `JobPublication`. |
| **Applications & candidates** | Alta de candidato/solicitud, listados, cambio de estado del pipeline. | Prisma; posible almacenamiento de ficheros (CV). El recurso **`Candidate`** es **global**; los listados para un reclutador deben filtrarse por tenant vía **`Application` → Job** y/o **`OrganizationCandidateLink`**, no asumiendo que el candidato “pertenece” a una sola organización. |
| **Screening** | Ejecutar reglas de cribado, registrar resultado y motivos. | Servicio puro + persistencia de `ScreeningResult`; cuidado con rendimiento. |
| **Interviews** | CRUD de entrevistas, sincronización con calendario externo. | OAuth/tokens; cliente HTTP al proveedor. |
| **Tests externos** | Webhooks o polling de resultados de pruebas en línea. | URLs firmadas, idempotencia. |
| **Offers & hiring** | Oferta, aceptación, transición a contratado. | Transacciones; posible integración firma. |
| **Reporting** | Agregaciones para KPIs (tiempo de contratación, fuentes). | Consultas optimizadas o vistas materializadas según volumen. |

## Convenciones

- **Validación de entrada** en el borde HTTP (esquemas Zod/Joi o similar) alineada a DTOs estables para el frontend.
- **Errores**: códigos HTTP coherentes; cuerpo con mensaje y código interno para soporte; no filtrar datos sensibles.
- **Idempotencia** en webhooks y en republicación de vacantes cuando sea posible.
- **Multi-tenant desde el inicio**: cada recurso de negocio (`Job`, informes, etc.) debe estar ligado a una **`Organization`**. Resolver el tenant desde la identidad del usuario + **Membership**, no desde parámetros manipulables del cliente; aplicar filtro `organizationId` en todas las consultas salvo endpoints de administración de plataforma explícitos y auditados.

## Integración con la especificación

- Endpoints descritos en `docs/api/` (OpenAPI o equivalente).
- Modelo de datos alineado con [`../modelo-dominio.md`](../modelo-dominio.md) y Prisma.
- Integraciones externas documentadas en ADRs cuando cambien límites de confianza o modelo.
