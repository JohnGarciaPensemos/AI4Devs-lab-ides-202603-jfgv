# FEAT-011 Auditoría y trazabilidad operativa

## Resumen

Registra **cambios de estado** de solicitudes, **publicaciones** en canales y **decisiones de cribado** para soporte al negocio, depuración y **cumplimiento básico** en la fase actual del producto (sin sustituir un programa legal completo).

## Alcance

**Incluye**

- Trazabilidad mínima coherente con **ScreeningResult**, **JobPublication** y transiciones de **Application**.
- Información suficiente para responder “quién/cuándo/qué” en operaciones sensibles (según política de auditoría que definan historias futuras).

**No incluye**

- Registro de actividades de tratamiento (RGPD) ni portal de ejercicio de derechos ARCO en esta fase ([`vision-y-alcance.md`](../../spec/vision-y-alcance.md)).

## Historias relacionadas

- *(Pendiente de definición en [`../user-stories/`](../user-stories/README.md).)*

## Especificación

- [`../../spec/capacidades-y-flujo-ats.md`](../../spec/capacidades-y-flujo-ats.md) — “Auditoría y trazabilidad”.
- [`../../spec/modelo-dominio.md`](../../spec/modelo-dominio.md) — invariantes de transición y registro de cribado.
- [`../../spec/implementacion-asistida-ia.md`](../../spec/implementacion-asistida-ia.md) — trazabilidad obligatoria en entregas.

## Estado

En análisis
