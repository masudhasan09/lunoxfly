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
  {
    name: 'Editor',
    email: 'editor@framecraft.com',
    password: hashSync('editor123', 12),
    role: 'EDITOR',
    status: 'active',
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=60&q=80',
  },
  {
    name: 'Pricing Manager',
    email: 'pricing@framecraft.com',
    password: hashSync('pricing123', 12),
    role: 'PRICING_MGR',
    status: 'active',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=60&q=80',
  },
  {
    name: 'Member',
    email: 'member@framecraft.com',
    password: hashSync('member123', 12),
    role: 'MEMBER',
    status: 'active',
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=60&q=80',
  },
];

const pricingPlans = [
  {
    planKey: 'starter',
    name: 'Starter',
    tagline: 'Perfect for small projects',
    price: 500,
    popular: false,
    features: JSON.stringify([
      'Up to 2 videos',
      'Max 10 min duration',
      'Basic color grading',
      '2 revision rounds',
      'Standard support',
    ]),
    notIncluded: JSON.stringify([
      'Motion graphics',
      'Dedicated editor',
      'Rush delivery',
      'Raw file access',
    ]),
    sortOrder: 1,
  },
  {
    planKey: 'advance',
    name: 'Advance',
    tagline: 'For growing creators',
    price: 1500,
    popular: true,
    features: JSON.stringify([
      'Up to 8 videos',
      'Max 30 min duration',
      'Advanced color grading',
      'Motion graphics included',
      'Dedicated editor',
      '5 revision rounds',
      'Priority support',
    ]),
    notIncluded: JSON.stringify([
      'Rush delivery',
      'Raw file access',
      'White-label',
    ]),
    sortOrder: 2,
  },
  {
    planKey: 'custom',
    name: 'Custom',
    tagline: 'Enterprise solutions',
    price: 3000,
    popular: false,
    features: JSON.stringify([
      'Unlimited videos',
      'Unlimited duration',
      'Full color grading suite',
      'Advanced motion graphics',
      'Senior dedicated editor',
      'Unlimited revisions',
      'Rush delivery available',
      'Raw file access',
      'White-label options',
      '24/7 priority support',
    ]),
    notIncluded: JSON.stringify([]),
    sortOrder: 3,
  },
];

async function main() {
  console.log('🌱 Seeding database...');

  // Seed users
  for (const user of users) {
    await prisma.user.upsert({
      where: { email: user.email },
      update: { role: user.role, name: user.name, status: user.status },
      create: user,
    });
    console.log(`  ✓ ${user.role}: ${user.email}`);
  }

  // Seed pricing plans
  for (const plan of pricingPlans) {
    await prisma.pricingPlan.upsert({
      where: { planKey: plan.planKey },
      update: plan,
      create: plan,
    });
    console.log(`  ✓ Pricing Plan: ${plan.name}`);
  }

  console.log('\n✅ Seed complete!');
  console.log(`  Admin login: ${ADMIN_EMAIL}`);
  console.log('  Password:   (the one you set in ADMIN_PASSWORD env var)');
  console.log('\n✅ Login credentials:');
  console.log('  admin@framecraft.com    / admin123   → ADMIN');
  console.log('  editor@framecraft.com   / editor123  → EDITOR');
  console.log('  pricing@framecraft.com  / pricing123 → PRICING_MGR');
  console.log('  member@framecraft.com   / member123  → MEMBER');
}

main()
  .catch((e) => { console.error(e); process.exit(1); })
  .finally(async () => { await prisma.$disconnect(); });

