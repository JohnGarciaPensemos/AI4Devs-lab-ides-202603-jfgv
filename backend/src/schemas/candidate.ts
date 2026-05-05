import { z } from 'zod';

const optionalText = (max: number) =>
  z
    .string()
    .max(max)
    .optional()
    .transform((v) => {
      if (v === undefined) return undefined;
      const t = v.trim();
      return t.length === 0 ? undefined : t;
    });

export const manualCandidateBodySchema = z.object({
  firstName: z.string().trim().min(1).max(100),
  lastName: z.string().trim().min(1).max(100),
  email: z
    .string()
    .trim()
    .email()
    .max(320)
    .transform((v) => v.toLowerCase()),
  phone: optionalText(50),
  address: optionalText(5000),
  educationSummary: optionalText(8000),
  experienceSummary: optionalText(8000),
  source: z
    .string()
    .trim()
    .max(64)
    .optional()
    .transform((v) => (v && v.length > 0 ? v : 'recruiter_added')),
});

export type ManualCandidateBody = z.infer<typeof manualCandidateBodySchema>;
