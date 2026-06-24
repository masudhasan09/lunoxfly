export const dynamic = 'force-dynamic';
import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';

// PATCH /api/portfolio/[id] — toggle featured
export async function PATCH(req: Request, { params }: { params: { id: string } }) {
  try {
    const body = await req.json();
    const item = await prisma.portfolioItem.update({
      where: { id: params.id },
      data: { featured: body.featured },
    });
    return NextResponse.json(item);
  } catch {
    return NextResponse.json({ error: 'Failed to update' }, { status: 500 });
  }
}

// DELETE /api/portfolio/[id] — remove item
export async function DELETE(_req: Request, { params }: { params: { id: string } }) {
  try {
    await prisma.portfolioItem.delete({ where: { id: params.id } });
    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json({ error: 'Failed to delete' }, { status: 500 });
  }
}
