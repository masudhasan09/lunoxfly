import { PrismaClient } from '@prisma/client';
import { hashSync } from 'bcryptjs';

const prisma = new PrismaClient();

// ─── Read admin credentials from environment variables ─────────────────────
// Set these in your .env (local) or Vercel dashboard (production):
//   ADMIN_EMAIL=your@email.com
//   ADMIN_PASSWORD=YourStrongPassword123!
const ADMIN_EMAIL = process.env.ADMIN_EMAIL || 'admin@lunoxfly.com';
const ADMIN_PASSWORD = process.env.ADMIN_PASSWORD || 'Masud@*111';

const users = [
  {
    name: 'Admin',
    email: ADMIN_EMAIL,
    password: hashSync(ADMIN_PASSWORD, 12),
    role: 'ADMIN',
    status: 'active',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=60&q=80',
  },
];

async function main() {
  console.log('🌱 Seeding database...');

  for (const user of users) {
    await prisma.user.upsert({
      where: { email: user.email },
      update: { role: user.role, name: user.name, status: user.status },
      create: user,
    });
    console.log(`  ✓ ${user.role}: ${user.email}`);
  }

  console.log('\n✅ Seed complete!');
  console.log(`  Admin login: ${ADMIN_EMAIL}`);
  console.log('  Password:   (the one you set in ADMIN_PASSWORD env var)');
}

main()
  .catch((e) => { console.error(e); process.exit(1); })
  .finally(async () => { await prisma.$disconnect(); });
