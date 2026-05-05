## 1. Data model and persistence

- [x] 1.1 Add Prisma models `Organization` (if missing), `Candidate` (global `email` unique, no `organizationId`, fields per US-004001), and `OrganizationCandidateLink` with `@@unique([organizationId, candidateId])` and CV metadata fields as needed
- [x] 1.2 Create and name migration (e.g. `add_global_candidate_and_org_link`); run `prisma generate`
- [x] 1.3 Optional: extend seed with a dev `Organization` and document in backend README or `.env.example`
- [x] 1.4 Update Prisma correspondence table at end of `docs/spec/modelo-dominio.md` for new models

## 2. Backend HTTP API

- [x] 2.1 Add dependencies (`zod`, `multer` or equivalent); configure `UPLOAD_DIR`, max file size, allowed MIME/types via env; update `.env.example`
- [x] 2.2 Implement org context middleware (membership-based; dev-only stub per `design.md` if auth missing) — never trust client-supplied tenant id alone
- [x] 2.3 Implement `POST /api/v1/candidates` (`multipart/form-data`): transactional find-by-email, create or update (last-write wins), upsert link; return **201** + `created: true` or **200** + `created: false`; **400** on validation
- [x] 2.4 Implement paginated `GET /api/v1/candidates` scoped to org via `OrganizationCandidateLink` join
- [x] 2.5 Wire router in Express; ensure CORS/body parsing compatible with multipart
- [x] 2.6 Add HTTP tests (new candidate; same email same org idempotent link; same email second org → one `Candidate`, two links; invalid file; validation errors)

## 3. Frontend (React)

- [x] 3.1 Add intake route (e.g. `/candidates/new` or team convention) and entry from main recruiter view (`App.tsx` or layout)
- [x] 3.2 Build controlled form with required/optional fields per US-004001; client validation (email, PDF/DOCX, size)
- [x] 3.3 Add API module using `FormData` to call `POST /api/v1/candidates`; handle **201** vs **200** for success messaging
- [x] 3.4 Add Spanish and English strings for all new UI copy (labels, errors, success states); basic a11y (`label`, `aria-invalid`)
- [x] 3.5 Configure dev proxy to backend `/api` if needed (`package.json` or equivalent)
- [x] 3.6 Add RTL tests: required email; mock **201** and **200** responses where client exposes branches

## 4. API documentation and verification

- [x] 4.1 Document `POST`/`GET` candidates in `docs/api/` (examples, **201**/**200** semantics, query params for list)
- [x] 4.2 Run backend and frontend test suites touched by this change; fix failures
- [x] 4.3 Manual smoke: create candidate, reuse email from second org, verify list scoping
