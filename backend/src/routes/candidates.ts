import fs from 'fs';
import path from 'path';
import crypto from 'crypto';
import { Router } from 'express';
import type { PrismaClient } from '@prisma/client';
import multer from 'multer';
import { createAttachOrganizationContext, OrganizationRequest } from '../middleware/organizationContext';
import { manualCandidateBodySchema } from '../schemas/candidate';

const ALLOWED_CV_MIMES = new Set<string>([
  'application/pdf',
  'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
]);

function getMaxCvBytes(): number {
  const raw = process.env.MAX_CV_BYTES;
  if (!raw) return 10 * 1024 * 1024;
  const n = Number.parseInt(raw, 10);
  return Number.isFinite(n) && n > 0 ? n : 10 * 1024 * 1024;
}

function getUploadDir(): string {
  return process.env.UPLOAD_DIR ?? path.join(process.cwd(), 'uploads');
}

function ensureUploadDir(): void {
  const dir = getUploadDir();
  fs.mkdirSync(dir, { recursive: true });
}

function publicCandidate(candidate: {
  id: number;
  email: string;
  firstName: string;
  lastName: string;
  phone: string | null;
  address: string | null;
  educationSummary: string | null;
  experienceSummary: string | null;
  source: string;
  cvOriginalFilename: string | null;
  cvMimeType: string | null;
  cvStoredPath: string | null;
  cvSizeBytes: number | null;
  createdAt: Date;
  updatedAt: Date;
}) {
  return {
    id: candidate.id,
    email: candidate.email,
    firstName: candidate.firstName,
    lastName: candidate.lastName,
    phone: candidate.phone,
    address: candidate.address,
    educationSummary: candidate.educationSummary,
    experienceSummary: candidate.experienceSummary,
    source: candidate.source,
    hasCv: Boolean(candidate.cvStoredPath),
    cvOriginalFilename: candidate.cvOriginalFilename,
    cvMimeType: candidate.cvMimeType,
    cvSizeBytes: candidate.cvSizeBytes,
    createdAt: candidate.createdAt.toISOString(),
    updatedAt: candidate.updatedAt.toISOString(),
  };
}

export function createCandidatesRouter(prisma: PrismaClient): Router {
  const router = Router();
  const attachOrganizationContext = createAttachOrganizationContext(prisma);

  const storage = multer.diskStorage({
    destination: (_req, _file, cb) => {
      try {
        ensureUploadDir();
        cb(null, getUploadDir());
      } catch (e) {
        cb(e as Error, getUploadDir());
      }
    },
    filename: (_req, file, cb) => {
      const ext = path.extname(file.originalname || '').slice(0, 16);
      cb(null, `${crypto.randomUUID()}${ext}`);
    },
  });

  const upload = multer({
    storage,
    limits: { fileSize: getMaxCvBytes() },
    fileFilter: (_req, file, cb) => {
      if (!file.originalname) {
        cb(new Error('Invalid file'));
        return;
      }
      const lower = file.originalname.toLowerCase();
      const extOk = lower.endsWith('.pdf') || lower.endsWith('.docx');
      if (!extOk || !ALLOWED_CV_MIMES.has(file.mimetype)) {
        cb(new Error('Unsupported CV file type'));
        return;
      }
      cb(null, true);
    },
  });

  router.post(
    '/',
    attachOrganizationContext,
    upload.single('cv'),
    async (req: OrganizationRequest, res) => {
      try {
        const organizationId = req.organizationId as number;

        const parsed = manualCandidateBodySchema.safeParse(req.body);
        if (!parsed.success) {
          if (req.file?.path) {
            await fs.promises.unlink(req.file.path).catch(() => undefined);
          }
          res.status(400).json({ error: 'Validation failed', details: parsed.error.flatten() });
          return;
        }
        const body = parsed.data;

        const file = req.file;
        let cvMeta:
          | {
              cvOriginalFilename: string;
              cvMimeType: string;
              cvStoredPath: string;
              cvSizeBytes: number;
            }
          | undefined;

        if (file) {
          cvMeta = {
            cvOriginalFilename: file.originalname,
            cvMimeType: file.mimetype,
            cvStoredPath: file.filename,
            cvSizeBytes: file.size,
          };
        }

        const result = await prisma.$transaction(async (tx) => {
          const existing = await tx.candidate.findUnique({ where: { email: body.email } });
          const createdFlag = !existing;

          const baseData = {
            firstName: body.firstName,
            lastName: body.lastName,
            phone: body.phone ?? null,
            address: body.address ?? null,
            educationSummary: body.educationSummary ?? null,
            experienceSummary: body.experienceSummary ?? null,
            source: body.source ?? 'recruiter_added',
            ...(cvMeta
              ? {
                  cvOriginalFilename: cvMeta.cvOriginalFilename,
                  cvMimeType: cvMeta.cvMimeType,
                  cvStoredPath: cvMeta.cvStoredPath,
                  cvSizeBytes: cvMeta.cvSizeBytes,
                }
              : {}),
          };

          const candidate = createdFlag
            ? await tx.candidate.create({
                data: {
                  email: body.email,
                  ...baseData,
                },
              })
            : await tx.candidate.update({
                where: { id: existing.id },
                data: baseData,
              });

          await tx.organizationCandidateLink.upsert({
            where: {
              organizationId_candidateId: {
                organizationId,
                candidateId: candidate.id,
              },
            },
            create: { organizationId, candidateId: candidate.id },
            update: {},
          });

          return { candidate, created: createdFlag };
        });

        const payload = { created: result.created, candidate: publicCandidate(result.candidate) };
        res.status(result.created ? 201 : 200).json(payload);
      } catch (err) {
        if (req.file?.path) {
          fs.promises.unlink(req.file.path).catch(() => undefined);
        }
        if (err instanceof multer.MulterError) {
          res.status(400).json({ error: err.message });
          return;
        }
        if (err instanceof Error && err.message === 'Unsupported CV file type') {
          res.status(400).json({ error: err.message });
          return;
        }
        if (err instanceof Error && err.message === 'Invalid file') {
          res.status(400).json({ error: err.message });
          return;
        }
        throw err;
      }
    },
  );

  router.get('/', attachOrganizationContext, async (req: OrganizationRequest, res) => {
    const organizationId = req.organizationId as number;

    const pageRaw = typeof req.query.page === 'string' ? req.query.page : '1';
    const pageSizeRaw = typeof req.query.pageSize === 'string' ? req.query.pageSize : '20';

    const page = Math.max(1, Number.parseInt(pageRaw, 10) || 1);
    const pageSize = Math.min(100, Math.max(1, Number.parseInt(pageSizeRaw, 10) || 20));

    const where = { organizationId };

    const [total, links] = await prisma.$transaction([
      prisma.organizationCandidateLink.count({ where }),
      prisma.organizationCandidateLink.findMany({
        where,
        include: { candidate: true },
        orderBy: { createdAt: 'desc' },
        skip: (page - 1) * pageSize,
        take: pageSize,
      }),
    ]);

    res.json({
      page,
      pageSize,
      total,
      items: links.map((l) => publicCandidate(l.candidate)),
    });
  });

  return router;
}
