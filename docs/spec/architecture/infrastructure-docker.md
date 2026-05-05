# Infraestructura — Docker Compose

## Uso en el proyecto

- `docker-compose.yml` en la raíz para PostgreSQL (y otros servicios si se añaden).

## Servicios esperados (evolución)

| Servicio | Rol actual / futuro |
|----------|---------------------|
| **PostgreSQL** | Base principal del ATS. |
| **(Futuro) Redis** | Colas, rate limiting o caché si la multidifusión o el cribado lo requieren. |
| **(Futuro) Almacenamiento de objetos** | CV y documentos (local MinIO o S3 en la nube). |

## Variables de entorno relevantes para el ATS

Documentar en implementación (sin commitear secretos):

| Variable | Uso típico |
|----------|------------|
| `DATABASE_URL` | Cadena Prisma a PostgreSQL. |
| `JWT_SECRET` / sesión | Si se añade auth de reclutadores/candidatos. |
| `LINKEDIN_*`, `INDEED_*`, etc. | APIs de portales cuando existan integraciones. |
| `GOOGLE_CALENDAR_*`, `MICROSOFT_GRAPH_*` | Calendario para entrevistas. |
| `SIGNING_PROVIDER_*` | Firma digital u ofertas. |
| `FILE_STORAGE_*` | Bucket o ruta para CV. |

Cada familia de variables debería tener una entrada correspondiente en ADRs cuando la integración sea real.

## Entornos

- **Local**: Docker Compose + backend `npm run dev` + frontend `npm start` según README del repositorio.
- **Producción**: definir despliegue, backups de PostgreSQL y rotación de secretos (fuera del alcance de este archivo hasta que se elija plataforma).

_Ver también el README principal del repositorio para comandos `docker-compose up` / `down`._
