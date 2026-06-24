export const dynamic = 'force-dynamic';
// Pure Server Component — only data fetching, no browser APIs
import { prisma } from '@/lib/prisma';
import { PORTFOLIO_ITEMS } from '@/lib/data';
import DashboardClient from './DashboardClient';

const SERVICE_PRICES: Record<string, number> = {
  'Video Editing': 299,
  'Motion Graphics': 499,
  'Color Grading': 199,
  'Social Media Content': 399,
  'Podcast Production': 249,
  'Commercial & Ad Production': 799,
};

export default async function AdminPage() {
  const [activeClients, pendingReviews, recentPosts, bookings, recentBookings, recentUsers] =
    await Promise.all([
      prisma.user.count({ where: { status: 'active' } }),
      prisma.post.count({ where: { published: false } }),
      prisma.post.findMany({
        take: 4,
        orderBy: { createdAt: 'desc' },
        include: { author: { select: { name: true, avatar: true } } },
      }),
      prisma.booking.findMany({ orderBy: { createdAt: 'desc' } }),
      prisma.booking.findMany({ take: 3, orderBy: { createdAt: 'desc' } }),
      prisma.user.findMany({
        take: 3,
        orderBy: { createdAt: 'desc' },
        select: { name: true, email: true, createdAt: true },
      }),
    ]);

  const totalRevenue = bookings
    .filter((b) => b.status === 'completed')
    .reduce((sum: number, b) => sum + (SERVICE_PRICES[b.service] ?? 0), 0);

  // Serialize all dates to strings before passing to client
  return (
    <DashboardClient
      stats={{ totalRevenue, activeClients, pendingReviews, portfolioCount: PORTFOLIO_ITEMS.length }}
      recentPosts={recentPosts.map((p) => ({
        id: p.id,
        title: p.title,
        slug: p.slug,
        coverImage: p.coverImage ?? '',
        published: p.published,
        authorName: p.author.name,
        createdAt: p.createdAt.toISOString(),
      }))}
      activityItems={[
        ...recentBookings.map((b) => ({ action: 'New booking', desc: `${b.name} booked ${b.service}`, time: b.createdAt.toISOString(), type: 'booking' as const })),
        ...recentUsers.map((u) => ({ action: 'New signup', desc: `${u.email} created an account`, time: u.createdAt.toISOString(), type: 'user' as const })),
        ...recentPosts.map((p) => ({ action: p.published ? 'Post published' : 'Post submitted', desc: `"${p.title}"`, time: p.createdAt.toISOString(), type: 'post' as const })),
      ].sort((a, b) => b.time.localeCompare(a.time)).slice(0, 6)}
      topVideos={PORTFOLIO_ITEMS.slice(0, 3)}
    />
  );
}
