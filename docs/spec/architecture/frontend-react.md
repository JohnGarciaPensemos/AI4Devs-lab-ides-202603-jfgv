# Frontend — React (Create React App)

## Ubicación en el repositorio

- `frontend/src/` — código fuente de la aplicación.
- `frontend/public/` — estáticos.

## Módulos alineados al dominio ATS

Encaje sugerido para organizar la SPA según [`../capacidades-y-flujo-ats.md`](../capacidades-y-flujo-ats.md); los nombres de carpetas son orientativos.

| Área de negocio | Rutas / vistas típicas | Notas |
|-----------------|------------------------|-------|
| **Planificación y difusión** | Listado y edición de vacantes, plantillas de requisitos, “publicar” y estado por canal. | Formularios largos: validación clara, borradores. |
| **Captación** | Bandeja de solicitudes por vacante, detalle de candidato, CV, fuente. | Tablas con filtros; accesibilidad en listas densas. |
| **Cribado** | Vista de resultados de cribado, motivos, override manual del reclutador. | Transparencia para evitar “caja negra” en UI. |
| **Evaluación** | Enlaces o estado de tests online; calendario de entrevistas. | Integración visual con estados del backend. |
| **Cierre** | Oferta, contratación, documentos. | Flujos sensibles: confirmaciones y permisos. |
| **Analítica** | Dashboards (tiempos, funnel, fuentes). | Datos agregados desde API de reporting. |
| **Página de carreras (público)** | Listado público de vacantes, ficha y aplicación; típicamente **por organización** (subdominio, prefijo de ruta o `slug`). | Puede ser rutas públicas sin auth o con sesión light de candidato; el tenant público se resuelve por marca de la empresa. |

## Convenciones

- **Una fuente de verdad de estado** del pipeline: lo que muestra la UI debe reflejar el modelo de `Application` en backend (no duplicar reglas críticas solo en cliente).
- **Llamadas API**: centralizar en servicios (`api/jobs.ts`, `api/applications.ts`, etc.) con tipos compartidos si el equipo introduce contratos generados desde OpenAPI. Incluir **contexto de organización** acordado (cabecera, prefijo de ruta o sesión) en el cliente autenticado.
- **Internacionalización (ES + EN)**: cadenas en archivos de recursos (p. ej. `es.json` / `en.json` o equivalente); conmutador de idioma o detección inicial según producto. Términos alineados con [`../glosario-dominio.md`](../glosario-dominio.md) en **ambos** idiomas.
- **Multi-empresa en la app de reclutadores**: tras el login, el usuario opera en el contexto de una **organización** (o un selector explícito si tiene varias **membresías**).

## Integración con la especificación

- Cada flujo de usuario relevante debe tener una historia en `docs/requirements/user-stories/`.
- Cambios de contrato de API documentados en `docs/api/`.
- Decisiones de UX que impacten dominio (ej. estados visibles) coordinadas con [`../modelo-dominio.md`](../modelo-dominio.md).
