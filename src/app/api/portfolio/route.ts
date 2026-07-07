export const dynamic = 'force-dynamic';
import { NextResponse } from 'next/server';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/lib/auth';
import { prisma } from '@/lib/prisma';

// GET /api/portfolio — public, read-only
export async function GET() {
  try {
    const items = await prisma.portfolioItem.findMany({
      orderBy: { createdAt: 'desc' },
    });
    return NextResponse.json(items);
  } catch {
    return NextResponse.json({ error: 'DB unavailable' }, { status: 503 });
  }
}

// POST /api/portfolio — ADMIN or EDITOR only
export async function POST(req: Request) {
  try {
    const session = await getServerSession(authOptions);
    if (!session || !['ADMIN', 'EDITOR'].includes(session.user.role)) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 403 });
    }

    const body = await req.json();

    if (!body.title || !body.embedUrl) {
      return NextResponse.json({ error: 'title and embedUrl are required' }, { status: 400 });
    }

    const item = await prisma.portfolioItem.create({
      data: {
        title: String(body.title).slice(0, 255),
        category: body.category ?? 'Commercial',
        client: body.client ? String(body.client).slice(0, 255) : null,
        embedUrl: String(body.embedUrl),
        thumbnail: body.thumbnail ? String(body.thumbnail) : null,
        description: body.description ? String(body.description).slice(0, 2000) : null,
        duration: body.duration ? String(body.duration).slice(0, 20) : null,
        platform: body.platform ?? 'youtube',
        aspectRatio: body.aspectRatio ?? '16:9',
        featured: false,
        views: 0,
      },
    });
    return NextResponse.json(item, { status: 201 });
  } catch {
    return NextResponse.json({ error: 'Failed to create item' }, { status: 500 });
  }
}
