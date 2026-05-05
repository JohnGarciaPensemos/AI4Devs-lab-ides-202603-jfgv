# FEAT-001 Identidad, organización y acceso multi-tenant

## Resumen

Capacidad transversal que permite que **varias empresas** compartan un mismo despliegue del ATS sin mezclar datos: cada **organización** es un tenant con usuarios internos (**reclutadores**, administradores, **entrevistadores**) vinculados mediante **membresías** y roles. Es la base de autorización y de la experiencia “contexto de empresa” descrita en la especificación.

## Alcance

**Incluye**

- Modelo de **Organization** (tenant), **User** y **Membership** (usuario ↔ organización con rol).
- Autorización por organización: las operaciones de negocio de usuarios internos quedan acotadas al `organizationId` válido según membresía; no confiar en identificadores de tenant enviados sin validación.
- Soporte conceptual a un mismo usuario en varias organizaciones en el futuro, vía membresías distintas.
- Roles y permisos evolutivos (reclutador, admin de org, entrevistador, etc.) alineados al glosario.

**No incluye (fase posterior o fuera de producto)**

- Cumplimiento legal y privacidad exhaustivos (RGPD, DPO, portabilidad): ver [`vision-y-alcance.md`](../../spec/vision-y-alcance.md) fuera de alcance inicial.
- Autenticación social de candidatos como producto cerrado (se puede detallar en historias posteriores).

## Historias relacionadas

- *(Pendiente de definición en [`../user-stories/`](../user-stories/README.md).)*

## Especificación

- [`../../spec/modelo-dominio.md`](../../spec/modelo-dominio.md) — diagrama ER, bounded context “Identidad y organización”, reglas de aislamiento.
- [`../../spec/glosario-dominio.md`](../../spec/glosario-dominio.md) — Empresa/Organización, Membresía, Reclutador, Entrevistador.
- [`../../spec/vision-y-alcance.md`](../../spec/vision-y-alcance.md) — multi-empresa desde el primer despliegue útil.
- [`../../spec/architecture/backend-express.md`](../../spec/architecture/backend-express.md) — responsabilidades de API y contexto de seguridad.
- [`../../spec/implementacion-asistida-ia.md`](../../spec/implementacion-asistida-ia.md) — validación de tenant y membresía en implementación.

## Estado

En análisis
