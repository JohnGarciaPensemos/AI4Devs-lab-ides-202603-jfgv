# Modelo de dominio

> Describe entidades, relaciones e invariantes de negocio coherente con [`capacidades-y-flujo-ats.md`](./capacidades-y-flujo-ats.md). Debe evolucionar junto a `backend/prisma/schema.prisma`.

## Diagrama conceptual

Referencia visual del flujo de negocio (macro): [`ATS.avif`](./ATS.avif).

```mermaid
erDiagram
  Organization ||--o{ Membership : has
  User ||--o{ Membership : has
  Organization ||--o{ Job : publishes
  Job ||--o{ JobPublication : has
  Job ||--o{ Application : receives
  Candidate ||--o{ Application : submits
  Organization ||--o{ OrganizationCandidateLink : tracks
  Candidate ||--o{ OrganizationCandidateLink : introduced_to
  Application ||--o{ ScreeningResult : has
  Application ||--o{ OnlineTestResult : has
  Application ||--o{ Interview : schedules
  Application ||--o{ Offer : may_have
  Organization {
    string name
    string slug
  }
  Membership {
    string role
  }
  Job {
    string title
    string description
    string status
  }
  Candidate {
    string email
    string name
  }
  Application {
    string status
    string source
  }
```

Este diagrama es **orientativo** para implementación: los nombres finales de modelos Prisma pueden diferir, pero **multi-empresa es requisito desde el inicio**: toda entidad de negocio **del proceso de reclutamiento de una empresa** (vacante, publicación, solicitud a esa vacante, etc.) debe enlazar a `Organization` (directa o indirectamente). **`Candidate` es una excepción intencional**: representa a la **persona** en la plataforma; **no** “pertenece” a la organización que publicó una vacante ni modela el empleador actual del candidato en el mundo real (puede estar en otra empresa, desempleado, etc.). El aislamiento por tenant para datos del reclutador se cumple vía **`Job` → `Application`** y, cuando haga falta dar de alta un perfil **sin** candidatura aún, vía **`OrganizationCandidateLink`** (o nombre equivalente). La tabla **`Membership`** modela qué usuarios internos actúan en qué organización y con qué rol.

Si en el futuro un mismo usuario pudiera participar en varias organizaciones, el vínculo es vía **Membership**, no duplicando cuentas.

## Contextos delimitados (bounded contexts)

| Contexto | Responsabilidad | Ejemplos de agregado |
|----------|-----------------|----------------------|
| **Identidad y organización** | Empresa, usuarios internos, pertenencia y roles (**multi-tenant**). | `Organization`, `User`, `Membership`, roles/permisos. |
| **Vacantes y publicación** | Definición del puesto y salida a canales. | `Job`, `JobPublication`, `Channel`. |
| **Candidatos y solicitudes** | Persona, CV, candidatura por vacante, cribado. | `Candidate`, `Application`, `ScreeningResult`, adjuntos. |
| **Evaluación** | Pruebas externas y entrevistas. | `OnlineTestResult`, `Interview`. |
| **Cierre y expediente** | Oferta, contratación, documentos. | `Offer`, `EmployeeFile` / documentos. |
| **Analítica** | Vistas o jobs de agregación sobre solicitudes y tiempos. | Materializaciones, consultas de reporting. |

## Entidades (conceptuales)

| Entidad / agregado | Descripción | Responsabilidad principal |
|--------------------|-------------|---------------------------|
| **Organization** | Empresa que contrata (**tenant**). | Aislamiento estricto de datos de reclutamiento; branding de carreras; configuración por empresa. |
| **Membership** | Relación **Usuario ↔ Organización** con rol (reclutador, admin de org, etc.). | Autorización dentro del tenant; soporte a usuarios en múltiples orgs si el producto lo permite. |
| **User** | Cuenta de acceso al sistema (reclutador, admin global opcional, etc.). | Autenticación; alcance efectivo se deriva de `Membership`. |
| **Job** | Vacante con requisitos y texto de publicación. | Ciclo de vida de la oferta; base para cribado. |
| **JobPublication** | Intento o registro de publicación en un canal concreto. | Auditoría de multidifusión. |
| **Channel** | Tipo de destino (Indeed, LinkedIn, careers…). | Catálogo configurable de integraciones. |
| **Candidate** | Persona que puede tener **varias** **Applications** a vacantes de **distintas** organizaciones. | Datos maestros y CV **compartidos a nivel plataforma**; identidad estable (p. ej. email único global en el ATS). |
| **OrganizationCandidateLink** | Registro de que una organización **conoce** o **dio de alta** a un candidato en su contexto operativo **sin** depender de una vacante concreta (p. ej. alta manual previa a asignar proceso). | Visibilidad y trazabilidad por tenant en listados internos; **no** implica que el candidato “sea empleado” de esa organización. |
| **Application** | Relación Candidato ↔ Job en un proceso con estado. | Pipeline, fuente, historial de etapas; **ancla el tenant** al `organizationId` de la vacante. |
| **ScreeningResult** | Resultado del cribado (pasa/no pasa, score, motivos). | Trazabilidad y mejora de reglas. |
| **OnlineTestResult** | Enlace o resultado de prueba externa. | Evaluación objetiva asociada a la solicitud. |
| **Interview** | Evento con fecha, participantes y estado. | Coordinación y recordatorios. |
| **Offer** | Oferta formal y su estado. | Puente hacia contratación. |
| **Hire / EmployeeRecord** | Contratación cerrada y expediente mínimo. | Cierre de ciclo y documentación. |

## Relaciones (reglas)

- **Aislamiento por organización**: consultas y comandos de usuarios internos deben estar **acotados al `organizationId`** autorizado (salvo operaciones de plataforma explícitas y auditadas). No mezclar vacantes, solicitudes ni reportes entre tenants.
- Un usuario interno opera en una organización concreta mediante **Membership**; el sistema no debe inferir el tenant solo por `User` sin comprobar pertenencia activa.
- Un **Candidate** **no** lleva `organizationId`: la misma persona puede postular o ser gestionada en procesos de **varias** empresas clientes del ATS. La **relación con una organización reclutadora** es siempre a través de **Application** (candidatura a una vacante de esa org) y/o de **`OrganizationCandidateLink`** (p. ej. talento incorporado manualmente al pool de una org antes de crear una candidatura).
- **Email del candidato**: **único en toda la plataforma** (un solo registro `Candidate` por dirección de correo), para evitar duplicar identidades. **No** se usa unicidad por organización.
- Un **Candidate** puede tener **varias** **Applications** (a distintas **Jobs**, posiblemente de distintas **Organizations**); cada **Application** es **única** por par (candidato, vacante) salvo regla explícita de re-aplicación.
- Una **Job** pertenece a una **Organization**; todas las **Applications** de esa vacante heredan el contexto organizacional.
- **ScreeningResult**, **OnlineTestResult** e **Interview** se anclan preferentemente a **Application** para mantener el hilo del proceso.
- **JobPublication** enlaza **Job** con **Channel** y guarda metadatos de envío (fecha, id externo, error).

## Reglas de negocio (iniciales)

1. **Transición de estados**: los cambios de estado de `Application` deben ser **válidos** según una máquina de estados definida (a documentar por etapa de producto).
2. **Cribado**: si el cribado automático rechaza o marca como no apto, debe quedar **registro** de criterios aplicados (versión de reglas o motivo legible).
3. **Multidifusión**: publicar no debe borrar la vacante localmente; fallos en un canal deben poder **reintentarse** sin duplicar la verdad de negocio en `Job`.
4. **Contratación**: pasar a estado “contratado” implica **oferta aceptada** y bloqueo de estados previos incoherentes (no volver a “solo recibida” sin política de re-apertura).
5. **Identidad de candidato**: el correo identifica al **mismo** `Candidate` en todo el ATS; si una segunda organización interactúa con esa persona, debe reutilizarse el registro existente (y crear `Application` o `OrganizationCandidateLink` según el flujo), no duplicar filas por tenant.

## Correspondencia con Prisma

El esquema actual del repositorio es mínimo; la tabla siguiente se actualiza cuando se añadan modelos.

| Concepto de dominio | Modelo Prisma actual | Notas |
|---------------------|----------------------|-------|
| Usuario genérico | `User` | Relacionado con `Membership` hacia `Organization`. |
| Organization | `Organization` | Multi-tenant root; `slug` único. |
| Membership | `Membership` | `@@unique([userId, organizationId])`; rol en `role`. |
| Job | *(pendiente)* | Debe incluir `organizationId`. |
| Candidate | `Candidate` | Tabla `candidates`; **global** (sin `organizationId`); `email` **único**; metadatos de CV opcionales (`cv_*`). |
| OrganizationCandidateLink | `OrganizationCandidateLink` | Tabla `organization_candidate_links`; `@@unique([organizationId, candidateId])`. |
| Application | *(pendiente)* | Hereda tenant vía `Job`; validar en capa de servicio. |
| Resto de entidades | *(pendiente)* | Añadir según prioridad de MVP; revisar siempre `organizationId` o relación transitiva. |
