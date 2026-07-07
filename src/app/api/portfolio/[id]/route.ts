export const dynamic = 'force-dynamic';
import { NextResponse } from 'next/server';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/lib/auth';
import { prisma } from '@/lib/prisma';

// PATCH /api/portfolio/[id] — ADMIN or EDITOR only
export async function PATCH(req: Request, { params }: { params: { id: string } }) {
  try {
    const session = await getServerSession(authOptions);
    if (!session || !['ADMIN', 'EDITOR'].includes(session.user.role)) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 403 });
    }

    const body = await req.json();
    const updateData: Record<string, unknown> = {};

    // Only allow safe fields to be updated
    if (typeof body.featured === 'boolean') updateData.featured = body.featured;
    if (body.title) updateData.title = String(body.title).slice(0, 255);
    if (body.category) updateData.category = String(body.category).slice(0, 100);
    if (body.client !== undefined) updateData.client = body.client ? String(body.client).slice(0, 255) : null;
    if (body.embedUrl) updateData.embedUrl = String(body.embedUrl);
    if (body.thumbnail !== undefined) updateData.thumbnail = body.thumbnail ? String(body.thumbnail) : null;
    if (body.description !== undefined) updateData.description = body.description ? String(body.description).slice(0, 2000) : null;
    if (body.duration !== undefined) updateData.duration = body.duration ? String(body.duration).slice(0, 20) : null;
    if (body.platform) updateData.platform = String(body.platform).slice(0, 50);
    if (body.aspectRatio) updateData.aspectRatio = String(body.aspectRatio).slice(0, 10);

    const item = await prisma.portfolioItem.update({
      where: { id: params.id },
      data: updateData,
    });
    return NextResponse.json(item);
  } catch {
    return NextResponse.json({ error: 'Failed to update' }, { status: 500 });
  }
}

// DELETE /api/portfolio/[id] — ADMIN or EDITOR only
export async function DELETE(_req: Request, { params }: { params: { id: string } }) {
  try {
    const session = await getServerSession(authOptions);
    if (!session || !['ADMIN', 'EDITOR'].includes(session.user.role)) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 403 });
    }

    await prisma.portfolioItem.delete({ where: { id: params.id } });
    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json({ error: 'Failed to delete' }, { status: 500 });
  }
}
