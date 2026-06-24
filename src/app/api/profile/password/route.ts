export const dynamic = 'force-dynamic';
import { NextRequest, NextResponse } from 'next/server';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/lib/auth';
import { prisma } from '@/lib/prisma';
import { compareSync, hashSync } from 'bcryptjs';

export async function POST(req: NextRequest) {
  try {
    const session = await getServerSession(authOptions);

    if (!session || !session.user || !session.user.id) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const body = await req.json();
    const { currentPassword, newPassword } = body;

    if (!currentPassword || !newPassword) {
      return NextResponse.json({ error: 'Current and new passwords are required' }, { status: 400 });
    }

    if (newPassword.length < 8) {
      return NextResponse.json({ error: 'New password must be at least 8 characters' }, { status: 400 });
    }

    const user = await prisma.user.findUnique({
      where: { id: session.user.id },
    });

    if (!user) {
      return NextResponse.json({ error: 'User not found' }, { status: 404 });
    }

    const passwordMatch = compareSync(currentPassword, user.password);
    if (!passwordMatch) {
      return NextResponse.json({ error: 'Incorrect current password' }, { status: 400 });
    }

    await prisma.user.update({
      where: { id: user.id },
      data: { password: hashSync(newPassword, 10) },
    });

    return NextResponse.json({ success: true });
  } catch (err) {
    console.error('[password update]', err);
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
  }
}
