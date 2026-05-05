# Especificación del producto

Aquí vive la **especificación viva** del sistema: qué problema resuelve, el lenguaje del dominio (LTI / talento) y cómo se materializa en el stack del proyecto.

## Visión de producto

LTI es una startup que conecta **candidatos** con **empresas** mediante un **ATS** (Applicant Tracking System) orientado al ciclo completo de reclutamiento. El producto es **multi-empresa desde el inicio**, la interfaz se ofrece en **español e inglés**, y el cumplimiento legal exhaustivo queda para una **fase posterior** (véase [`vision-y-alcance.md`](./vision-y-alcance.md)). El diagrama de referencia del flujo típico de un ATS está en [`ATS.avif`](./ATS.avif); el desglose funcional por fases está en [`capacidades-y-flujo-ats.md`](./capacidades-y-flujo-ats.md).

## Contenido recomendado

| Archivo / subcarpeta | Propósito |
|---------------------|-----------|
| [`vision-y-alcance.md`](./vision-y-alcance.md) | Objetivos del producto, alcance y fuera de alcance. |
| [`capacidades-y-flujo-ats.md`](./capacidades-y-flujo-ats.md) | Capacidades del ATS por fase (planificación, captación, evaluación, cierre) y trazabilidad al dominio. |
| [`glosario-dominio.md`](./glosario-dominio.md) | Términos de negocio y su uso en UI, API y base de datos. |
| [`modelo-dominio.md`](./modelo-dominio.md) | Entidades, relaciones y reglas; debe alinearse con Prisma y la UI. |
| [`implementacion-asistida-ia.md`](./implementacion-asistida-ia.md) | Criterios para implementar con agentes de IA a partir de esta especificación. |
| [`architecture/`](./architecture/) | Visión técnica por capa (React, Express, Prisma, PostgreSQL, Docker). |
| [`adrs/`](./adrs/) | Architecture Decision Records: decisiones importantes y su contexto. |

## Relación con el código

- **Prisma** (`backend/prisma/`): el esquema debe ser coherente con `modelo-dominio.md`.
- **Express**: rutas y responsabilidades descritas en `architecture/backend-express.md` y en `../api/`.
- **React**: flujos y módulos descritos en `architecture/frontend-react.md`.

## Relación con requisitos de producto

- **Características** (`../requirements/features/`): capacidades `FEAT-NNN` enlazadas a los documentos de esta carpeta; las historias de usuario viven en `../requirements/user-stories/`.

## Orden de lectura sugerido

1. `vision-y-alcance.md` → `capacidades-y-flujo-ats.md` → `glosario-dominio.md` → `modelo-dominio.md`.
2. `architecture/stack-overview.md` y el resto de `architecture/` según la capa a implementar.
3. `implementacion-asistida-ia.md` antes de delegar trabajo a agentes de codificación.
