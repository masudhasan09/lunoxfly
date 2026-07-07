export const dynamic = 'force-dynamic';
import { NextResponse } from 'next/server';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/lib/auth';
import { prisma } from '@/lib/prisma';

// ── Allowed setting keys ──────────────────────────────────────────────────────
// Only these keys may be written via the API. Any other key is rejected.
// Add new keys here when extending the settings panel.
const ALLOWED_SETTING_KEYS = new Set([
  'siteName',
  'siteTagline',
  'siteDescription',
  'calendarUrl',
  'contactEmail',
  'socialYoutube',
  'socialInstagram',
  'socialFacebook',
  'socialLinkedin',
  'socialTwitter',
  'heroHeadline',
  'heroSubheadline',
  'maintenanceMode',
]);

// GET /api/settings — public (needed for nav/calendar URL etc.)
export async function GET() {
  try {
    const rows = await prisma.setting.findMany();
    const map: Record<string, string> = {};
    for (const row of rows) {
      map[row.key] = row.value;
    }
    return NextResponse.json(map);
  } catch (err) {
    console.error('GET /api/settings error:', err);
    return NextResponse.json({ error: 'Failed to load settings' }, { status: 500 });
  }
}

// PUT /api/settings — ADMIN only
export async function PUT(req: Request) {
  try {
    const session = await getServerSession(authOptions);
    if (!session || session.user.role !== 'ADMIN') {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 403 });
    }

    const body: Record<string, string> = await req.json();

    if (typeof body !== 'object' || Array.isArray(body)) {
      return NextResponse.json({ error: 'Invalid payload' }, { status: 400 });
    }

    // Reject any keys not on the whitelist
    const invalidKeys = Object.keys(body).filter((k) => !ALLOWED_SETTING_KEYS.has(k));
    if (invalidKeys.length > 0) {
      return NextResponse.json(
        { error: `Unknown setting key(s): ${invalidKeys.join(', ')}` },
        { status: 400 }
      );
    }

    // Enforce reasonable value length limits
    for (const [key, value] of Object.entries(body)) {
      if (typeof value !== 'string') {
        return NextResponse.json({ error: `Value for '${key}' must be a string` }, { status: 400 });
      }
      if (value.length > 2000) {
        return NextResponse.json({ error: `Value for '${key}' is too long` }, { status: 400 });
      }
    }

    const upserts = Object.entries(body).map(([key, value]) =>
      prisma.setting.upsert({
        where: { key },
        update: { value },
        create: { key, value },
      })
    );

    await Promise.all(upserts);
    return NextResponse.json({ ok: true });
  } catch (err) {
    console.error('PUT /api/settings error:', err);
    return NextResponse.json({ error: 'Failed to save settings' }, { status: 500 });
  }
}
