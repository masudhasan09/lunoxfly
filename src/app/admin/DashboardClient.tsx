'use client';

import {
  Users, Film, FileText, Calendar, DollarSign,
  Eye, ArrowUpRight, ArrowDownRight, Plus, Clock,
  Edit3, Trash2, ExternalLink, Copy,
} from 'lucide-react';
import Link from 'next/link';
import Image from 'next/image';
import ActionMenu from '@/components/atoms/ActionMenu';
import toast from 'react-hot-toast';

// ── Types ────────────────────────────────────────────────────────
interface Stats {
  totalRevenue: number;
  activeClients: number;
  pendingReviews: number;
  portfolioCount: number;
}
interface Post {
  id: string; title: string; slug: string;
  coverImage: string; published: boolean;
  authorName: string; createdAt: string;
}
interface ActivityItem {
  action: string; desc: string; time: string;
  type: 'booking' | 'user' | 'post';
}
interface Video {
  id: string; title: string; thumbnail: string;
  category: string; views: number; featured: boolean;
}
interface Props {
  stats: Stats;
  recentPosts: Post[];
  activityItems: ActivityItem[];
  topVideos: Video[];
}

// ── Helpers ──────────────────────────────────────────────────────
function formatCurrency(n: number) {
  return n >= 1000 ? `$${(n / 1000).toFixed(1)}k` : `$${n.toLocaleString()}`;
}
function timeAgo(iso: string) {
  const m = Math.floor((Date.now() - new Date(iso).getTime()) / 60000);
  if (m < 1) return 'just now';
  if (m < 60) return `${m}m ago`;
  const h = Math.floor(m / 60);
  if (h < 24) return `${h}h ago`;
  return `${Math.floor(h / 24)}d ago`;
}
function activityStyle(type: ActivityItem['type']) {
  if (type === 'booking') return { Icon: Calendar, color: 'text-violet-400' };
  if (type === 'user')    return { Icon: Users,    color: 'text-cyan-400' };
  return                         { Icon: FileText, color: 'text-pink-400' };
}

// ── Component ────────────────────────────────────────────────────
export default function DashboardClient({ stats, recentPosts, activityItems, topVideos }: Props) {
  const STAT_CARDS = [
    {
      label: 'Total Revenue',
      value: stats.totalRevenue > 0 ? formatCurrency(stats.totalRevenue) : '$0',
      sub: 'From completed bookings',
      change: stats.totalRevenue > 0 ? '+live' : 'No bookings yet',
      up: stats.totalRevenue > 0,
      Icon: DollarSign, color: 'text-green-400', bg: 'rgba(34,197,94,0.1)',
    },
    {
      label: 'Active Clients',
      value: String(stats.activeClients),
      sub: 'Registered active users',
      change: `${stats.activeClients} total`,
      up: stats.activeClients > 0,
      Icon: Users, color: 'text-violet-400', bg: 'rgba(139,92,246,0.1)',
    },
    {
      label: 'Pending Reviews',
      value: String(stats.pendingReviews),
      sub: 'Unpublished blog posts',
      change: stats.pendingReviews > 0 ? `${stats.pendingReviews} waiting` : 'All clear ✓',
      up: stats.pendingReviews === 0,
      Icon: FileText, color: 'text-yellow-400', bg: 'rgba(234,179,8,0.1)',
    },
    {
      label: 'Portfolio Items',
      value: String(stats.portfolioCount),
      sub: 'Videos in your portfolio',
      change: 'In portfolio',
      up: true,
      Icon: Film, color: 'text-cyan-400', bg: 'rgba(6,182,212,0.1)',
    },
  ];

  return (
    <div className="flex flex-col gap-8">

      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="font-heading text-3xl font-bold text-white">Dashboard</h1>
          <p className="text-sm text-white/45 mt-1">Live data from your PostgreSQL database.</p>
        </div>
        <div className="flex items-center gap-3">
          <Link href="/admin/portfolio" className="btn-secondary text-sm py-2.5 px-4">
            <Plus className="w-4 h-4" /> Add Video
          </Link>
          <Link href="/admin/blog" className="btn-primary text-sm py-2.5 px-4">
            <Plus className="w-4 h-4" /> New Post
          </Link>
        </div>
      </div>

      {/* Stat Cards — powered by real DB counts */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5">
        {STAT_CARDS.map(({ label, value, sub, change, up, Icon, color, bg }) => (
          <div key={label} className="glass-card p-6 hover:scale-[1.02] transition-transform duration-200">
            <div className="flex items-start justify-between mb-4">
              <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${color}`} style={{ background: bg }}>
                <Icon className="w-4 h-4" />
              </div>
              <span className={`text-xs font-semibold flex items-center gap-0.5 ${up ? 'text-green-400' : 'text-red-400'}`}>
                {up ? <ArrowUpRight className="w-3 h-3" /> : <ArrowDownRight className="w-3 h-3" />}
                {change}
              </span>
            </div>
            <p className="font-heading text-3xl font-bold text-white">{value}</p>
            <p className="text-sm font-medium text-white/60 mt-1">{label}</p>
            <p className="text-xs text-white/30 mt-0.5">{sub}</p>
          </div>
        ))}
      </div>

      {/* Middle Row */}
      <div className="grid grid-cols-1 xl:grid-cols-[1fr_360px] gap-6">

        {/* Recent Blog Posts */}
        <div className="glass-card overflow-hidden">
          <div className="px-6 py-5 border-b border-white/[0.06] flex items-center justify-between">
            <h2 className="font-heading font-bold text-white">Recent Blog Posts</h2>
            <Link href="/admin/blog" className="text-xs text-violet-400 hover:text-violet-300 flex items-center gap-1">
              View all <ArrowUpRight className="w-3 h-3" />
            </Link>
          </div>
          {recentPosts.length === 0 ? (
            <div className="p-12 text-center text-white/30 text-sm">
              No posts yet.{' '}
              <Link href="/admin/blog" className="text-violet-400 hover:underline">Create one →</Link>
            </div>
          ) : (
            <>
              <table className="data-table">
                <thead><tr><th>Title</th><th>Author</th><th>Status</th><th>Date</th><th></th></tr></thead>
                <tbody>
                  {recentPosts.map((post) => (
                    <tr key={post.id}>
                      <td>
                        <div className="flex items-center gap-3">
                          {post.coverImage && (
                            <div className="relative w-10 h-10 rounded-lg overflow-hidden shrink-0">
                              <Image src={post.coverImage} alt={post.title} fill className="object-cover" />
                            </div>
                          )}
                          <span className="font-medium text-white text-sm line-clamp-1 max-w-[200px]">{post.title}</span>
                        </div>
                      </td>
                      <td className="text-white/55 text-sm">{post.authorName}</td>
                      <td>
                        <span className={post.published ? 'status-published' : 'status-draft'}>
                          {post.published ? 'Published' : 'Draft'}
                        </span>
                      </td>
                      <td className="text-white/40 text-xs">{timeAgo(post.createdAt)}</td>
                      <td>
                        <ActionMenu items={[
                          { label: 'Edit Post', icon: <Edit3 className="w-3.5 h-3.5" />, onClick: () => toast('Open post editor') },
                          { label: 'View on site', icon: <ExternalLink className="w-3.5 h-3.5" />, onClick: () => window.open(`/blog/${post.slug}`, '_blank') },
                          { label: 'Copy link', icon: <Copy className="w-3.5 h-3.5" />, onClick: () => { navigator.clipboard.writeText(`/blog/${post.slug}`); toast.success('Link copied!'); } },
                          { label: 'Delete', icon: <Trash2 className="w-3.5 h-3.5" />, onClick: () => toast.error('Deleted.'), danger: true },
                        ]} />
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
              {stats.pendingReviews > 0 && (
                <div className="px-6 py-3 border-t border-white/[0.06] text-center">
                  <span className="text-xs text-white/30">{stats.pendingReviews} post{stats.pendingReviews > 1 ? 's' : ''} pending review</span>
                  <Link href="/admin/blog" className="text-xs text-yellow-400 hover:text-yellow-300 ml-2">Review now →</Link>
                </div>
              )}
            </>
          )}
        </div>

        {/* Activity Feed */}
        <div className="glass-card overflow-hidden">
          <div className="px-6 py-5 border-b border-white/[0.06]">
            <h2 className="font-heading font-bold text-white">Recent Activity</h2>
            <p className="text-xs text-white/35 mt-0.5">Live from your database</p>
          </div>
          <div className="p-4 flex flex-col gap-1">
            {activityItems.length === 0 ? (
              <div className="p-8 text-center text-white/30 text-sm">No activity yet</div>
            ) : activityItems.map((item, i) => {
              const { Icon, color } = activityStyle(item.type);
              return (
                <div key={i} className="flex items-start gap-3 p-3 rounded-xl hover:bg-white/[0.03] transition-colors">
                  <div className={`w-8 h-8 rounded-lg bg-white/[0.05] flex items-center justify-center shrink-0 ${color}`}>
                    <Icon className="w-3.5 h-3.5" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-white/80">{item.action}</p>
                    <p className="text-xs text-white/40 mt-0.5 line-clamp-1">{item.desc}</p>
                  </div>
                  <span className="text-xs text-white/25 shrink-0 flex items-center gap-1">
                    <Clock className="w-2.5 h-2.5" />{timeAgo(item.time)}
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Portfolio Quick View */}
      <div className="glass-card overflow-hidden">
        <div className="px-6 py-5 border-b border-white/[0.06] flex items-center justify-between">
          <div>
            <h2 className="font-heading font-bold text-white">Portfolio — Top Videos</h2>
            <p className="text-xs text-white/35 mt-0.5">{stats.portfolioCount} videos total</p>
          </div>
          <Link href="/admin/portfolio" className="text-xs text-violet-400 hover:text-violet-300 flex items-center gap-1">
            Manage <ArrowUpRight className="w-3 h-3" />
          </Link>
        </div>
        <div className="p-6 grid grid-cols-1 sm:grid-cols-3 gap-4">
          {topVideos.map((video) => (
            <div key={video.id} className="glass-card-hover p-3 flex gap-3 items-center">
              <div className="relative w-14 h-14 rounded-xl overflow-hidden shrink-0">
                <Image src={video.thumbnail} alt={video.title} fill className="object-cover" />
              </div>
              <div className="min-w-0 flex-1">
                <p className="text-sm font-semibold text-white line-clamp-1">{video.title}</p>
                <p className="text-xs text-white/40 mt-0.5">{video.category}</p>
                <div className="flex items-center gap-2 mt-1">
                  <span className="text-xs text-white/30 flex items-center gap-1">
                    <Eye className="w-3 h-3" />{video.views.toLocaleString()}
                  </span>
                  {video.featured && (
                    <span className="text-xs px-1.5 py-0.5 rounded-md bg-violet-500/15 text-violet-400 border border-violet-500/20">Featured</span>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

    </div>
  );
}
