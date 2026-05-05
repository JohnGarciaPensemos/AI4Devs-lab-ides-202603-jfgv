import { NextFunction, Request, Response } from 'express';
import type { PrismaClient } from '@prisma/client';

export type OrganizationRequest = Request & { organizationId?: number };

/**
 * Ensures the default dev tenant row exists (slug from DEV_ORGANIZATION_SLUG, default `dev`).
 * Does not model the candidate as org-owned; it only provides recruiter context for OrganizationCandidateLink.
 */
async function ensureDefaultDevOrganization(client: PrismaClient) {
  const slug = process.env.DEV_ORGANIZATION_SLUG || 'dev';
  return client.organization.upsert({
    where: { slug },
    update: {},
    create: { name: 'Development Organization', slug },
  });
}

/**
 * Resolves recruiter tenant for candidate APIs.
 *
 * - **Production:** returns 501 until session/JWT + membership resolves the organization.
 * - **Non-production:**
 *   - If `X-Organization-Id` is present and matches an existing `Organization`, use it.
 *   - If present but **no row exists** (e.g. stale `REACT_APP_DEV_ORGANIZATION_ID=1` without seed), fall back to the default dev org (upsert by slug) and log a warning — **Candidate remains global**; only the link is scoped.
 *   - If the header is **omitted**, use the default dev org (upsert). This matches US-004001: the person is not “owned” by the org; the recruiter action still records visibility via `OrganizationCandidateLink`.
 */
export function createAttachOrganizationContext(client: PrismaClient) {
  return async (req: OrganizationRequest, res: Response, next: NextFunction): Promise<void> => {
    if (process.env.NODE_ENV === 'production') {
      res.status(501).json({
        error: 'Organization context requires authenticated membership (not implemented).',
      });
      return;
    }

    try {
      const raw = req.header('x-organization-id')?.trim();

      if (raw) {
        const id = Number.parseInt(raw, 10);
        if (!Number.isInteger(id) || id <= 0) {
          res.status(400).json({ error: 'Invalid X-Organization-Id header.' });
          return;
        }

        const org = await client.organization.findUnique({ where: { id } });
        if (org) {
          req.organizationId = org.id;
          next();
          return;
        }

        const fallback = await ensureDefaultDevOrganization(client);
        console.warn(
          `[candidates] X-Organization-Id=${id} not found; using default dev organization id=${fallback.id} (slug=${fallback.slug}). Seed or fix REACT_APP_DEV_ORGANIZATION_ID if you need another tenant.`,
        );
        req.organizationId = fallback.id;
        next();
        return;
      }

      const devOrg = await ensureDefaultDevOrganization(client);
      req.organizationId = devOrg.id;
      next();
    } catch (e) {
      next(e);
    }
  };
}
