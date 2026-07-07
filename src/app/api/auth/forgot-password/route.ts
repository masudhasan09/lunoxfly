import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import crypto from 'crypto';

// ── In-memory rate limiter ────────────────────────────────────────────────────
// Prevents a single email address from requesting more than 3 tokens per 15 min.
// This is a lightweight defence; a Redis-based limiter is better for multi-instance.
const rateLimitMap = new Map<string, { count: number; resetAt: number }>();
const RATE_LIMIT_MAX = 3;
const RATE_LIMIT_WINDOW_MS = 15 * 60 * 1000; // 15 minutes

function isRateLimited(email: string): boolean {
  const now = Date.now();
  const entry = rateLimitMap.get(email);

  if (!entry || now > entry.resetAt) {
    rateLimitMap.set(email, { count: 1, resetAt: now + RATE_LIMIT_WINDOW_MS });
    return false;
  }

  if (entry.count >= RATE_LIMIT_MAX) {
    return true;
  }

  entry.count += 1;
  return false;
}

export async function POST(req: Request) {
  try {
    const { email } = await req.json();

    if (!email || typeof email !== 'string') {
      return NextResponse.json({ error: 'Email is required.' }, { status: 400 });
    }

    // Basic format check before hitting the DB
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return NextResponse.json({ error: 'Invalid email address.' }, { status: 400 });
    }

    const normalizedEmail = email.trim().toLowerCase();

    // ── Rate limit ────────────────────────────────────────────────────────────
    if (isRateLimited(normalizedEmail)) {
      // Return the same shape as success to avoid timing-based enumeration
      return NextResponse.json({ ok: true });
    }

    // Check if user exists (don't reveal if not — security best practice)
    const user = await prisma.user.findUnique({ where: { email: normalizedEmail } });

    if (user) {
      // Invalidate any existing unused tokens for this email
      await prisma.passwordResetToken.updateMany({
        where: { email: normalizedEmail, used: false },
        data: { used: true },
      });

      // Create new token (expires in 1 hour)
      const token = crypto.randomBytes(32).toString('hex');
      const expiresAt = new Date(Date.now() + 60 * 60 * 1000);

      await prisma.passwordResetToken.create({
        data: { email: normalizedEmail, token, expiresAt },
      });

      const resetUrl = `${process.env.NEXTAUTH_URL}/reset-password?token=${token}`;

      // SECURITY: Never log the raw token or full URL in production —
      // server logs may be accessible to multiple team members.
      if (process.env.NODE_ENV === 'development') {
        console.log(`[Forgot Password][DEV] Reset link for ${normalizedEmail}: ${resetUrl}`);
      } else {
        console.log(`[Forgot Password] Token generated for: ${normalizedEmail}`);
      }

      return NextResponse.json({
        ok: true,
        // Only expose the full reset URL in local dev (no email server configured).
        // In production this field is intentionally absent — configure an email
        // provider (Resend / SendGrid / Nodemailer) to send the link.
        ...(process.env.NODE_ENV === 'development' && { resetUrl }),
      });
    }

    // Return the same response whether the user exists or not
    return NextResponse.json({ ok: true });
  } catch (err) {
    console.error('forgot-password error:', err);
    return NextResponse.json({ error: 'Something went wrong.' }, { status: 500 });
  }
}
