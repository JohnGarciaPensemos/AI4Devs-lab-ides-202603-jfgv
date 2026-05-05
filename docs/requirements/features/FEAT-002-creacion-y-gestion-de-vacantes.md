# FEAT-002 Creación y gestión de vacantes (jobs)

## Resumen

Permite a los **reclutadores** definir **puestos** con **perfil**, **requisitos** y **descripciones** de forma **estandarizada** (plantillas y secciones coherentes entre vacantes). Las vacantes son el ancla del ciclo: alimentan la multidifusión, el cribado y la analítica.

## Alcance

**Incluye**

- Creación, edición y ciclo de vida de **Job** asociado a una **Organization**.
- Estructura de requisitos y texto de publicación utilizable para cribado en fases posteriores.
- Estados de la vacante acordes al producto (borrador, publicada, cerrada, etc.; detalle evolutivo con máquina de estados).
- Coherencia con el modelo conceptual (`Job`, pertenencia a organización).

**No incluye**

- Sustituir portales externos (LinkedIn, Indeed): el ATS **orquesta** publicación, no reemplaza al propietario del portal ([`vision-y-alcance.md`](../../spec/vision-y-alcance.md)).

## Historias relacionadas

- *(Pendiente de definición en [`../user-stories/`](../user-stories/README.md).)*

## Especificación

- [`../../spec/capacidades-y-flujo-ats.md`](../../spec/capacidades-y-flujo-ats.md) — fase 1 “Creación de puestos”.
- [`../../spec/modelo-dominio.md`](../../spec/modelo-dominio.md) — entidad `Job`, relación con `Organization`.
- [`../../spec/glosario-dominio.md`](../../spec/glosario-dominio.md) — Vacante/Puesto, Requisito.
- [`../../spec/architecture/frontend-react.md`](../../spec/architecture/frontend-react.md) — módulo planificación y difusión, formularios y borradores.

## Estado

En análisis
