import express, { NextFunction, Request, Response } from 'express';
import type { PrismaClient } from '@prisma/client';
import multer from 'multer';
import { createCandidatesRouter } from './routes/candidates';

export function createApp(prisma: PrismaClient): express.Express {
  const app = express();

  app.get('/', (_req, res) => {
    res.send('Hola LTI!');
  });

  app.use('/api/v1/candidates', createCandidatesRouter(prisma));

  app.use((err: unknown, _req: Request, res: Response, _next: NextFunction) => {
    if (err instanceof multer.MulterError) {
      res.status(400).json({ error: err.message });
      return;
    }
    if (err instanceof Error) {
      if (err.message === 'Unsupported CV file type' || err.message === 'Invalid file') {
        res.status(400).json({ error: err.message });
        return;
      }
    }
    console.error(err);
    res.status(500).type('text/plain').send('Something broke!');
  });

  return app;
}
