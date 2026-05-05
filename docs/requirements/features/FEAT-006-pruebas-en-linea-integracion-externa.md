# FEAT-006 Pruebas en línea (integración con proveedores)

## Resumen

Integración con **plataformas de psicometría** o **retos técnicos** para **calificación objetiva** vinculada al proceso de la vacante y la solicitud. El dominio almacena **referencias y estados** de resultados; **no** se reimplementa el motor de evaluación del proveedor.

## Alcance

**Incluye**

- **OnlineTestResult** u equivalente anclado a **Application** (enlace, ID externo, puntuación, fechas, estado de envío/recepción).
- Modelado como **adaptador** externo: interfaz de dominio + implementación; credenciales por configuración (a menudo por organización).

**No incluye**

- **Reemplazar** plataformas de psicometría o retos técnicos internamente ([`vision-y-alcance.md`](../../spec/vision-y-alcance.md) fuera de alcance).

## Historias relacionadas

- *(Pendiente de definición en [`../user-stories/`](../user-stories/README.md).)*

## Especificación

- [`../../spec/capacidades-y-flujo-ats.md`](../../spec/capacidades-y-flujo-ats.md) — “Pruebas en línea”.
- [`../../spec/modelo-dominio.md`](../../spec/modelo-dominio.md) — `OnlineTestResult`, contexto “Evaluación”.
- [`../../spec/glosario-dominio.md`](../../spec/glosario-dominio.md) — Prueba en línea.
- [`../../spec/implementacion-asistida-ia.md`](../../spec/implementacion-asistida-ia.md) — externos como adaptadores, variables de entorno.
- [`../../spec/architecture/infrastructure-docker.md`](../../spec/architecture/infrastructure-docker.md) — entorno y secretos cuando aplique.

## Estado

En análisis
