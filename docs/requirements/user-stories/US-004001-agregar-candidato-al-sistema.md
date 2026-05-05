# US-004001: Alta manual de candidato en el ATS

## Historia

Como **reclutador**,  
quiero **dar de alta un candidato en el sistema con sus datos de contacto y CV**,  
para **disponer de su perfil en la plataforma y poder vincularlo después a vacantes de mi organización sin depender del correo disperso**.

## Identificación

| Campo | Valor |
|-------|--------|
| **ID** | US-004001 |
| **Característica** | [FEAT-004 Captación — solicitudes y perfil de candidato](../features/FEAT-004-captacion-solicitudes-y-perfil-de-candidato.md) |
| **Prioridad sugerida** | Alta (primer slice vertical de captación manual) |

## Problema y alcance

### Qué resuelve

Hoy la especificación exige **centralizar candidatos** y datos de contacto en una base única ([`capacidades-y-flujo-ats.md`](../../spec/capacidades-y-flujo-ats.md), fase 2). Esta historia cubre el caso **reclutador carga candidato manualmente** (p. ej. talento captado fuera del portal de carreras), materializando la entidad **Candidate** del [`modelo-dominio.md`](../../spec/modelo-dominio.md).

### Incluido en esta historia

- Persistencia del perfil **`Candidate` global** (misma persona = un registro por **email único en toda la plataforma**, alineado a [`modelo-dominio.md`](../../spec/modelo-dominio.md)).
- Registro de **visibilidad** del candidato para la organización del reclutador mediante **`OrganizationCandidateLink`** (alta manual sin candidatura aún).
- Formulario en la SPA del reclutador con **validación** cliente y servidor.
- **Subida opcional** de CV en **PDF o DOCX** (validación MIME y tamaño).
- **i18n ES + EN** en textos de UI compartidos ([`implementacion-asistida-ia.md`](../../spec/implementacion-asistida-ia.md)).

### Fuera de alcance (diferido explícitamente)

- Crear **Application** (candidatura a una vacante concreta): historia posterior; aquí solo el **perfil maestro** del candidato en el tenant.
- **Parser de CV** (extracción automática de skills): no requerido ([FEAT-004](../features/FEAT-004-captacion-solicitudes-y-perfil-de-candidato.md)).
- Autenticación/login completo de producto: si aún no existe, usar **contexto de organización validado** según la sección *Supuestos de autenticación* más abajo.

---

## Modelo de datos (persistencia)

Referencias normativas: [`modelo-dominio.md`](../../spec/modelo-dominio.md), [`glosario-dominio.md`](../../spec/glosario-dominio.md).

**Principio:** `Candidate` **no** tiene `organizationId`. La persona puede postular a vacantes de **distintas** empresas; el **tenant** del reclutador se aplica al **listar** y **autorizar** acciones, no al “dueño” del registro de persona. Para esta historia (alta **sin** `Application`), la organización queda vinculada con **`OrganizationCandidateLink`**.

### Entidad `Candidate` (perfil global — creación o reutilización)

| Campo | Obligatorio | Tipo lógico | Reglas / notas |
|-------|-------------|---------------|------------------|
| `firstName` | Sí | string | No vacío tras trim; longitud máx. razonable (p. ej. 100). |
| `lastName` | Sí | string | Igual que `firstName`. |
| `email` | Sí | string (email) | Formato RFC 5322 simplificado; **único en toda la plataforma** (`@@unique([email])`). No existe unicidad por organización. |
| `phone` | No | string | Opcional; formato flexible o E.164 si el equipo lo estandariza. |
| `address` | No | string | Texto libre (líneas múltiples permitidas). |
| `educationSummary` | No | string | Resumen de formación (texto); autocompletado avanzado es mejora futura. |
| `experienceSummary` | No | string | Resumen de experiencia laboral. |
| `source` | No (default) | string / enum | Valor fijo recomendado para este flujo: `manual` o `recruiter_added` (analítica por fuente en evolución). |
| `cv` | No | archivo | PDF o DOCX; ver límites en NFR. Metadatos en BD según diseño (`cvStoredPath`, etc.). |

**Comportamiento si el email ya existe:** **no** crear otro `Candidate`. Reutilizar el registro existente; política de actualización de campos/CV: **última escritura desde este flujo de alta manual** actualiza los datos del perfil **o** solo completar campos vacíos — **elegir una** y documentarla en código; por defecto recomendado: **actualizar** nombre/teléfono/resúmenes y CV si el reclutador envía datos nuevos (confiar en el usuario interno autenticado).

### Entidad `OrganizationCandidateLink`

| Campo | Obligatorio | Notas |
|-------|-------------|--------|
| `organizationId` | Sí | Tenant del reclutador (validado por membresía). |
| `candidateId` | Sí | FK a `Candidate`. |
| — | — | `@@unique([organizationId, candidateId])`. Tras el alta, la org **ve** al candidato en sus listados aunque aún no exista `Application`. |

### Artefactos de almacenamiento del CV

- **Opción recomendada (MVP):** fichero en disco bajo directorio configurable (`UPLOAD_DIR`) con nombre único (UUID) y metadatos en BD (`cvOriginalFilename`, `cvMimeType`, `cvStoredPath`, `cvSizeBytes`).
- **Evitar:** confiar en el nombre de archivo del cliente para rutas; sanitizar y **no** servir uploads como estáticos sin control de acceso en historias futuras.

---

## API REST

Convenciones: [`backend-express.md`](../../spec/architecture/backend-express.md), [`docs/api/README.md`](../../api/README.md). Base URL de desarrollo documentada: `http://localhost:3010` (ajustar si el proyecto cambia el puerto).

### Contexto de organización (multi-tenant)

- El `organizationId` del reclutador **no** se confunde con “dueño” del `Candidate`: se usa para crear/consultar **`OrganizationCandidateLink`** y, en otros flujos, para filtrar por **`Application` → Job`**.
- Resolver `organizationId` desde **identidad del usuario + Membership** ([`implementacion-asistida-ia.md`](../../spec/implementacion-asistida-ia.md), principio 5); no confiar en valores arbitrarios del cliente.
- Hasta existir login real: middleware documentado que asocie peticiones autenticadas al tenant; en **solo desarrollo**, mecanismo explícito y acotado descrito en la tarea backend.

### Endpoints

#### `POST /api/v1/candidates`

- **Content-Type:** `multipart/form-data` (campos de texto + archivo opcional `cv`).
- **Efecto:** crea `Candidate` si el email es nuevo; si ya existe, reutiliza el registro y aplica la política de actualización acordada; en ambos casos asegura **`OrganizationCandidateLink`** para la organización del reclutador (crear si no existía; idempotente).
- **Respuesta 201:** se insertó un **nuevo** `Candidate` y el vínculo a la org quedó creado o confirmado.
- **Respuesta 200:** el `Candidate` **ya existía** (mismo email global); se actualizó según la política acordada y/o solo se creó/confirmó **`OrganizationCandidateLink`**.
- Documentar en `docs/api/` la convención elegida para que el frontend distinga “perfil nuevo” vs “perfil existente reutilizado” (p. ej. campo booleano en el cuerpo además del código HTTP).
- **Respuesta 400:** validación fallida (detalle por campo si se usa esquema Zod).
- **Respuesta 401/403:** sin contexto de usuario o sin membresía en la organización (cuando aplique middleware de auth).

#### `GET /api/v1/candidates` (mínimo para verificar el alta)

- Listado **paginado** restringido al tenant: candidatos que tienen **`OrganizationCandidateLink`** con esa org **o** (en evolución) **`Application`** a vacantes de esa org. Para US-004001 basta filtrar por **link** si aún no hay `Application`.
- Parámetros: `page`, `pageSize`, orden coherente (p. ej. por fecha del link o del candidato).

*Ejemplo conceptual (no normativo hasta existir OpenAPI):*

```http
POST /api/v1/candidates HTTP/1.1
Content-Type: multipart/form-data; boundary=----...

------...
Content-Disposition: form-data; name="firstName"

María
------...
Content-Disposition: form-data; name="cv"; filename="cv.pdf"
Content-Type: application/pdf

<binary>
------...--
```

---

## Frontend (React)

Referencia: [`frontend-react.md`](../../spec/architecture/frontend-react.md).

### Rutas y ubicación

| Elemento | Propuesta |
|----------|-----------|
| Ruta SPA | `/candidates/new` o `/recruiting/candidates/new` (alinear con la estructura de carpetas que adopte el equipo bajo `frontend/src/`). |
| Entrada desde dashboard | Botón o enlace **“Añadir candidato”** visible en la vista principal del reclutador (según diseño de navegación existente o mínima `App.tsx` hasta tener layout). |
| Llamadas HTTP | Servicio dedicado (p. ej. `frontend/src/api/candidates.ts`) centralizando `fetch`/`axios` y tipos. |

### i18n

- Todas las etiquetas, botones, mensajes de error y confirmación en **español e inglés** (archivos de recursos o estructura equivalente a `es.json` / `en.json`).

---

## Archivos y componentes a tocar (arquitectura)

| Capa | Ubicación prevista (repositorio) | Acción |
|------|----------------------------------|--------|
| Esquema y migración | `backend/prisma/schema.prisma`, `backend/prisma/migrations/` | Añadir `Organization` (si no existe), `Candidate` **sin** `organizationId`, `OrganizationCandidateLink`, `@@unique([email])` en `Candidate`, `@@unique([organizationId, candidateId])` en el link. |
| Servidor HTTP | `backend/src/index.ts` y/o nuevos `backend/src/routes/candidates.ts`, `backend/src/middleware/` | `express.json()` solo si se usa JSON; para multipart usar **multer** u otro multer-like con límites; montar router `/api/v1`. |
| Validación | `backend/src/` (p. ej. `schemas/candidate.ts`) | Esquema **Zod** alineado a la tabla de campos. |
| Cliente Prisma | Generado | `npx prisma generate` tras migración. |
| Frontend | `frontend/src/App.tsx` y nuevos componentes/páginas bajo convención del equipo | Formulario controlado, envío `FormData`, manejo de errores y estado de carga. |
| Tests backend | `backend/src/**/*.test.ts` o carpeta `tests/` | Petición HTTP al endpoint (supertest o equivalente). |
| Tests frontend | `frontend/src/**/*.test.tsx` | Validación de formulario y mensajes (RTL). |
| Documentación API | `docs/api/` | Añadir fragmento OpenAPI o README de recurso `candidates` + ejemplos. |
| Especificación dominio | `docs/spec/modelo-dominio.md` | Actualizar tabla de correspondencia Prisma al final del documento. |

---

## Criterios de aceptación

- [ ] Desde la UI del reclutador existe un camino claro (**botón o enlace**) al alta de candidato.
- [ ] El formulario incluye **nombre, apellidos, correo, teléfono, dirección, educación y experiencia** según la tabla de campos; obligatorios solo los marcados.
- [ ] Validación en cliente: email válido, obligatorios completos, archivo solo **PDF/DOCX** y por debajo del tamaño máximo acordado.
- [ ] Validación en servidor con los mismos criterios; respuestas **400** con detalle utilizable.
- [ ] **CV opcional**; si se adjunta, se persiste de forma segura y los metadatos quedan en BD.
- [ ] Tras éxito, mensaje de **confirmación** i18n; tras fallo de red o 5xx, mensaje de error comprensible i18n.
- [ ] **Email único global**: si el candidato ya existe, **no** se duplica la fila `Candidate`; se reutiliza y se confirma el vínculo con la organización (mensaje i18n claro para el reclutador, p. ej. “perfil ya existía; quedó asociado a su organización”).
- [ ] Listados y lecturas para el reclutador **solo** incluyen candidatos alcanzables por **`OrganizationCandidateLink`** (y en el futuro por `Application`) de su `organizationId` — **nunca** filtrar por un `organizationId` en `Candidate` porque no existe.
- [ ] Cadenas nuevas en **ES y EN**.

---

## Requisitos no funcionales

| Área | Requisito |
|------|-----------|
| **Seguridad** | Aislamiento multi-tenant en **consultas** (solo candidatos vinculados a la org del reclutador vía link o candidatura); no exponer rutas de fichero internas en JSON público; validar tipo MIME real del CV además de extensión cuando sea posible; límite de tamaño de subida (p. ej. 5–10 MB). Un reclutador de org A no debe listar perfiles solo existentes en org B salvo vínculo legítimo futuro (p. ej. misma persona con `Application` en ambas — entonces cada org ve lo que su proceso autoriza). |
| **Rendimiento** | Respuesta de creación sin bloqueos largos; para listados futuros, paginación obligatoria ([`data-prisma-postgres.md`](../../spec/architecture/data-prisma-postgres.md)). |
| **Privacidad / datos sensibles** | Tratar datos personales según [`data-prisma-postgres.md`](../../spec/architecture/data-prisma-postgres.md); sin programa RGPD completo en esta fase ([`vision-y-alcance.md`](../../spec/vision-y-alcance.md)). |
| **Accesibilidad** | Etiquetas asociadas a controles, foco en errores, contraste razonable en mensajes (WCAG como objetivo orientativo). |
| **Observabilidad** | Registrar errores de servidor sin volcar datos personales completos en logs. |

---

## Definición de hecho (DoD)

- Migración Prisma aplicada y modelo coherente con [`modelo-dominio.md`](../../spec/modelo-dominio.md).
- Endpoint(es) documentado(s) en `docs/api/` y servidor configurado con CORS/proxy si el frontend ya lo exige.
- Pruebas automatizadas mínimas ejecutadas (backend y/o frontend según tareas).
- Tabla de correspondencia al final de `modelo-dominio.md` actualizada para `Candidate`, `OrganizationCandidateLink` y `Organization`.
- Revisión rápida del checklist de [`implementacion-asistida-ia.md`](../../spec/implementacion-asistida-ia.md) (tenant, i18n, nombres del glosario).

---

## Tareas técnicas (input para asistentes IA)

### Tarea 1 — Datos: Prisma, modelo global de candidato y vínculo por organización

**Objetivo:** Persistir `Candidate` **sin** `organizationId`, con `email` único global, y `OrganizationCandidateLink` para visibilidad por tenant en altas manuales.

**Implementación:**

1. Extender `backend/prisma/schema.prisma` con `Organization` (si aún no existe), `Candidate` (campos acordados con la tabla de esta historia), **`@@unique([email])`**, y modelo **`OrganizationCandidateLink`** con `organizationId`, `candidateId`, `@@unique([organizationId, candidateId])` y relaciones FK.
2. Seed opcional: una `Organization` de desarrollo y datos mínimos para probar el link.
3. Migración nombrada (p. ej. `add_global_candidate_and_org_link`).
4. Actualizar tabla de correspondencia al final de [`modelo-dominio.md`](../../spec/modelo-dominio.md) (ya normativo en spec; verificar coherencia tras el cambio).

**Artefactos:** `schema.prisma`, migración SQL, `seed.ts` opcional, diff en `modelo-dominio.md` si el nombre Prisma difiere del concepto `OrganizationCandidateLink`.

**Pruebas:** migración en BD limpia; caso Prisma: dos organizaciones pueden compartir el mismo `candidateId` vía **dos links** si en el futuro se reutiliza el mismo email (en realidad un solo Candidate — probar que **un** Candidate tiene **dos** links a orgs distintas tras dos altas desde cada org).

**Documentación:** `modelo-dominio.md`; nota de seed en README backend o `docs/api/README.md` si aplica.

---

### Tarea 2 — Backend: API REST, validación, multipart y resolución de tenant (sin “dueño” de Candidate)

**Objetivo:** Exponer `POST /api/v1/candidates` y `GET /api/v1/candidates` con validación Zod, multipart, transacción que cree/actualice `Candidate` + `OrganizationCandidateLink`, y listados filtrados por org.

**Implementación:**

1. Dependencias (`zod`, `multer` o equivalente); directorio de uploads vía env.
2. Middleware de `organizationId` desde **Membership** (o stub solo desarrollo, documentado).
3. **POST:** en transacción: buscar `Candidate` por `email`; si no existe, `create`; si existe, `update` según política acordada en esta historia; luego `upsert` del **`OrganizationCandidateLink`**.
4. **GET:** `findMany` de candidatos **solo** donde exista link hacia la org del reclutador (join explícito), con paginación.
5. CORS/body parser según necesidad; códigos HTTP alineados a la sección API (201 vs 200 documentados).
6. Tests **supertest**: alta nueva; segundo POST mismo email desde **misma** org (idempotente link); POST desde **otra** org (mismo email) debe seguir un solo `Candidate` y **dos** links; validación y archivo inválido.

**Artefactos:** `routes/candidates.ts`, middleware, `schemas/candidate.ts`, tests, `.env.example`.

**Pruebas:** casos anteriores obligatorios para no regresar al modelo “email por organización”.

**Documentación:** `docs/api/` con cuerpos de ejemplo y semántica 200/201.

---

### Tarea 3 — Frontend: flujo UI, i18n, cliente API y pruebas

**Objetivo:** Pantalla de alta con UX clara, integración con backend y textos ES/EN.

**Implementación:**

1. Crear página/formulario de alta (componentes reutilizables si aplica); navegación desde el dashboard o entrada provisional acordada con el layout actual (`App.tsx`).
2. Cliente HTTP que construya `FormData` y llame a `POST /api/v1/candidates` (proxy CRA en `package.json` si hace falta para `/api`).
3. Estados: loading; **éxito** con mensaje i18n **diferenciado** si el backend indica perfil **nuevo** (201) frente a **reutilizado** (200); error de validación y error de red; accesibilidad básica (`label`, `aria-invalid`).
4. Archivos `es`/`en` (o mecanismo i18n elegido) con todas las cadenas nuevas.
5. Tests RTL: render del formulario, validación de email vacío, simulación de respuestas **201** y **200** (reutilización global) si el cliente expone esa rama.

**Artefactos:** componentes React, módulo `api/candidates.ts`, recursos i18n, tests, ajustes de proxy/CORS documentados.

**Pruebas:** tests de componente; smoke manual en navegador (alta + verificación en listado o respuesta JSON).

**Documentación:** enlace desde esta historia a capturas o nota en `frontend-react.md` solo si se formaliza estructura de carpetas nueva (cambio mínimo).

---

## Enlaces

| Tipo | Enlace |
|------|--------|
| Característica | [FEAT-004](../features/FEAT-004-captacion-solicitudes-y-perfil-de-candidato.md) |
| Especificación | [`vision-y-alcance.md`](../../spec/vision-y-alcance.md), [`capacidades-y-flujo-ats.md`](../../spec/capacidades-y-flujo-ats.md), [`modelo-dominio.md`](../../spec/modelo-dominio.md), [`glosario-dominio.md`](../../spec/glosario-dominio.md) |
| Implementación IA | [`implementacion-asistida-ia.md`](../../spec/implementacion-asistida-ia.md) |
| Arquitectura | [`stack-overview.md`](../../spec/architecture/stack-overview.md), [`backend-express.md`](../../spec/architecture/backend-express.md), [`data-prisma-postgres.md`](../../spec/architecture/data-prisma-postgres.md), [`frontend-react.md`](../../spec/architecture/frontend-react.md), [`infrastructure-docker.md`](../../spec/architecture/infrastructure-docker.md) |
| API | [`docs/api/README.md`](../../api/README.md) |
| Cambio / implementación | *(rellenar cuando exista CR o solicitud en `docs/implementation/`)* |

## Estado

Backlog | En curso | En revisión | Hecho
