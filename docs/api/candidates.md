# Candidates API (`/api/v1/candidates`)

REST endpoints for **manual recruiter candidate intake** (US-004001). The backend listens on port **3010** by default; the CRA dev server proxies `/api` to that port when `frontend/package.json` `proxy` is set.

## Non-production organization context

Until authenticated membership is implemented, **local and test** environments resolve the **recruiter tenant** (for `OrganizationCandidateLink` only — **not** as owner of `Candidate`) as follows:

1. **Optional** header `X-Organization-Id`: if present and matches an existing `Organization.id`, that tenant is used.
2. If the header is **missing**, or points to a **non-existent** id (e.g. stale `REACT_APP_DEV_ORGANIZATION_ID=1` without seed), the server **upserts** the default dev organization (`slug` from `DEV_ORGANIZATION_SLUG`, default `dev`) and uses it. A warning is logged when falling back from a bad id.

This preserves the domain rule: **`Candidate` has no `organizationId`**; the link table records that **this organization’s recruiters** may see or manage this profile after manual intake.

In **`NODE_ENV=production`**, these endpoints return **501** until real auth + membership resolution is wired.

## `POST /api/v1/candidates`

Creates or updates a **platform-global** candidate (unique `email`) and ensures an `OrganizationCandidateLink` for the organization from `X-Organization-Id`.

- **Content-Type:** `multipart/form-data`
- **Fields:** `firstName`, `lastName`, `email` (required); `phone`, `address`, `educationSummary`, `experienceSummary`, `source` (optional); file field `cv` (optional, **PDF** or **DOCX**).
- **201 Created:** new `Candidate` row; body includes `created: true` and a public `candidate` object (no internal storage path).
- **200 OK:** existing candidate for that email was updated (last-write from this flow) and the org link was ensured; body includes `created: false`.
- **400 Bad Request:** validation, unknown organization, unsupported file type, or upload size exceeded (`MAX_CV_BYTES`, default 10 MiB).

### Example (multipart)

```http
POST /api/v1/candidates HTTP/1.1
X-Organization-Id: 1
Content-Type: multipart/form-data; boundary=----abc

------abc
Content-Disposition: form-data; name="firstName"

María
------abc
Content-Disposition: form-data; name="lastName"

López
------abc
Content-Disposition: form-data; name="email"

maria@example.com
------abc--
```

## `GET /api/v1/candidates`

Paginated list of candidates visible to the organization via `OrganizationCandidateLink`.

- **Headers:** `X-Organization-Id` (non-production).
- **Query:** `page` (default `1`), `pageSize` (default `20`, max `100`).
- **200 OK:** `{ "page", "pageSize", "total", "items": [ ... ] }` where each item uses the same public candidate shape as `POST`.

## Frontend local configuration

`REACT_APP_DEV_ORGANIZATION_ID` is **optional**. If unset, the backend picks the default dev tenant (upsert by slug `dev`). Set it when you need a **specific** existing organization id (e.g. multi-tenant manual tests).

```bash
# optional
REACT_APP_DEV_ORGANIZATION_ID=1
```

You can still run `npx prisma db seed` in `backend/` to align data with docs; it is no longer required for a first successful form submit in development.

## Environment variables (backend)

| Variable | Purpose |
|----------|---------|
| `DATABASE_URL` | PostgreSQL connection string |
| `UPLOAD_DIR` | Directory for stored CV files (default `./uploads` under `backend/`) |
| `MAX_CV_BYTES` | Max upload size in bytes (default `10485760`) |
| `PORT` | HTTP port (default `3010`) |
| `DEV_ORGANIZATION_SLUG` | Slug for auto-created default dev tenant (default `dev`) |
