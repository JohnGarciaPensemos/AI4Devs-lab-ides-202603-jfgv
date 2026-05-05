# Capacidades y flujo del ATS

Este documento describe **qué** debe hacer el producto según la visión de LTI, organizado por **fases del ciclo de reclutamiento**. Complementa el diagrama en [`ATS.avif`](./ATS.avif). Sirve de mapa para derivar características, historias de usuario y contratos técnicos.

## Resumen del ciclo

```mermaid
flowchart TD
  P1[1. Planificación y difusión]
  P2[2. Captación y gestión]
  P3[3. Evaluación y seguimiento]
  P4[4. Finalización del ciclo]
  P1 --> P2 --> P3 --> P4
  P4 -.->|analítica| P1
```

La analítica atraviesa todas las fases aunque se sitúe conceptualmente en el cierre y la mejora continua.

---

## 1. Planificación y difusión

En esta fase el software actúa como herramienta de **creación y marketing de talento**.

| Capacidad | Descripción | Resultado observable |
|-----------|-------------|----------------------|
| **Creación de puestos (Creating jobs)** | Los reclutadores definen **perfiles**, **requisitos** y **descripciones** de cargo de forma **estandarizada** (plantillas, secciones coherentes entre vacantes). | Vacantes creadas y editables con información completa para publicación y cribado. |
| **Multidifusión (Job posting)** | Con **mínima fricción** (p. ej. un flujo centralizado), el ATS **publica** la vacante en **múltiples canales**: portales (LinkedIn, Indeed), **redes sociales** y la **página de carreras** de la empresa. | Una misma vacante gestionada en el ATS con **destinos** configurados y trazabilidad de publicación (auditoría básica al menos en MVP avanzado). |

**Notas para especificación técnica**

- La multidifusión puede ser **progresiva**: primero “página de carreras” propia y enlaces, después integraciones API con terceros según ADRs.
- Los **requisitos** definidos aquí alimentan el **cribado** en la fase 2.

---

## 2. Captación y gestión de candidatos

El sistema **centraliza** la entrada de candidatos en **una base de datos** unificada.

| Capacidad | Descripción | Resultado observable |
|-----------|-------------|----------------------|
| **Recepción de solicitudes** | Recopila **CVs** y **datos de contacto** por canales conectados al ATS, reduciendo dependencia de **correos dispersos**. | Candidatos y solicitudes **registrados** con origen (fuente) y estado. |
| **Cribado automático (Applications reviewed)** | Mediante **reglas configurables** (p. ej. palabras clave, cumplimiento de requisitos mínimos, puntuación simple), el sistema **prioriza o descarta** candidatos que no cumplen el mínimo acordado. | Lista de candidatos **filtrada/clasificada**; registro de **criterios** aplicados para trazabilidad y mejora. |

**Notas**

- El “algoritmo” debe especificarse en implementación: reglas explícitas vs. modelo ML es una **decisión de producto/técnica** (candidata a ADR).
- Debe evitarse **sesgo no auditable**: documentar criterios en spec y pruebas.

---

## 3. Evaluación y seguimiento

El ATS actúa como herramienta de **colaboración** y **evaluación técnica**.

| Capacidad | Descripción | Resultado observable |
|-----------|-------------|----------------------|
| **Pruebas en línea (Online tests)** | Integración con **plataformas de psicometría** o **retos técnicos** (p. ej. programación) para **calificación objetiva** vinculada al proceso de la vacante/candidato. | Resultados de prueba **asociados** al expediente de solicitud; estado de envío y recepción. |
| **Gestión de entrevistas (Interviews scheduled)** | **Sincronización con calendarios** (Google, Outlook u otros acordados) para **agendar** candidatos y **paneles** de entrevistadores; **recordatorios** a ambas partes. | Eventos de entrevista con participantes, horario y confirmación; notificaciones según política definida. |

**Notas**

- Las integraciones de calendario y tests suelen ser **adaptadores externos**; el dominio debe modelar **referencias** y **estados**, no replicar toda la lógica del proveedor.

---

## 4. Finalización del ciclo

Cierre del proceso y **transición** hacia RR. HH. / operaciones.

| Capacidad | Descripción | Resultado observable |
|-----------|-------------|----------------------|
| **Selección y contratación (Selected applicants are hired)** | Gestión de **oferta formal**, **firma digital** de contratos y **almacenamiento** del expediente del nuevo empleado. | Estado “contratado”, documentos asociados y fechas clave. |
| **Análisis y reportes** | Métricas tales como **tiempo medio de contratación**, **efectividad por fuente** de reclutamiento y otros KPIs acordados. | Reportes o exportaciones; datos mínimos para calcular funnel y tiempos por etapa. |

---

## Capacidades transversales

| Área | Descripción |
|------|-------------|
| **Identidad y organización** | Empresa, usuarios internos (reclutadores, entrevistadores) y candidatos; permisos por rol (detalle en evolución del modelo). |
| **Notificaciones** | Email y/o in-app para solicitudes, cribado, entrevistas y ofertas según política. |
| **Auditoría y trazabilidad** | Cambios de estado de solicitud, publicaciones y decisiones de cribado para soporte y cumplimiento básico. |

---

## Trazabilidad sugerida

| Fase | Documentos de dominio principales |
|------|-----------------------------------|
| 1–4 | [`modelo-dominio.md`](./modelo-dominio.md), [`glosario-dominio.md`](./glosario-dominio.md) |
| Contratos HTTP | `docs/api/` (fuera de `spec/`) |
| Decisiones fuertes | [`adrs/`](./adrs/) |
