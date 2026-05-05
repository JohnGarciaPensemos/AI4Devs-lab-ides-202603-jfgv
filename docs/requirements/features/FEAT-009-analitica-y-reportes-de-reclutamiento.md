# FEAT-009 Analítica y reportes de reclutamiento

## Resumen

Proporciona **métricas** y vistas para mejora continua: **tiempo de contratación** (time to hire), **efectividad por fuente**, funnel por etapas y otros KPIs acordados. La analítica atraviesa todo el ciclo aunque se sitúe conceptualmente en el cierre ([`capacidades-y-flujo-ats.md`](../../spec/capacidades-y-flujo-ats.md)).

## Alcance

**Incluye**

- Datos mínimos para calcular tiempos por etapa y conversiones (basados en **Application**, fechas de vacante y estados).
- Agregaciones por **Source** y, cuando exista, exportaciones o dashboards en UI.
- Separación **por organización** en todos los reportes para usuarios internos.

**No incluye**

- Data warehouse empresarial completo o BI externo integrado en v1 (evolutivo según ADR).

## Historias relacionadas

- *(Pendiente de definición en [`../user-stories/`](../user-stories/README.md).)*

## Especificación

- [`../../spec/capacidades-y-flujo-ats.md`](../../spec/capacidades-y-flujo-ats.md) — “Análisis y reportes”, diagrama de retroalimentación a planificación.
- [`../../spec/modelo-dominio.md`](../../spec/modelo-dominio.md) — contexto “Analítica”, agregados sobre solicitudes.
- [`../../spec/glosario-dominio.md`](../../spec/glosario-dominio.md) — Tiempo de contratación, Efectividad por fuente.
- [`../../spec/architecture/frontend-react.md`](../../spec/architecture/frontend-react.md) — módulo analítica / dashboards.

## Estado

En análisis
