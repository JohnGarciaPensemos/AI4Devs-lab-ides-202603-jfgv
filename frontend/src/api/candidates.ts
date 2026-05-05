/**
 * POST manual candidate intake. Sends `X-Organization-Id` only when
 * `REACT_APP_DEV_ORGANIZATION_ID` is set; otherwise the backend (non-production)
 * resolves the default dev tenant by slug — the candidate row stays global;
 * only OrganizationCandidateLink is tenant-scoped.
 */
export async function postManualCandidate(formData: FormData): Promise<Response> {
  const id = process.env.REACT_APP_DEV_ORGANIZATION_ID?.trim();
  const headers: Record<string, string> = {};
  if (id) {
    headers['X-Organization-Id'] = id;
  }

  return fetch('/api/v1/candidates', {
    method: 'POST',
    headers,
    body: formData,
  });
}
