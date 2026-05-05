# FEAT-005 Cribado automático y asistido

## Resumen

Mediante **reglas configurables** (palabras clave, cumplimiento de requisitos mínimos, puntuación simple u otros criterios documentados), el sistema **prioriza o descarta** candidatos que no alcanzan el mínimo acordado, con **trazabilidad** de criterios aplicados para auditoría y mejora continua.

## Alcance

**Incluye**

- **ScreeningResult** asociado a **Application** con motivos/score consultables.
- Registro de **versión de reglas** o motivo legible cuando el sistema rechaza o marca como no apto.
- Posibilidad de **override** manual por reclutador (detalle de UX en historias futuras), manteniendo transparencia en UI ([`frontend-react.md`](../../spec/architecture/frontend-react.md) — módulo cribado).

**No incluye (decisión explícita de producto/técnica — candidata a ADR)**

- Sustituir revisión humana por un modelo opaco no explicable; se debe evitar **sesgo no auditable** ([`capacidades-y-flujo-ats.md`](../../spec/capacidades-y-flujo-ats.md), [`implementacion-asistida-ia.md`](../../spec/implementacion-asistida-ia.md)).

## Historias relacionadas

- *(Pendiente de definición en [`../user-stories/`](../user-stories/README.md).)*

## Especificación

- [`../../spec/capacidades-y-flujo-ats.md`](../../spec/capacidades-y-flujo-ats.md) — “Cribado automático”.
- [`../../spec/modelo-dominio.md`](../../spec/modelo-dominio.md) — `ScreeningResult`, reglas de cribado.
- [`../../spec/glosario-dominio.md`](../../spec/glosario-dominio.md) — Cribado automático, Requisito.
- [`../../spec/implementacion-asistida-ia.md`](../../spec/implementacion-asistida-ia.md) — calidad y explicabilidad del cribado.

## Estado

En análisis
