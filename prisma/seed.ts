import { PrismaClient } from '@prisma/client';
import * as bcrypt from 'bcrypt';
import { v4 as uuidv4 } from 'uuid';

const prisma = new PrismaClient();

async function main() {
  const apiKey = uuidv4();
  const hashedApiKey = await bcrypt.hash(apiKey, 10);

  await prisma.apiKey.create({
    data: {
      key: hashedApiKey,
    },
  });

  console.log(`Generated API Key: ${apiKey}`);
  console.log('Please store this key securely. It will not be shown again.');
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
