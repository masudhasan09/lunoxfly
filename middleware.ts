import { withAuth } from 'next-auth/middleware';
import { NextResponse } from 'next/server';

export default withAuth(
  function middleware(req) {
    const { pathname } = req.nextUrl;
    const role = req.nextauth.token?.role as string | undefined;

    // ── Admin-only routes ──────────────────────────────────────────
    if (pathname.startsWith('/admin/users') || pathname.startsWith('/admin/settings')) {
      if (role !== 'ADMIN') {
        return NextResponse.redirect(new URL('/dashboard', req.url));
      }
    }

    // ── Admin + Pricing Manager only ───────────────────────────────
    if (pathname.startsWith('/admin/pricing')) {
      if (role !== 'ADMIN' && role !== 'PRICING_MGR') {
        return NextResponse.redirect(new URL('/dashboard', req.url));
      }
    }

    // ── Broader admin section: ADMIN and EDITOR only ───────────────
    if (pathname.startsWith('/admin')) {
      if (role !== 'ADMIN' && role !== 'EDITOR' && role !== 'PRICING_MGR') {
        return NextResponse.redirect(new URL('/dashboard', req.url));
      }
    }

    // ── Dashboard: any authenticated user ─────────────────────────
    // (withAuth handles the unauthenticated redirect to /login)

    return NextResponse.next();
  },
  {
    callbacks: {
      // Return true = let the middleware function above run
      // Return false = redirect to signIn page (/login)
      authorized: ({ token, req }) => {
        const { pathname } = req.nextUrl;
        // Protected paths require a valid session token
        if (
          pathname.startsWith('/admin') ||
          pathname.startsWith('/dashboard')
        ) {
          return !!token;
        }
        return true;
      },
    },
    pages: { signIn: '/login' },
  }
);

// Apply middleware to admin and dashboard routes only
export const config = {
  matcher: ['/admin/:path*', '/dashboard/:path*'],
};
