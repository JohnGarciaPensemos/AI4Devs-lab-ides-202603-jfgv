import fs from 'fs';
import os from 'os';
import path from 'path';
import { prisma } from './src/db';

process.env.NODE_ENV = 'test';

const uploadDir = path.join(os.tmpdir(), 'lti-candidate-uploads-test');
process.env.UPLOAD_DIR = uploadDir;

beforeAll(() => {
  fs.mkdirSync(uploadDir, { recursive: true });
});

afterAll(async () => {
  fs.rmSync(uploadDir, { recursive: true, force: true });
  await prisma.$disconnect();
});
