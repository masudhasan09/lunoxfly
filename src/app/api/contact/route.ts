export const dynamic = 'force-dynamic';
import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';

// POST /api/contact  →  saves message to DB; replies with success
export async function POST(req: Request) {
  try {
    const { name, email, subject, message } = await req.json();

    if (!name || !email || !subject || !message) {
      return NextResponse.json({ error: 'All fields are required' }, { status: 400 });
    }

    // Save to database
    const saved = await prisma.contactMessage.create({
      data: { name, email, subject, message },
    });

    // ── Optional: send notification email to agency ──────────────
    // If you add nodemailer / Resend / SendGrid later, trigger it here.
    // Example with nodemailer (uncomment and configure):
    //
    // import nodemailer from 'nodemailer';
    // const transporter = nodemailer.createTransport({ ... });
    // await transporter.sendMail({
    //   from: `"LunoxFly Contact" <no-reply@lunoxflystudio.com>`,
    //   to: 'hello@lunoxflystudio.com',
    //   subject: `New Contact: ${subject}`,
    //   html: `<p><b>From:</b> ${name} (${email})</p><p>${message}</p>`,
    // });
    // ─────────────────────────────────────────────────────────────

    return NextResponse.json({ ok: true, id: saved.id });
  } catch (err) {
    console.error('POST /api/contact error:', err);
    return NextResponse.json({ error: 'Failed to send message' }, { status: 500 });
  }
}

// GET /api/contact  →  admin: list all messages (newest first)
export async function GET() {
  try {
    const messages = await prisma.contactMessage.findMany({
      orderBy: { createdAt: 'desc' },
    });
    return NextResponse.json(messages);
  } catch (err) {
    console.error('GET /api/contact error:', err);
    return NextResponse.json({ error: 'Failed to load messages' }, { status: 500 });
  }
}
