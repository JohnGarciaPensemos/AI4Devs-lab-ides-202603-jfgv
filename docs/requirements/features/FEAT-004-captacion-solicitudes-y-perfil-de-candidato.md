# FEAT-004 Captación: solicitudes y perfil de candidato

## Resumen

**Centraliza** la entrada de candidatos en una base unificada: **CVs**, **datos de contacto** y **candidaturas** por vacante, con **fuente (source)** y **estado** en el pipeline. El perfil **`Candidate`** es **global** en la plataforma (la misma persona puede relacionarse con **varias** organizaciones vía distintas **Applications**); el **tenant** de cada proceso sigue anclado a la **vacante** (`Job`). Reduce la dependencia de correos dispersos y habilita analítica por canal.

## Alcance

**Incluye**

- Entidad **Candidate** (datos maestros, CV) y **Application** (relación candidato ↔ vacante con estado y origen).
- Unicidad de candidatura por par (candidato, vacante) salvo reglas explícitas de re-aplicación ([`modelo-dominio.md`](../../spec/modelo-dominio.md)).
- Registro de **source** para efectividad por fuente.
- Recepción por canales conectados al ATS (evolutivo: formulario web de carreras como mínimo viable).

**No incluye**

- Parser ML avanzado de CV como requisito inicial (puede evolucionar por historia).

## Historias relacionadas

- [US-004001 — Alta manual de candidato](../user-stories/US-004001-agregar-candidato-al-sistema.md)

## Especificación

- [`../../spec/capacidades-y-flujo-ats.md`](../../spec/capacidades-y-flujo-ats.md) — fase 2 “Recepción de solicitudes”.
- [`../../spec/modelo-dominio.md`](../../spec/modelo-dominio.md) — `Candidate`, `Application`, relaciones y tenant vía `Job`.
- [`../../spec/glosario-dominio.md`](../../spec/glosario-dominio.md) — Solicitud/Candidatura, Fuente, CV, Estado de solicitud.
- [`../../spec/architecture/frontend-react.md`](../../spec/architecture/frontend-react.md) — captación, bandeja, página de carreras.

## Estado

En análisis
