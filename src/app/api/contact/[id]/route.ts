export const dynamic = 'force-dynamic';
import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';

// PATCH /api/contact/[id]  →  mark message as read
export async function PATCH(req: Request, { params }: { params: { id: string } }) {
  try {
    await prisma.contactMessage.update({
      where: { id: params.id },
      data: { read: true },
    });
    return NextResponse.json({ ok: true });
  } catch (err) {
    return NextResponse.json({ error: 'Failed to update' }, { status: 500 });
  }
}

// DELETE /api/contact/[id]
export async function DELETE(_: Request, { params }: { params: { id: string } }) {
  try {
    await prisma.contactMessage.delete({ where: { id: params.id } });
    return NextResponse.json({ ok: true });
  } catch (err) {
    return NextResponse.json({ error: 'Failed to delete' }, { status: 500 });
  }
}
