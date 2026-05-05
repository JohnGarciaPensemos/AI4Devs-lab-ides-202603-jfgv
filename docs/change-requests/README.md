# Solicitudes de cambio (Change Requests / RFC)

Sirven para **proponer y acordar** modificaciones al alcance, al dominio o a la arquitectura antes o durante la implementación.

## Cuándo usar una CR

- Cambio que afecta a varias capas (React, API, Prisma, migraciones).
- Decisión que debe quedar registrada para auditoría o alineación del equipo.
- Alternativas técnicas que conviene debatir (puede derivar en una ADR).

## Plantilla

Ver [`TEMPLATE.md`](./TEMPLATE.md).

## Relación con otras carpetas

- Debe referenciar historias (`docs/requirements/user-stories/`) o características (`docs/requirements/features/`).
- Si se aprueba un enfoque arquitectónico duradero, considerar [`docs/spec/adrs/`](../spec/adrs/).
