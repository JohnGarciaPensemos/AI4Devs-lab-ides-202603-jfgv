# Implementación asistida por agentes de IA

Las funcionalidades del ATS se implementarán con **agentes de IA** expertos en desarrollo. Este documento define **cómo usar la especificación** en `docs/spec/` para obtener implementaciones alineadas, auditables y probables.

## Principios

1. **La especificación manda** — Si el código contradice `modelo-dominio.md`, `glosario-dominio.md` o `capacidades-y-flujo-ats.md`, el código debe ajustarse o debe existir un **CR/ADR** que documente el cambio de intención.
2. **Trazabilidad obligatoria** — Cada entrega debe poder enlazar: capacidad (fase 1–4) → entidades tocadas → endpoints o pantallas → criterios de aceptación en `docs/requirements/` cuando existan.
3. **Incrementos pequeños** — Prefiere vertical slices (un flujo completo delgado) frente a grandes refactors no solicitados.
4. **Externos como adaptadores** — Integraciones (LinkedIn, Indeed, Google Calendar, tests de terceros, firma digital) se modelan como **puertos**: interfaz en dominio/servicio + implementación; credenciales solo por configuración (a menudo **por organización**).
5. **Multi-empresa obligatorio** — Toda lectura/escritura de datos de negocio para usuarios internos debe respetar el **tenant** (`Organization`) derivado de la sesión y **Membership**; no confiar en `organizationId` enviado por el cliente sin validar.
6. **i18n (ES + EN)** — Nuevas cadenas de UI en ambos idiomas; sin texto hardcodeado en un solo idioma en componentes compartidos.

## Entrada mínima para un agente implementador

Antes de generar código, el prompt o el ticket debería incluir:

| Elemento | Fuente en `spec/` |
|----------|-------------------|
| Objetivo de negocio | `vision-y-alcance.md`, `capacidades-y-flujo-ats.md` (sección de fase) |
| Términos y nombres | `glosario-dominio.md` |
| Entidades y reglas | `modelo-dominio.md` |
| Límites técnicos por capa | `architecture/*.md` |
| Tenant y roles | `modelo-dominio.md` (Organization, Membership) |
| Idiomas de interfaz | `vision-y-alcance.md`, `architecture/frontend-react.md` |

## Salida esperada del agente

- **Cambios acotados** al alcance del ticket; sin “limpiezas” no pedidas.
- **Esquema Prisma** coherente con el modelo conceptual; migraciones nombradas y reversibles cuando aplique.
- **API REST** previsible: recursos alineados al glosario (`jobs`, `applications`, etc.); errores con códigos HTTP claros.
- **UI React** con flujos que reflejen estados del dominio (pipeline de solicitud), **recursos i18n** para ES y EN, y **contexto de organización** claro en rutas o estado global tras login.
- **Actualización de artefactos**: si el cambio introduce un concepto nuevo o renombra uno del glosario, **actualizar en la misma tarea** `glosario-dominio.md` y `modelo-dominio.md` (sigue siendo carpeta `spec/`).

## Calidad y sesgos en cribado / IA

- Cualquier **cribado automático** debe ser **explicable**: reglas versionadas, logs o campos de motivo; evitar cajas negras no contrastadas con la spec.
- No inventar integraciones reales sin stubs o sin variables de entorno documentadas en `architecture/infrastructure-docker.md` y ADRs.

## Checklist antes de dar por cerrada una tarea

- [ ] ¿Las entidades y relaciones siguen `modelo-dominio.md` o hay decisión registrada (ADR/CR)?
- [ ] ¿Los nombres en API y UI coinciden con `glosario-dominio.md`?
- [ ] ¿La capacidad de `capacidades-y-flujo-ats.md` queda cubierta o explícitamente diferida?
- [ ] ¿Prisma refleja el cambio y la correspondencia al final de `modelo-dominio.md` está actualizada?
- [ ] ¿Las consultas y mutaciones respetan el **tenant** y la **membresía** del usuario interno?
- [ ] ¿Las cadenas nuevas tienen **ES y EN**?

## Referencias

- [`README.md`](./README.md) — mapa de la carpeta `spec/`.
- [`adrs/README.md`](./adrs/README.md) — cuándo registrar decisiones duraderas.
