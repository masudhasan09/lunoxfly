'use client';

import Link from 'next/link';
import { FileText, Film, Clock, CheckCircle, Plus, Eye } from 'lucide-react';
import { BLOG_POSTS } from '@/lib/data';

const MY_POSTS = BLOG_POSTS.filter((p) => p.author.name === 'Sofia Chen');
const MY_VIDEOS = [
  { id: '1', title: 'Color Theory in Film', status: 'approved', views: 4200, submitted: '2026-05-01' },
  { id: '2', title: 'Sound Design Basics', status: 'pending', views: 0, submitted: '2026-05-12' },
];

export default function DashboardPage() {
  return (
    <div className="flex flex-col gap-8">
      <div>
        <h1 className="font-heading text-3xl font-bold text-white">Welcome back, Sofia! 👋</h1>
        <p className="text-sm text-white/45 mt-1">Here&apos;s an overview of your content activity.</p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        {[
          { label: 'My Posts', value: MY_POSTS.length, icon: FileText, color: 'text-brand-400', href: '/dashboard/posts' },
          { label: 'My Videos', value: MY_VIDEOS.length, icon: Film, color: 'text-cyan-400', href: '/dashboard/videos' },
          { label: 'Pending Review', value: 1, icon: Clock, color: 'text-yellow-400', href: '/dashboard/posts' },
          { label: 'Published', value: MY_POSTS.length, icon: CheckCircle, color: 'text-green-400', href: '/dashboard/posts' },
        ].map(({ label, value, icon: Icon, color, href }) => (
          <Link key={label} href={href} className="glass-card-hover p-5 flex flex-col gap-3">
            <div className={`w-9 h-9 rounded-xl bg-white/05 flex items-center justify-center ${color}`}>
              <Icon className="w-4 h-4" />
            </div>
            <div>
              <p className="font-heading text-2xl font-bold text-white">{value}</p>
              <p className="text-xs text-white/40 mt-0.5">{label}</p>
            </div>
          </Link>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Recent posts */}
        <div className="glass-card overflow-hidden">
          <div className="px-6 py-4 border-b border-white/06 flex items-center justify-between">
            <h2 className="font-heading font-bold text-white">My Blog Posts</h2>
            <Link href="/dashboard/posts" className="text-xs text-brand-400 hover:text-brand-300">View all →</Link>
          </div>
          <div className="p-4 flex flex-col gap-2">
            {MY_POSTS.slice(0, 3).map((p) => (
              <div key={p.id} className="flex items-center gap-3 p-3 rounded-xl hover:bg-white/03 transition-colors">
                <div className="w-2 h-2 rounded-full bg-green-400 shrink-0" />
                <p className="text-sm text-white/70 flex-1 line-clamp-1">{p.title}</p>
                <span className="status-published text-[10px] shrink-0">Published</span>
              </div>
            ))}
            <Link href="/dashboard/posts" className="mt-2 btn-secondary w-full justify-center text-sm py-2.5">
              <Plus className="w-3.5 h-3.5" /> New Post
            </Link>
          </div>
        </div>

        {/* Recent videos */}
        <div className="glass-card overflow-hidden">
          <div className="px-6 py-4 border-b border-white/06 flex items-center justify-between">
            <h2 className="font-heading font-bold text-white">My Video Submissions</h2>
            <Link href="/dashboard/videos" className="text-xs text-brand-400 hover:text-brand-300">View all →</Link>
          </div>
          <div className="p-4 flex flex-col gap-2">
            {MY_VIDEOS.map((v) => (
              <div key={v.id} className="flex items-center gap-3 p-3 rounded-xl hover:bg-white/03 transition-colors">
                <Film className="w-4 h-4 text-white/30 shrink-0" />
                <p className="text-sm text-white/70 flex-1 line-clamp-1">{v.title}</p>
                <span className={v.status === 'approved' ? 'status-published text-[10px]' : 'status-pending text-[10px]'}>{v.status}</span>
                {v.status === 'approved' && (
                  <span className="flex items-center gap-1 text-xs text-white/30"><Eye className="w-3 h-3" />{v.views}</span>
                )}
              </div>
            ))}
            <Link href="/dashboard/videos" className="mt-2 btn-secondary w-full justify-center text-sm py-2.5">
              <Plus className="w-3.5 h-3.5" /> Submit Video
            </Link>
          </div>
        </div>
      </div>

      {/* Help */}
      <div className="glass-card p-6 border-brand-500/20 bg-brand-500/[0.04]">
        <h3 className="font-heading font-semibold text-white mb-2">Need help?</h3>
        <p className="text-sm text-white/50">
          As a Member, you can submit blog posts and video links for admin review. Once approved, they&apos;ll appear on the public site.
        </p>
      </div>
    </div>
  );
}
