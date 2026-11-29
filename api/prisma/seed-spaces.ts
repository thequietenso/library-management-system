/**
 * Optional: run after migrate to seed a few spaces.
 * You can also add this logic into your existing seed.ts
 *
 * npx ts-node prisma/seed-spaces.ts
 */
import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

async function main() {
  const spaces = [
    { name: 'Quiet Study Room A', description: 'Silent study, 4 seats', capacity: 4 },
    { name: 'Group Discussion Room B', description: 'Whiteboard + screen', capacity: 8 },
    { name: 'Computer Lab', description: '12 workstations', capacity: 12 },
    { name: 'Meeting Room C', description: 'Private meeting space', capacity: 6 },
    { name: 'Outdoor Reading Patio', description: 'Fresh air seating', capacity: 10 },
  ];

  for (const s of spaces) {
    await prisma.space.upsert({
      where: { name: s.name },
      update: {},
      create: s,
    });
  }

  console.log(`Seeded ${spaces.length} spaces`);
}

main()
  .catch(console.error)
  .finally(() => prisma.$disconnect());
