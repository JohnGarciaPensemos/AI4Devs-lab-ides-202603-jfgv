# User Story US-004001

## Purpose

Preserve and operationalize the existing user story baseline in OpenSpec format for future changes.

## Story

As a recruiter, I want to manually register a candidate (contact information and CV), so I can keep a reusable candidate profile in the platform and later connect that candidate to vacancies in my organization.

## Requirements baseline

### Domain and tenancy model

- `Candidate` is a platform-global identity and should not be organization-owned.
- Organization-scoped visibility for manually added candidates is handled through an organization-candidate link model.
- **Production target:** recruiter tenant context from authenticated **membership**. **MVP (US-004001 shipped):** documented non-production resolution (optional header + dev org bootstrap); see capability `candidate-manual-intake` and archived change design decision 5.

### API baseline

- Candidate create endpoint accepts structured candidate fields and optional CV upload.
- Existing candidate by global email should not create duplicates.
- API responses should distinguish between newly created and reused candidate profile behavior.

### UI baseline

- Provide a clear recruiter flow to add candidate profiles.
- Validate required fields and file constraints in client and server.
- Include user-facing strings in Spanish and English.

### Quality baseline

- Include backend and frontend automated tests for core happy paths and validation errors.
- Preserve domain-to-implementation traceability in architecture and API docs.

## Source mapping (from docs)

- `docs/requirements/user-stories/US-004001-agregar-candidato-al-sistema.md`
- `docs/requirements/features/FEAT-004-captacion-solicitudes-y-perfil-de-candidato.md`
- `docs/spec/modelo-dominio.md`
- `docs/spec/capacidades-y-flujo-ats.md`
- `docs/spec/implementacion-asistida-ia.md`
- `docs/spec/architecture/backend-express.md`
- `docs/spec/architecture/frontend-react.md`
- `docs/spec/architecture/data-prisma-postgres.md`

## Notes

Use this spec as the baseline when opening OpenSpec changes that implement manual candidate intake or related candidate profile workflows.

## Normative binding (post-delivery)

### Requirement: US-004001 delivery binding

The implementation of user story **US-004001** MUST satisfy all requirements in `openspec/specs/candidate-manual-intake/spec.md`. Behavior MUST remain aligned with `docs/requirements/user-stories/US-004001-agregar-candidato-al-sistema.md` unless capability specs explicitly override it.

#### Scenario: Acceptance checklist coverage

- **WHEN** the change is ready for review
- **THEN** acceptance criteria from US-004001 (UI entry point, validation, i18n, tenant isolation, global email reuse) MUST be covered by implementation and tests or explicitly deferred in tasks with rationale
