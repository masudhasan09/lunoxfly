export const dynamic = 'force-dynamic';
import { NextResponse } from 'next/server';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/lib/auth';
import { prisma } from '@/lib/prisma';

// GET /api/pricing — public, read-only
export async function GET() {
  try {
    const plans = await prisma.pricingPlan.findMany({
      orderBy: { sortOrder: 'asc' },
    });
    return NextResponse.json(
      plans.map((p) => ({
        ...p,
        features: JSON.parse(p.features),
        notIncluded: JSON.parse(p.notIncluded),
      }))
    );
  } catch (err) {
    console.error('GET /api/pricing error:', err);
    return NextResponse.json({ error: 'Failed to load pricing' }, { status: 500 });
  }
}

// PUT /api/pricing — ADMIN or PRICING_MGR only
export async function PUT(req: Request) {
  try {
    const session = await getServerSession(authOptions);
    if (!session || !['ADMIN', 'PRICING_MGR'].includes(session.user.role)) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 403 });
    }

    const plans: Array<{
      planKey: string;
      name: string;
      tagline: string;
      price: number;
      popular: boolean;
      features: string[];
      notIncluded: string[];
      sortOrder?: number;
    }> = await req.json();

    if (!Array.isArray(plans) || plans.length === 0) {
      return NextResponse.json({ error: 'Invalid payload' }, { status: 400 });
    }

    await Promise.all(
      plans.map((p) =>
        prisma.pricingPlan.upsert({
          where: { planKey: p.planKey },
          update: {
            name: p.name,
            tagline: p.tagline,
            price: p.price,
            popular: p.popular,
            features: JSON.stringify(p.features),
            notIncluded: JSON.stringify(p.notIncluded),
            sortOrder: p.sortOrder ?? 0,
          },
          create: {
            planKey: p.planKey,
            name: p.name,
            tagline: p.tagline,
            price: p.price,
            popular: p.popular,
            features: JSON.stringify(p.features),
            notIncluded: JSON.stringify(p.notIncluded),
            sortOrder: p.sortOrder ?? 0,
          },
        })
      )
    );

    return NextResponse.json({ ok: true });
  } catch (err) {
    console.error('PUT /api/pricing error:', err);
    return NextResponse.json({ error: 'Failed to save pricing' }, { status: 500 });
  }
}
