## Why

Recruiters capture candidates outside the careers portal (email, events, referrals). Without a first-class manual intake flow, candidate data stays fragmented and contradicts the ATS goal of a single centralized candidate database. This change delivers the first vertical slice for FEAT-004 by letting a recruiter create or reuse a global candidate profile and link it to their organization before any job application exists.

## What Changes

- Add Prisma models for `Organization` (if missing), global `Candidate` (unique email platform-wide, no `organizationId`), and `OrganizationCandidateLink` (`@@unique([organizationId, candidateId])`) for tenant visibility on manual intake.
- Expose `POST /api/v1/candidates` (`multipart/form-data`) and paginated `GET /api/v1/candidates` scoped to the recruiter organization via the link table; **201** when a new candidate row is created, **200** when an existing candidate is reused/updated per agreed policy (last-write wins for profile fields and optional CV from this flow).
- Add a React screen to submit the form with client-side validation, optional PDF/DOCX upload (size limits per NFR), and Spanish/English strings.
- Add automated tests (backend HTTP tests; frontend RTL smoke/validation) and API documentation under `docs/api/`.
- Update `docs/spec/modelo-dominio.md` Prisma mapping table after schema names are finalized.

**Out of scope**

- Creating an `Application` (application to a specific job).
- CV parsing / skill extraction.
- Full production auth; until then, organization context must be resolved via membership or a **development-only** stub documented in code and `design.md`.

## Capabilities

### New Capabilities

- `candidate-manual-intake`: Manual recruiter flow to create or reuse a global candidate, link to organization, optional CV storage, REST API contract, list filtering by tenant, and localized UI.

### Modified Capabilities

- `ats-user-story-us-004001`: Baseline user story already exists under `openspec/specs/`; this change operationalizes it with normative requirements and scenarios in the change delta specs (no conflicting product direction change).

## Impact

- **Backend**: `backend/prisma/schema.prisma`, migrations, Express routes/middleware, validation (Zod), file upload handling, env (`UPLOAD_DIR`, limits), tests.
- **Frontend**: New page/route, API client, i18n resources, tests, possible CRA proxy for `/api`.
- **Docs**: `docs/api/` examples; `docs/spec/modelo-dominio.md` correspondence table.
- **Cross-cutting**: Multi-tenant isolation on reads/writes; i18n for all new UI copy; security around uploads (MIME/size, no internal path leakage).
