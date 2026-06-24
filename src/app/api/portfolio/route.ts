export const dynamic = 'force-dynamic';
import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';

// GET /api/portfolio — list all items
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

// POST /api/portfolio — add new item
export async function POST(req: Request) {
  try {
    const body = await req.json();
    const item = await prisma.portfolioItem.create({
      data: {
        title: body.title,
        category: body.category ?? 'Commercial',
        client: body.client ?? null,
        embedUrl: body.embedUrl,
        thumbnail: body.thumbnail ?? null,
        description: body.description ?? null,
        duration: body.duration ?? null,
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
