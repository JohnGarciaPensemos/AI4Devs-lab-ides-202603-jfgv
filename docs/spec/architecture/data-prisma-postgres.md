# Datos — Prisma y PostgreSQL

## Rol de Prisma

- ORM y migraciones respecto al esquema en `backend/prisma/schema.prisma`.
- Cliente generado para uso desde Express.

## PostgreSQL

- Desarrollo local habitualmente vía `docker-compose` en la raíz del proyecto.
- Credenciales y nombre de base según `backend/.env` (no commitear secretos).

## Modelado orientado al ATS

Prioridades sugeridas al **expandir el esquema** (coherente con [`../modelo-dominio.md`](../modelo-dominio.md)):

1. **Organization** y **Membership** (usuarios internos y roles **por** organización). Multi-empresa es requisito desde el inicio: índices compuestos o `organizationId` en tablas de negocio según el diseño elegido.
2. **Job** con `organizationId` y campos para requisitos estructurados o JSON validado en aplicación.
3. **`Candidate`** (perfil **global**, típicamente `email` **único** a nivel plataforma; **sin** `organizationId`) y **`Application`** como núcleo del pipeline; índices por `jobId`, `status`, `source`, fechas. Para altas manuales de reclutador **sin** candidatura aún, puede usarse **`OrganizationCandidateLink`** (`organizationId` + `candidateId`) para visibilidad por tenant sin contradecir el modelo de persona global.
4. **JobPublication** para auditoría de multidifusión.
5. **ScreeningResult**, **Interview**, **OnlineTestResult**, **Offer** según orden de entrega de valor.

## Datos sensibles

- **Datos personales de candidatos** y CV: considerar encriptación en reposo o al menos control de acceso estricto por rol **y por organización** (definir en implementación y ADRs).
- **Retención** y borrado: políticas a acordar con negocio (no codificar solo “por defecto”). Un **programa de cumplimiento legal exhaustivo** (p. ej. RGPD) es **fase posterior** según visión del producto.


## Flujo recomendado ante cambios de dominio

1. Actualizar [`../modelo-dominio.md`](../modelo-dominio.md) y consenso con el equipo.
2. Modificar el esquema Prisma y generar migración.
3. Actualizar API y documentación en `docs/api/`.
4. Reflejar cambios en historias o CRs vinculadas.

## Rendimiento

- Listados de solicitudes pueden crecer rápido: paginación obligatoria; índices para filtros frecuentes.
- Reportes pesados: evitar bloquear peticiones interactivas (jobs asíncronos o vistas SQL dedicadas).
