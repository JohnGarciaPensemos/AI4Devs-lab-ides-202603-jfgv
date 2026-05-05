# Visión y alcance

## Visión

**LTI** es una startup que conecta candidatos con empresas desarrollando el **ATS del futuro**: un sistema que cubre de extremo a extremo el ciclo de reclutamiento, desde la **creación y difusión de vacantes** hasta la **contratación y analítica**, centralizando candidatos y procesos en una única plataforma en lugar de herramientas y correos dispersos.

El producto software del repositorio (**Talent Tracking System / LTI**) materializa ese ATS sobre un stack web full-stack (React, Express, TypeScript, Prisma, PostgreSQL) según el README del proyecto.

## Objetivos

- Ofrecer a **reclutadores y empresas** un lugar único para **definir cargos**, **publicar** en múltiples canales, **recibir y cribar** solicitudes, **evaluar** con pruebas y entrevistas, y **cerrar** la contratación con expediente y métricas.
- Operar como plataforma **multi-empresa desde el primer despliegue útil**: cada organización tiene sus vacantes, datos de reclutamiento y configuración **aislados** del resto (véase [`modelo-dominio.md`](./modelo-dominio.md)).
- Reducir fricción operativa: menos revisión manual de correos, **filtrado asistido** de candidatos que no cumplen requisitos mínimos, y **coordinación** de entrevistas con calendario y recordatorios.
- Sentar bases de **analítica de reclutamiento** (tiempos, efectividad por fuente) para mejora continua del proceso.
- Ofrecer la interfaz de usuario en **español e inglés** desde el inicio (idioma seleccionable o según preferencia del usuario/navegador según se defina en UX).

## Alcance (in scope)

Áreas funcionales alineadas al ciclo de vida del reclutamiento en el ATS (detalle en [`capacidades-y-flujo-ats.md`](./capacidades-y-flujo-ats.md)):

1. **Planificación y difusión** — Creación estandarizada de puestos (perfil, requisitos, descripción); multidifusión a portales, redes y página de carreras.
2. **Captación y gestión de candidatos** — Recepción estructurada de CVs y datos de contacto; cribado automático o asistido (reglas, palabras clave u otros criterios definidos en spec).
3. **Evaluación y seguimiento** — Pruebas en línea (integración con plataformas externas cuando aplique); gestión de entrevistas con sincronización de calendario y recordatorios.
4. **Finalización del ciclo** — Selección, oferta, firma digital de contratos y expediente del nuevo empleado; **análisis y reportes** (métricas de tiempo de contratación, efectividad por fuente, etc.).

Además, desde el inicio del producto usable:

- **Internacionalización de la UI (ES + EN)** — cadenas externalizadas y revisión coherente con el [`glosario-dominio.md`](./glosario-dominio.md) en ambos idiomas.

## Fuera de alcance (out of scope) — propuesta inicial

Lo siguiente puede incorporarse más adelante; no se asume completado en la primera versión mínima salvo decisión explícita en `requirements/` o ADRs:

- **Sustituir** por completo a portales de empleo (LinkedIn, Indeed, etc.): el sistema **orquesta** publicación y enlaces, pero el propietario funcional de cada portal sigue siendo el tercero salvo integración acordada.
- **Reemplazar** plataformas de psicometría o retos técnicos: se prevé **integración**, no reimplementación interna de esos motores.
- **Programa de cumplimiento legal y privacidad exhaustivo** (p. ej. RGPD, leyes laborales locales, DPO, registro de actividades de tratamiento, flujos legales de portabilidad/borrado): **fase posterior**. En la fase actual se asumen solo buenas prácticas técnicas básicas (secretos, controles de acceso por organización) sin el paquete de gobernanza completo.
- App móvil nativa; el alcance actual es **aplicación web** según el stack del repositorio.

## Supuestos y dependencias

- Persistencia en **PostgreSQL**, típicamente levantada con **Docker Compose** en local según la raíz del repositorio y variables en `backend/.env`.
- **Varias empresas** usan el mismo despliegue: el modelo de datos y la API deben **delimitar siempre** el contexto de `Organization` para usuarios internos; las integraciones externas pueden ser por organización (credenciales por tenant cuando aplique).
- Integraciones externas (OAuth de calendarios, APIs de job boards, firma digital, proveedores de tests) **dependen de claves, contratos y entornos**; deben documentarse en ADRs y en la especificación de API cuando se implementen.
- Los actores principales del dominio son **empresa/organización**, **usuarios reclutadores**, **candidatos** y posiblemente **entrevistadores**; el detalle de roles y permisos evolucionará con el modelo de dominio y Prisma.

## Referencias

- Diagrama visual del flujo ATS: [`ATS.avif`](./ATS.avif).
- Desglose por fases y capacidades: [`capacidades-y-flujo-ats.md`](./capacidades-y-flujo-ats.md).
- README del repositorio (raíz) — stack y puesta en marcha.
- Historias y características: `docs/requirements/` (fuera de esta carpeta; enlaces desde trabajo de implementación).
