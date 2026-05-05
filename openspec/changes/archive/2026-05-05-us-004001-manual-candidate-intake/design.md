## Context

US-004001 requires recruiters to register candidates manually so profiles live in a single platform-wide store while visibility for each organization is expressed via links, not by making `Candidate` tenant-owned. The legacy user story in `docs/requirements/user-stories/US-004001-agregar-candidato-al-sistema.md` defines fields, HTTP semantics (201 vs 200), multipart upload, pagination, and test expectations. The stack is React, Express + TypeScript, Prisma, and PostgreSQL.

## Goals / Non-Goals

**Goals:**

- Persist `Candidate` with **global unique email** and no `organizationId`; add `OrganizationCandidateLink` for org-scoped visibility on manual intake.
- Implement `POST /api/v1/candidates` and `GET /api/v1/candidates` with Zod validation, multipart handling, transactional create/update + link upsert, tenant-scoped listing.
- Deliver a React intake screen with ES/EN strings, client validation, and differentiated success messaging for new vs reused candidates when the API signals it.
- Document the API in `docs/api/` and refresh the Prisma mapping table in `docs/spec/modelo-dominio.md`.

**Non-Goals:**

- Job applications (`Application`) and pipeline stages.
- CV parsing or external assessment integrations.
- Full SSO/production auth; use membership-based org resolution or a **narrow, documented dev stub** only where necessary.

## Decisions

1. **Global candidate identity** — One `Candidate` row per email platform-wide; reuse on duplicate email; **last-write wins** from this manual flow for profile fields and optional CV (trusted internal recruiter), as recommended in the user story.  
   *Alternatives:* fill-empty-only (rejected: weaker for correcting typos); per-org duplicate candidates (rejected: breaks global identity).

2. **Tenant boundary** — List and mutate candidates for internal users only through `OrganizationCandidateLink` (and later `Application`). Never add `organizationId` to `Candidate`.  
   *Alternative:* org-scoped email uniqueness (rejected: conflicts with cross-org candidate reality).

3. **Uploads (MVP)** — Store files on disk under configurable `UPLOAD_DIR` with UUID filename; persist metadata on `Candidate` (path, MIME, size, original name). Validate extension and MIME; cap size (5–10 MB range, exact value in env).  
   *Alternative:* object storage (deferred).

4. **HTTP semantics** — **201** when a new `Candidate` is created; **200** when an existing candidate is reused/updated and org link is ensured; JSON body includes a boolean such as `created: true | false` for frontend messaging.  
   *Alternative:* always 201 (rejected: obscures reuse).

5. **Auth gap (MVP vs target)** — **Shipped MVP:** `organizationId` for recruiter APIs is **not** derived from `User` + `Membership` or JWT. Non-production uses optional `X-Organization-Id`, **dev tenant bootstrap** (decision 6), and **501** in production until session/membership is implemented. The Prisma `Membership` model exists for the **next** auth story but is unused by this change. **Target:** once auth exists, resolve tenant from authenticated membership and remove header-only / dev upsert paths for real users.  
   *Rationale:* matches verification note — avoid pretending membership is wired when it is not; document the gap explicitly for archive and follow-up work.

6. **Dev tenant bootstrap** — In non-production, if `X-Organization-Id` is missing or points to a non-existent row, **upsert** the default dev `Organization` (slug `dev`) and use its id. This does **not** contradict global `Candidate` identity: the person is still not org-owned; only `OrganizationCandidateLink` records recruiter visibility for that tenant. Stale `REACT_APP_DEV_ORGANIZATION_ID` therefore cannot block manual intake locally.

7. **CORS vs CRA proxy (development)** — The backend does **not** enable `cors` middleware. Local development assumes the Create React App **`proxy`** to the API (same-origin `/api` from `:3000` → `:3010`), which avoids browser CORS for the default manual test flow. If a client calls the API from another origin, add `cors` (or a gateway) in a later change.

## Risks / Trade-offs

- **[Risk] Weak dev stub leaks to production** → Mitigation: guard stub with `NODE_ENV === 'development'` (or explicit feature flag), document in `design.md` and `.env.example`, add a test or assertion that production config rejects the stub path.
- **[Risk] Upload path exposure** → Mitigation: never return filesystem paths to clients; serve downloads through authorized routes in a later story if needed.
- **[Risk] PII in logs** → Mitigation: structured errors without full email/phone dumps; redact in request logging middleware.
- **Trade-off:** Last-write recruiter updates can overwrite candidate data shared across orgs; acceptable for MVP with internal trust model; document for future audit.

## Migration Plan

1. Add Prisma models and generate migration (`add_global_candidate_and_org_link` or team naming).
2. Run migration in dev/staging; verify seed (optional dev `Organization`).
3. Deploy backend before frontend or together; no breaking API for external clients (new endpoints).
4. Rollback: revert migration in lower environments only if not yet promoted; if promoted, forward-fix (avoid data loss) — keep rollback SQL reviewed before prod.

## Open Questions

- Exact default upload size limit and allowed MIME list (PDF + DOCX only per story).
- Final SPA route (`/candidates/new` vs nested under recruiting) once routing structure is confirmed in repo.
- Whether list sort should use link creation time vs candidate `updatedAt` (proposal: link `createdAt` for “recently added to org”).
