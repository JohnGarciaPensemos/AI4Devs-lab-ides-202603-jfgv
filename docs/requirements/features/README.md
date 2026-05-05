# Características y épicas

Documenta **capacidades de producto** de forma que puedan descomponerse en historias de usuario y queden **trazables** a la especificación en [`docs/spec/`](../../spec/README.md). Esta carpeta sigue una aproximación **Specification-Driven Development (SDD)**: el detalle normativo sigue viviendo en `spec/`; aquí se agrupa el valor entregable por **característica** con alcance explícito.

## Convención de nombres

- Prefijo **`FEAT-NNN-`** en el nombre del archivo (`FEAT-001-…`) para ordenar y referenciar desde solicitudes de cambio (`docs/change-requests/`) o planes de implementación (`docs/implementation/`).
- Opcional: agrupar épicas amplias con prefijo `EPIC-A-` si en el futuro se necesita una capa sobre varios FEAT.

## Plantilla

Copia [`TEMPLATE.md`](./TEMPLATE.md) al crear una nueva característica y reemplaza el marcador `FEAT-XXX`.

## Índice de características (LTI / ATS)

Basado en [`capacidades-y-flujo-ats.md`](../../spec/capacidades-y-flujo-ats.md), [`modelo-dominio.md`](../../spec/modelo-dominio.md) y [`vision-y-alcance.md`](../../spec/vision-y-alcance.md).

| Código | Característica | Fase / tipo |
|--------|----------------|-------------|
| [FEAT-001](./FEAT-001-identidad-organizacion-y-acceso-multi-tenant.md) | Identidad, organización y acceso multi-tenant | Transversal |
| [FEAT-002](./FEAT-002-creacion-y-gestion-de-vacantes.md) | Creación y gestión de vacantes | 1 · Planificación y difusión |
| [FEAT-003](./FEAT-003-multidifusion-y-canales-de-publicacion.md) | Multidifusión y canales de publicación | 1 · Planificación y difusión |
| [FEAT-004](./FEAT-004-captacion-solicitudes-y-perfil-de-candidato.md) | Captación: solicitudes y perfil de candidato | 2 · Captación |
| [FEAT-005](./FEAT-005-cribado-automatico-y-asistido.md) | Cribado automático y asistido | 2 · Captación |
| [FEAT-006](./FEAT-006-pruebas-en-linea-integracion-externa.md) | Pruebas en línea (integración externa) | 3 · Evaluación |
| [FEAT-007](./FEAT-007-gestion-de-entrevistas-y-calendario.md) | Gestión de entrevistas y calendario | 3 · Evaluación |
| [FEAT-008](./FEAT-008-oferta-contratacion-y-expediente.md) | Oferta, contratación y expediente | 4 · Finalización |
| [FEAT-009](./FEAT-009-analitica-y-reportes-de-reclutamiento.md) | Analítica y reportes de reclutamiento | 4 · Finalización / transversal |
| [FEAT-010](./FEAT-010-notificaciones.md) | Notificaciones | Transversal |
| [FEAT-011](./FEAT-011-auditoria-y-trazabilidad-operativa.md) | Auditoría y trazabilidad operativa | Transversal |
| [FEAT-012](./FEAT-012-internacionalizacion-de-la-interfaz.md) | Internacionalización de la interfaz (ES / EN) | Transversal |

## Implementación con agentes de IA

Al priorizar o implementar un **FEAT-NNN**, enlazar siempre [`implementacion-asistida-ia.md`](../../spec/implementacion-asistida-ia.md): trazabilidad spec ↔ código, multi-tenant, adaptadores para integraciones, i18n y cribado explicable.

## Relación con historias de usuario

Las historias se documentan en [`../user-stories/`](../user-stories/README.md). Cada archivo `FEAT-NNN` debe ir poblando la sección **Historias relacionadas** cuando existan archivos `US-…` enlazables.

## Plantilla sugerida (referencia rápida)

```markdown
# [Código] Nombre de la característica

## Resumen
Qué valor aporta y a qué área del dominio pertenece.

## Alcance
Qué incluye y qué no.

## Historias relacionadas
- [US-XXX](../user-stories/XXX-nombre.md)

## Especificación
- Enlaces a `docs/spec/` relevantes.

## Estado
Idea | En análisis | En desarrollo | Hecho
```
