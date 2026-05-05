import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

async function main(): Promise<void> {
  await prisma.organization.upsert({
    where: { slug: 'dev' },
    update: { name: 'Development Organization' },
    create: { name: 'Development Organization', slug: 'dev' },
  });
}

main()
  .then(async () => {
    await prisma.$disconnect();
  })
  .catch(async (e) => {
    console.error(e);
    await prisma.$disconnect();
    process.exit(1);
  });
