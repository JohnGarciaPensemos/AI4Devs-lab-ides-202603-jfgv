# ATS Foundation

## Purpose

Define the baseline product vision, domain model, and architecture constraints for the LTI ATS.

## Baseline requirements

### Product scope

- The product covers the full recruiting lifecycle from job definition and distribution to hiring and reporting.
- The initial product is web-based.
- A complete legal/compliance program is explicitly out of scope for the first phase.

### Multi-tenant domain

- Organizations are the tenant boundary for recruiter-side recruiting data.
- Recruiter access must be constrained by organization membership and role.
- Candidate identity is platform-global and can be linked to multiple organizations through recruiting processes.

### Internationalization

- UI must support Spanish and English from the beginning.
- Product terms should be consistent across UI, API, and domain docs.
- When implementing recruiter-facing screens, the team MAY standardize on Material UI components and theming for consistent typography, spacing, and form controls; user-visible strings MUST remain in resource maps or equivalent i18n files for both languages.

### Architectural baseline

- Frontend: React.
- Backend: Node.js + Express + TypeScript.
- Data: Prisma + PostgreSQL.
- Local infrastructure: Docker Compose.

## Source mapping (from docs)

- `docs/spec/vision-y-alcance.md`
- `docs/spec/capacidades-y-flujo-ats.md`
- `docs/spec/glosario-dominio.md`
- `docs/spec/modelo-dominio.md`
- `docs/spec/architecture/stack-overview.md`
- `docs/spec/architecture/frontend-react.md`
- `docs/spec/architecture/backend-express.md`
- `docs/spec/architecture/data-prisma-postgres.md`
- `docs/spec/architecture/infrastructure-docker.md`
- `docs/spec/implementacion-asistida-ia.md`

## Notes

This spec is the OpenSpec baseline abstraction of the previous `docs/spec/` package. Keep future updates in OpenSpec and reference `docs/` only when historical context is needed.
