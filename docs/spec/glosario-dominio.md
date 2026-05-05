# Glosario de dominio

> Mantener sincronizado con nombres en base de datos (Prisma), API (Express) y textos de la UI (React). Los nombres técnicos sugeridos en inglés son convención para código. Las **etiquetas visibles** de la aplicación deben existir en **español e inglés** (recursos i18n); el glosario puede documentar el término canónico en un idioma y la equivalencia en el otro cuando difiera.

## Actores y organización

| Término | Definición | Uso en sistema |
|---------|------------|------------------|
| **LTI** | Nombre de la startup y del producto *Talent Tracking System* en este repositorio. | Marca, documentación, metadatos. |
| **ATS** | *Applicant Tracking System*: software de seguimiento de candidatos y procesos de selección. | Descripción de producto, no suele ser nombre de tabla. |
| **Empresa / Organización** | Entidad empleadora que publica vacantes y gestiona procesos; **tenant** del sistema. | Modelo de datos obligatorio desde el inicio (`Organization`), aislamiento de datos entre empresas. |
| **Membresía (Membership)** | Vincula un **usuario interno** con una **organización** y su rol en esa empresa. | Tabla de unión; autorización por tenant; permite en el futuro un usuario en varias organizaciones. |
| **Reclutador** | Usuario interno que crea vacantes, revisa candidatos y coordina el proceso. | Rol, permisos, pantallas de backoffice. |
| **Candidato** | Persona que puede aplicar a vacantes de **una o varias** organizaciones en el ATS. **No** “pertenece” a la empresa que publica la vacante: el vínculo con cada organización reclutadora es por **candidatura** (`Application`) a una vacante concreta; el perfil maestro (`Candidate`) es **compartido a nivel plataforma** (p. ej. un mismo correo = un registro). La situación laboral actual (empleado en otra empresa, desempleado, etc.) **no** se modela como `Organization` en el dominio salvo decisión explícita futura. | `Candidate`; datos personales y CV; ver [`modelo-dominio.md`](./modelo-dominio.md) (`OrganizationCandidateLink` para altas manuales sin candidatura). |
| **Entrevistador** | Usuario interno o externo que participa en entrevistas agendadas. | Calendario, panel de entrevista, permisos limitados. |

## Vacante y publicación

| Término | Definición | Uso en sistema |
|---------|------------|------------------|
| **Vacante / Puesto (Job)** | Oferta de empleo con título, descripción, requisitos y metadatos de publicación. | `Job` / `JobPosting`; CRUD y listados. |
| **Requisito** | Condición mínima (título, experiencia, habilidad) asociada a la vacante para describir el perfil y **cribar**. | Entidad o JSON estructurado; reglas de matching. |
| **Canal de publicación** | Destino de la vacante: portal (LinkedIn, Indeed), red social, carreras propias, etc. | `Channel` o configuración; trazabilidad de publicación. |
| **Multidifusión (Job posting)** | Acción de publicar o sincronizar la misma vacante en varios canales desde el ATS. | Flujo, cola o integraciones; no confundir con un solo “post” en un solo sitio. |
| **Página de carreras (Careers site)** | Sitio o ruta pública donde la empresa lista vacantes. | Frontend público o subdominio; SEO y branding. |

## Candidatura y pipeline

| Término | Definición | Uso en sistema |
|---------|------------|------------------|
| **Solicitud / Candidatura (Application)** | Registro de un candidato interesado en **una** vacante concreta, con CV, datos y estado en el pipeline. | `Application`; clave para funnel y reportes. |
| **Fuente (Source)** | Procedencia del candidato o de la solicitud (ej. LinkedIn, referido, feria). | Campo en `Application` o `Candidate` para analítica de efectividad. |
| **Estado de solicitud** | Etapa del proceso (ej. recibida, en revisión, entrevista, oferta, contratado, rechazada). | Máquina de estados; define KPIs y permisos. |
| **Cribado automático** | Evaluación asistida por reglas o modelo para filtrar o priorizar sin revisión manual total. | Servicio de dominio, logs de decisión; transparencia de criterios. |
| **CV / Currículum** | Documento o extracto estructurado del perfil profesional del candidato. | Almacenamiento de archivo y/o campos parseados. |

## Evaluación y cierre

| Término | Definición | Uso en sistema |
|---------|------------|------------------|
| **Prueba en línea (Online test)** | Evaluación técnica o psicométrica, a menudo en plataforma externa. | Enlace o ID externo, resultado, fecha, puntuación. |
| **Entrevista (Interview)** | Cita agendada entre candidato y panel, con posible enlace a calendario. | `Interview`, participantes, slot de tiempo, recordatorios. |
| **Oferta (Offer)** | Propuesta formal de contratación vinculada a la solicitud. | Estado, fechas, documentos. |
| **Contratación (Hire)** | Cierre exitoso: candidato acepta y pasa a empleado con expediente. | Estado final; enlace a expediente y firma. |
| **Firma digital** | Consentimiento y firma de contrato u oferta vía proveedor o flujo interno. | Integración, hash de documento, estado legal (alcance según producto). |
| **Expediente del empleado** | Conjunto de documentos e información del nuevo ingreso. | Almacenamiento, metadatos, acceso restringido. |

## Analítica

| Término | Definición | Uso en sistema |
|---------|------------|------------------|
| **Tiempo de contratación (Time to hire)** | Días entre apertura de vacante (o primera solicitud) y **contratación**. | Métricas, reportes. |
| **Efectividad por fuente** | Tasas de conversión o calidad por canal de captación. | Agregaciones por `Source`. |

## Notas

- Si un término cambia, actualizar este archivo y las historias o CRs en `docs/requirements/`.
- Para decisiones de nombres en API (singular/plural, recursos REST), alinear con `docs/api/` cuando exista OpenAPI.
- **Idiomas UI (ES + EN)**: mantener claves de traducción estables; evitar concatenar frases con datos intercalados que rompan gramática en uno de los idiomas.
- El **cumplimiento legal y privacidad exhaustivos** (RGPD, etc.) quedan para una **fase posterior**; el aislamiento por organización sigue siendo requisito técnico de producto.
