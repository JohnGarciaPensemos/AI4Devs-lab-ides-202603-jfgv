# Architecture Decision Records (ADRs)

Las ADRs capturan **una decisión de arquitectura**, su contexto y consecuencias. Formato sugerido por archivo:

## Plantilla

```markdown
# ADR-NNN: Título corto

## Estado

Propuesta | Aceptada | Reemplazada por ADR-XXX | Obsoleta

## Contexto

Qué problema se intenta resolver.

## Decisión

Qué se eligió.

## Consecuencias

Positivas, negativas y riesgos.

## Referencias

Enlaces a issues, PRs o docs.
```

## Numeración

Usar prefijos `001-`, `002-`, … en el nombre del archivo (ej. `001-api-versionado.md`).

## Temas candidatos para este ATS

Registrar como ADR cuando se tome una decisión firme (la lista orienta al equipo y a agentes de implementación):

| Tema | Pregunta típica |
|------|-------------------|
| Autenticación | ¿JWT, sesiones, OAuth para candidatos vs. reclutadores? |
| Multi-tenant | **Multi-empresa es requisito desde el inicio.** ¿Un solo esquema en PostgreSQL con `organizationId` + RLS opcional vs. esquemas separados vs. bases separadas? ¿Cómo se versionan migraciones? |
| Cribado | ¿Solo reglas declarativas vs. modelo ML? ¿Dónde corre el scoring? |
| Multidifusión | ¿Síncrono vs. cola; cómo manejar fallos parciales por canal? |
| Archivos CV | ¿Disco local, S3, tamaño máximo, antivirus? ¿Bucket prefijado por `organizationId`? |
| Integraciones | ¿Webhooks entrantes, polling, idempotencia por proveedor? ¿Credenciales por tenant? |
| Privacidad y cumplimiento | Programa exhaustivo (RGPD, DPO, tratamiento documentado): **fase posterior**. Para la fase actual: ¿retención mínima de CVs y logs; quién puede exportar datos por org? |
| i18n | ¿Convención de claves; fallback si falta traducción; formato de fechas/números por locale? |

Los ADRs aprobados deben mantenerse **accesibles** desde [`../README.md`](../README.md) si cambian el modelo o los límites del sistema.
