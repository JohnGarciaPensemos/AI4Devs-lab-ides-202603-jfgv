import dotenv from 'dotenv';
import { createApp } from './app';
import { prisma } from './db';

dotenv.config();

export const app = createApp(prisma);

const port = Number.parseInt(process.env.PORT ?? '3010', 10);

if (require.main === module) {
  app.listen(port, () => {
    console.log(`Server is running at http://localhost:${port}`);
  });
}
