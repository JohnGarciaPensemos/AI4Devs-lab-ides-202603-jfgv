## ADDED Requirements

### Requirement: Global candidate profile with organization link

The system MUST persist a platform-global `Candidate` without an `organizationId`. The system MUST persist an `OrganizationCandidateLink` with `@@unique([organizationId, candidateId])` so a recruiter organization can see manually introduced candidates before any `Application` exists.

#### Scenario: Create new candidate and link

- **WHEN** a recruiter submits valid profile data with an email that does not exist
- **THEN** the system MUST create one `Candidate` row, create or confirm an `OrganizationCandidateLink` for the recruiter organization, and respond with **201** and `created: true`

#### Scenario: Reuse candidate by email and ensure link

- **WHEN** a recruiter submits valid profile data with an email that already exists
- **THEN** the system MUST NOT create a second `Candidate` for that email, MUST apply the agreed update policy (last-write wins for profile fields and optional CV from this flow), MUST upsert the `OrganizationCandidateLink`, and MUST respond with **200** and `created: false`

### Requirement: Manual intake API

The system MUST expose `POST /api/v1/candidates` accepting `multipart/form-data` with text fields per the user story and an optional `cv` file. The system MUST expose paginated `GET /api/v1/candidates` returning only candidates linked to the recruiter organization via `OrganizationCandidateLink` (and later via `Application` when implemented). Invalid input MUST yield **400** with field-level detail when using Zod.

#### Scenario: Upload optional CV

- **WHEN** a recruiter attaches a CV within configured size and allowed types (PDF or DOCX)
- **THEN** the system MUST store the file according to the disk-backed MVP design and MUST persist metadata needed for traceability on the candidate record

#### Scenario: Reject invalid CV

- **WHEN** a recruiter attaches a file over the size limit or with a disallowed type
- **THEN** the system MUST respond with **400** and MUST NOT persist partial candidate data beyond the transaction rules defined in code

#### Scenario: Paginated tenant list

- **WHEN** a recruiter requests `GET /api/v1/candidates` with pagination parameters
- **THEN** the system MUST return only candidates visible through `OrganizationCandidateLink` for that organization and MUST not include candidates-only-visible-to-other-tenants

### Requirement: Recruiter intake user interface

The system MUST provide a recruiter-facing React flow to submit manual candidate intake using `FormData`, including required fields (`firstName`, `lastName`, `email`) and optional fields per the user story. The system MUST validate on the client before submit. The system MUST surface success and error messages in **Spanish and English**.

#### Scenario: Differentiate new vs reused candidate

- **WHEN** the API responds with **201** vs **200** (or equivalent `created` flag)
- **THEN** the UI MUST show distinct success copy for new profile vs reused global profile linked to the organization

### Requirement: Automated verification

The system MUST include automated tests for backend HTTP behavior (including duplicate email across organizations sharing one `Candidate`) and frontend tests covering required-field validation and success branches where feasible.

#### Scenario: Regression guard for global email

- **WHEN** two organizations manually add the same email
- **THEN** automated tests MUST assert there is a single `Candidate` and two `OrganizationCandidateLink` rows

### Requirement: Documentation and domain traceability

The system MUST document the new endpoints and example payloads in `docs/api/`. After Prisma model names are finalized, the system MUST update the Prisma correspondence table in `docs/spec/modelo-dominio.md` for `Organization`, `Candidate`, and `OrganizationCandidateLink`.

#### Scenario: API documentation exists

- **WHEN** the change is marked done
- **THEN** `docs/api/` MUST describe `POST /api/v1/candidates` and `GET /api/v1/candidates` including **201** vs **200** semantics
