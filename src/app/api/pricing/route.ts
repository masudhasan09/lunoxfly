export const dynamic = 'force-dynamic';
import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';

// GET /api/pricing  →  return all plans sorted by sortOrder
export async function GET() {
  try {
    const plans = await prisma.pricingPlan.findMany({
      orderBy: { sortOrder: 'asc' },
    });
    // Parse JSON strings back to arrays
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

// PUT /api/pricing  →  body: array of plans to upsert
export async function PUT(req: Request) {
  try {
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
