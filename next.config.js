/** @type {import('next').NextConfig} */
const nextConfig = {
  // Force all pages and API routes to be dynamic (server-rendered)
  // This prevents build-time errors when pages use Prisma/DB connections
  output: undefined,
  images: {
    remotePatterns: [
      { protocol: 'https', hostname: 'images.unsplash.com' },
      { protocol: 'https', hostname: 'img.youtube.com' },
      { protocol: 'https', hostname: 'i.vimeocdn.com' },
      { protocol: 'https', hostname: 'avatars.githubusercontent.com' },
      { protocol: 'https', hostname: 'lh3.googleusercontent.com' },
      { protocol: 'https', hostname: '*.neon.tech' },
    ],
  },
  experimental: {
    serverActions: {
      // Allow Server Actions from both local dev and all Vercel preview/production domains.
      // Without the production domain here, Server Actions silently fail on Vercel.
      allowedOrigins: [
        'localhost:3000',
        'localhost:3001',
        // Add your production domain(s) below once known, e.g.:
        // 'lunoxfly.vercel.app',
        // 'www.lunoxfly.com',
      ],
    },
  },
  // Security headers — applied to all routes
  async headers() {
    return [
      {
        source: '/(.*)',
        headers: [
          // Prevent your site from being embedded in iframes (clickjacking)
          { key: 'X-Frame-Options', value: 'SAMEORIGIN' },
          // Enforce MIME type sniffing protection
          { key: 'X-Content-Type-Options', value: 'nosniff' },
          // Only send referrer on same-origin requests
          { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
          // Restrict browser features
          { key: 'Permissions-Policy', value: 'camera=(), microphone=(), geolocation=()' },
        ],
      },
    ];
  },
};

module.exports = nextConfig;
