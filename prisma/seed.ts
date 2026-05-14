import { PrismaClient } from '@prisma/client';
import { hashSync } from 'bcryptjs';

const prisma = new PrismaClient();

const users = [
  {
    name: 'Alex Rivera',
    email: 'admin@framecraft.com',
    password: hashSync('admin123', 10),
    role: 'ADMIN',
    status: 'active',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=60&q=80',
  },
  {
    name: 'Sofia Chen',
    email: 'editor@framecraft.com',
    password: hashSync('editor123', 10),
    role: 'EDITOR',
    status: 'active',
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=60&q=80',
  },
  {
    name: 'Priya Sharma',
    email: 'pricing@framecraft.com',
    password: hashSync('pricing123', 10),
    role: 'PRICING_MGR',
    status: 'active',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=60&q=80',
  },
  {
    name: 'Jordan Michaels',
    email: 'member@framecraft.com',
    password: hashSync('member123', 10),
    role: 'MEMBER',
    status: 'active',
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=60&q=80',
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

  console.log('\n✅ Seed complete! Login credentials:');
  console.log('  admin@framecraft.com    / admin123   → ADMIN');
  console.log('  editor@framecraft.com   / editor123  → EDITOR');
  console.log('  pricing@framecraft.com  / pricing123 → PRICING_MGR');
  console.log('  member@framecraft.com   / member123  → MEMBER');
}

main()
  .catch((e) => { console.error(e); process.exit(1); })
  .finally(async () => { await prisma.$disconnect(); });
