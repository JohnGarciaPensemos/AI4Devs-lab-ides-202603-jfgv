import fs from 'fs';
import os from 'os';
import path from 'path';
import request from 'supertest';
import { app } from '../index';
import { prisma } from '../db';

async function resetDb(): Promise<void> {
  await prisma.organizationCandidateLink.deleteMany();
  await prisma.candidate.deleteMany();
  await prisma.membership.deleteMany();
  await prisma.organization.deleteMany();
}

describe('Candidates API', () => {
  beforeEach(async () => {
    await resetDb();
  });

  it('creates a candidate and link (201)', async () => {
    const org = await prisma.organization.create({
      data: { name: 'Org A', slug: 'org-a' },
    });

    const res = await request(app)
      .post('/api/v1/candidates')
      .set('X-Organization-Id', String(org.id))
      .field('firstName', 'María')
      .field('lastName', 'López')
      .field('email', 'maria@example.com');

    expect(res.status).toBe(201);
    expect(res.body.created).toBe(true);
    expect(res.body.candidate.email).toBe('maria@example.com');

    const count = await prisma.candidate.count();
    expect(count).toBe(1);
  });

  it('creates candidate without X-Organization-Id using default dev tenant', async () => {
    const res = await request(app)
      .post('/api/v1/candidates')
      .field('firstName', 'No')
      .field('lastName', 'Header')
      .field('email', 'noheader@example.com');

    expect(res.status).toBe(201);
    const dev = await prisma.organization.findUnique({ where: { slug: 'dev' } });
    expect(dev).not.toBeNull();
    const link = await prisma.organizationCandidateLink.findFirst({
      where: { organizationId: dev!.id, candidate: { email: 'noheader@example.com' } },
    });
    expect(link).not.toBeNull();
  });

  it('falls back to dev org when X-Organization-Id does not exist', async () => {
    const res = await request(app)
      .post('/api/v1/candidates')
      .set('X-Organization-Id', '99999')
      .field('firstName', 'Stale')
      .field('lastName', 'Id')
      .field('email', 'staleid@example.com');

    expect(res.status).toBe(201);
    const dev = await prisma.organization.findUnique({ where: { slug: 'dev' } });
    expect(dev).not.toBeNull();
    const link = await prisma.organizationCandidateLink.findFirst({
      where: { organizationId: dev!.id, candidate: { email: 'staleid@example.com' } },
    });
    expect(link).not.toBeNull();
  });

  it('reuses candidate by email and returns 200', async () => {
    const org = await prisma.organization.create({
      data: { name: 'Org A', slug: 'org-a' },
    });

    const first = await request(app)
      .post('/api/v1/candidates')
      .set('X-Organization-Id', String(org.id))
      .field('firstName', 'Ana')
      .field('lastName', 'García')
      .field('email', 'ana@example.com');

    expect(first.status).toBe(201);

    const second = await request(app)
      .post('/api/v1/candidates')
      .set('X-Organization-Id', String(org.id))
      .field('firstName', 'Ana')
      .field('lastName', 'García Updated')
      .field('email', 'ana@example.com');

    expect(second.status).toBe(200);
    expect(second.body.created).toBe(false);
    expect(second.body.candidate.lastName).toBe('García Updated');

    const c = await prisma.candidate.count();
    expect(c).toBe(1);
  });

  it('same email across two orgs yields one candidate and two links', async () => {
    const orgA = await prisma.organization.create({
      data: { name: 'Org A', slug: 'org-a' },
    });
    const orgB = await prisma.organization.create({
      data: { name: 'Org B', slug: 'org-b' },
    });

    const r1 = await request(app)
      .post('/api/v1/candidates')
      .set('X-Organization-Id', String(orgA.id))
      .field('firstName', 'Bo')
      .field('lastName', 'Rex')
      .field('email', 'shared@example.com');

    expect(r1.status).toBe(201);

    const r2 = await request(app)
      .post('/api/v1/candidates')
      .set('X-Organization-Id', String(orgB.id))
      .field('firstName', 'Bo')
      .field('lastName', 'Rex')
      .field('email', 'shared@example.com');

    expect(r2.status).toBe(200);
    expect(r2.body.created).toBe(false);

    expect(await prisma.candidate.count()).toBe(1);
    expect(await prisma.organizationCandidateLink.count()).toBe(2);
  });

  it('lists candidates scoped to organization', async () => {
    const orgA = await prisma.organization.create({
      data: { name: 'Org A', slug: 'org-a' },
    });
    const orgB = await prisma.organization.create({
      data: { name: 'Org B', slug: 'org-b' },
    });

    await request(app)
      .post('/api/v1/candidates')
      .set('X-Organization-Id', String(orgA.id))
      .field('firstName', 'One')
      .field('lastName', 'OnlyA')
      .field('email', 'onlya@example.com');

    await request(app)
      .post('/api/v1/candidates')
      .set('X-Organization-Id', String(orgB.id))
      .field('firstName', 'Two')
      .field('lastName', 'OnlyB')
      .field('email', 'onlyb@example.com');

    const listA = await request(app)
      .get('/api/v1/candidates')
      .set('X-Organization-Id', String(orgA.id));

    expect(listA.status).toBe(200);
    expect(listA.body.items).toHaveLength(1);
    expect(listA.body.items[0].email).toBe('onlya@example.com');
  });

  it('rejects invalid CV type', async () => {
    const org = await prisma.organization.create({
      data: { name: 'Org A', slug: 'org-a' },
    });

    const res = await request(app)
      .post('/api/v1/candidates')
      .set('X-Organization-Id', String(org.id))
      .field('firstName', 'X')
      .field('lastName', 'Y')
      .field('email', 'badfile@example.com')
      .attach('cv', Buffer.from('not a pdf'), {
        filename: 'cv.txt',
        contentType: 'text/plain',
      });

    expect(res.status).toBe(400);
    expect(await prisma.candidate.count()).toBe(0);
  });

  it('accepts PDF upload and stores metadata', async () => {
    const org = await prisma.organization.create({
      data: { name: 'Org A', slug: 'org-a' },
    });

    const pdfPath = path.join(os.tmpdir(), `test-${Date.now()}.pdf`);
    fs.writeFileSync(pdfPath, '%PDF-1.4 minimal');

    const res = await request(app)
      .post('/api/v1/candidates')
      .set('X-Organization-Id', String(org.id))
      .field('firstName', 'Doc')
      .field('lastName', 'Upload')
      .field('email', 'doc@example.com')
      .attach('cv', pdfPath);

    fs.unlinkSync(pdfPath);

    expect(res.status).toBe(201);
    expect(res.body.candidate.hasCv).toBe(true);
    expect(res.body.candidate.cvMimeType).toBe('application/pdf');

    const row = await prisma.candidate.findUnique({ where: { email: 'doc@example.com' } });
    expect(row?.cvStoredPath).toBeTruthy();
    expect(row?.cvStoredPath && fs.existsSync(path.join(process.env.UPLOAD_DIR!, row.cvStoredPath))).toBe(
      true,
    );
  });

  it('returns validation errors for missing email', async () => {
    const org = await prisma.organization.create({
      data: { name: 'Org A', slug: 'org-a' },
    });

    const res = await request(app)
      .post('/api/v1/candidates')
      .set('X-Organization-Id', String(org.id))
      .field('firstName', 'X')
      .field('lastName', 'Y');

    expect(res.status).toBe(400);
    expect(res.body.error).toBe('Validation failed');
  });
});
