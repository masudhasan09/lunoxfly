'use client';

import { PORTFOLIO_ITEMS, BLOG_POSTS } from '@/lib/data';
import {
  TrendingUp, Users, Film, FileText, Calendar, DollarSign,
  Eye, ArrowUpRight, ArrowDownRight, Plus, Activity,
  Edit3, Trash2, ExternalLink, Copy
} from 'lucide-react';
import Link from 'next/link';
import Image from 'next/image';
import { formatNumber, formatDate } from '@/lib/utils';
import ActionMenu from '@/components/ActionMenu';
import toast from 'react-hot-toast';

const STATS = [
  { label: 'Total Revenue', value: '$24,820', change: '+18.2%', up: true, icon: DollarSign, color: 'text-green-400' },
  { label: 'Active Clients', value: '48', change: '+5', up: true, icon: Users, color: 'text-brand-400' },
  { label: 'Portfolio Views', value: formatNumber(382000), change: '+12.4%', up: true, icon: Eye, color: 'text-cyan-400' },
  { label: 'Pending Reviews', value: '3', change: '-2', up: false, icon: FileText, color: 'text-yellow-400' },
];

const RECENT_ACTIVITY = [
  { action: 'New booking', desc: 'Jordan M. booked a strategy call', time: '5m ago', icon: Calendar, color: 'text-brand-400' },
  { action: 'Post submitted', desc: 'Sofia submitted "Motion Graphics for Beginners"', time: '1h ago', icon: FileText, color: 'text-yellow-400' },
  { action: 'New signup', desc: 'marcus.webb@email.com created an account', time: '3h ago', icon: Users, color: 'text-cyan-400' },
  { action: 'Comment posted', desc: 'New comment on Color Grading article', time: '5h ago', icon: Activity, color: 'text-purple-400' },
  { action: 'Video added', desc: '"Corporate Brand Film" added to portfolio', time: '1d ago', icon: Film, color: 'text-green-400' },
];

export default function AdminPage() {
  const recentPosts = BLOG_POSTS.slice(0, 4);
  const recentVideos = PORTFOLIO_ITEMS.slice(0, 3);

  return (
    <div className="flex flex-col gap-8">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="font-heading text-3xl font-bold text-white">Dashboard</h1>
          <p className="text-sm text-white/45 mt-1">Welcome back, Admin. Here&apos;s what&apos;s happening.</p>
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

      {/* Stat cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5">
        {STATS.map((stat) => {
          const Icon = stat.icon;
          return (
            <div key={stat.label} className="glass-card p-6">
              <div className="flex items-start justify-between mb-4">
                <div className={`w-10 h-10 rounded-xl bg-white/05 flex items-center justify-center ${stat.color}`}>
                  <Icon className="w-4 h-4" />
                </div>
                <span className={`text-xs font-semibold flex items-center gap-0.5 ${stat.up ? 'text-green-400' : 'text-red-400'}`}>
                  {stat.up ? <ArrowUpRight className="w-3 h-3" /> : <ArrowDownRight className="w-3 h-3" />}
                  {stat.change}
                </span>
              </div>
              <p className="font-heading text-3xl font-bold text-white">{stat.value}</p>
              <p className="text-sm text-white/45 mt-1">{stat.label}</p>
            </div>
          );
        })}
      </div>

      {/* Middle row */}
      <div className="grid grid-cols-1 xl:grid-cols-[1fr_380px] gap-6">
        {/* Recent Blog Posts */}
        <div className="glass-card overflow-hidden">
          <div className="px-6 py-5 border-b border-white/06 flex items-center justify-between">
            <h2 className="font-heading font-bold text-white">Recent Blog Posts</h2>
            <Link href="/admin/blog" className="text-xs text-brand-400 hover:text-brand-300 flex items-center gap-1">
              View all <ArrowUpRight className="w-3 h-3" />
            </Link>
          </div>
          <table className="data-table">
            <thead>
              <tr>
                <th>Title</th>
                <th>Author</th>
                <th>Status</th>
                <th>Date</th>
                <th></th>
              </tr>
            </thead>
            <tbody>
              {recentPosts.map((post) => (
                <tr key={post.id}>
                  <td>
                    <div className="flex items-center gap-3">
                      <div className="relative w-10 h-10 rounded-lg overflow-hidden shrink-0">
                        <Image src={post.coverImage} alt={post.title} fill className="object-cover" />
                      </div>
                      <span className="font-medium text-white text-sm line-clamp-1 max-w-[200px]">{post.title}</span>
                    </div>
                  </td>
                  <td className="text-white/55 text-sm">{post.author.name}</td>
                  <td><span className="status-published">Published</span></td>
                  <td className="text-white/40 text-xs">{formatDate(post.publishedAt)}</td>
                  <td>
                    <ActionMenu items={[
                      { label: 'Edit Post', icon: <Edit3 className="w-3.5 h-3.5" />, onClick: () => toast('Open post editor') },
                      { label: 'View on site', icon: <ExternalLink className="w-3.5 h-3.5" />, onClick: () => window.open(`/blog/${post.slug}`, '_blank') },
                      { label: 'Copy link', icon: <Copy className="w-3.5 h-3.5" />, onClick: () => { navigator.clipboard.writeText(`/blog/${post.slug}`); toast.success('Link copied!'); } },
                      { label: 'Delete', icon: <Trash2 className="w-3.5 h-3.5" />, onClick: () => toast.error('Post deleted.'), danger: true },
                    ]} />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          <div className="px-6 py-3 border-t border-white/06 text-center">
            <span className="text-xs text-white/30">1 post pending review</span>
            <Link href="/admin/blog" className="text-xs text-yellow-400 hover:text-yellow-300 ml-2">Review now →</Link>
          </div>
        </div>

        {/* Activity Feed */}
        <div className="glass-card overflow-hidden">
          <div className="px-6 py-5 border-b border-white/06">
            <h2 className="font-heading font-bold text-white">Recent Activity</h2>
          </div>
          <div className="p-4 flex flex-col gap-1">
            {RECENT_ACTIVITY.map((item, i) => {
              const Icon = item.icon;
              return (
                <div key={i} className="flex items-start gap-3 p-3 rounded-xl hover:bg-white/03 transition-colors">
                  <div className={`w-8 h-8 rounded-lg bg-white/05 flex items-center justify-center shrink-0 mt-0.5 ${item.color}`}>
                    <Icon className="w-3.5 h-3.5" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-white/80">{item.action}</p>
                    <p className="text-xs text-white/40 mt-0.5 line-clamp-1">{item.desc}</p>
                  </div>
                  <span className="text-xs text-white/25 shrink-0">{item.time}</span>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Portfolio quick view */}
      <div className="glass-card overflow-hidden">
        <div className="px-6 py-5 border-b border-white/06 flex items-center justify-between">
          <h2 className="font-heading font-bold text-white">Portfolio — Top Videos</h2>
          <Link href="/admin/portfolio" className="text-xs text-brand-400 hover:text-brand-300 flex items-center gap-1">
            Manage <ArrowUpRight className="w-3 h-3" />
          </Link>
        </div>
        <div className="p-6 grid grid-cols-1 sm:grid-cols-3 gap-4">
          {recentVideos.map((video) => (
            <div key={video.id} className="glass-card-hover p-3 flex gap-3 items-center">
              <div className="relative w-14 h-14 rounded-xl overflow-hidden shrink-0">
                <Image src={video.thumbnail} alt={video.title} fill className="object-cover" />
              </div>
              <div className="min-w-0 flex-1">
                <p className="text-sm font-semibold text-white line-clamp-1">{video.title}</p>
                <p className="text-xs text-white/40 mt-0.5">{video.category}</p>
                <div className="flex items-center gap-1 mt-1 text-xs text-white/30">
                  <Eye className="w-3 h-3" /> {formatNumber(video.views)}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
