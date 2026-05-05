# FEAT-007 Gestión de entrevistas y calendario

## Resumen

**Agenda** entrevistas con **sincronización de calendarios** (Google, Outlook u otros acordados), participantes (**paneles** de entrevistadores y candidato), y **recordatorios** según política definida. El ATS coordina el proceso; la lógica completa del proveedor de calendario permanece en **adaptadores** externos.

## Alcance

**Incluye**

- Entidad **Interview** anclada preferentemente a **Application** (fecha, participantes, estado, confirmación).
- Referencias a eventos externos de calendario cuando aplique.
- Notificaciones relacionadas con citas (coordinación con FEAT-010).

**No incluye**

- Ser el único calendario corporativo de la empresa (integración, no sustitución).
- App móvil nativa dedicada ([`vision-y-alcance.md`](../../spec/vision-y-alcance.md) — alcance web).

## Historias relacionadas

- *(Pendiente de definición en [`../user-stories/`](../user-stories/README.md).)*

## Especificación

- [`../../spec/capacidades-y-flujo-ats.md`](../../spec/capacidades-y-flujo-ats.md) — “Gestión de entrevistas”.
- [`../../spec/modelo-dominio.md`](../../spec/modelo-dominio.md) — `Interview`, contexto “Evaluación”.
- [`../../spec/glosario-dominio.md`](../../spec/glosario-dominio.md) — Entrevista, Entrevistador.
- [`../../spec/implementacion-asistida-ia.md`](../../spec/implementacion-asistida-ia.md) — OAuth calendarios como puertos/adaptadores.

## Estado

En análisis
