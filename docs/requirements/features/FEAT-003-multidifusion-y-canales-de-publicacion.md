# FEAT-003 Multidifusión y canales de publicación

## Resumen

Con **mínima fricción**, el sistema permite **publicar** una misma vacante en **múltiples destinos**: portales (p. ej. LinkedIn, Indeed), **redes sociales** y la **página de carreras** de la empresa. Proporciona **trazabilidad** de cada intento de publicación y la posibilidad de **reintentar** si un canal falla sin corromper la verdad de negocio de la vacante local.

## Alcance

**Incluye**

- Registro de publicaciones por canal (**JobPublication**), metadatos de envío (fecha, id externo, error).
- Catálogo de tipos de destino (**Channel**: Indeed, LinkedIn, careers, etc.).
- Flujo centralizado “publicar” desde el ATS hacia los destinos configurados.
- Evolución **progresiva**: primero página de carreras propia y enlaces; integraciones API según ADRs.

**No incluye**

- Ser el sistema maestro único de los portales terceros (integración/orquestación, no reemplazo total).
- Garantizar en v1 todas las integraciones API con terceros (dependen de claves y contratos por organización).

## Historias relacionadas

- *(Pendiente de definición en [`../user-stories/`](../user-stories/README.md).)*

## Especificación

- [`../../spec/capacidades-y-flujo-ats.md`](../../spec/capacidades-y-flujo-ats.md) — “Multidifusión (Job posting)”.
- [`../../spec/modelo-dominio.md`](../../spec/modelo-dominio.md) — `JobPublication`, `Channel`, reglas de multidifusión y reintentos.
- [`../../spec/glosario-dominio.md`](../../spec/glosario-dominio.md) — Canal de publicación, Multidifusión, Página de carreras.
- [`../../spec/vision-y-alcance.md`](../../spec/vision-y-alcance.md) — supuestos sobre integraciones por tenant.

## Estado

En análisis
