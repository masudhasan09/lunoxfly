'use client';

import { useState } from 'react';
import { BLOG_POSTS } from '@/lib/data';
import { Plus, Check, X, Eye, Search, ExternalLink, Copy, Send, Edit3 } from 'lucide-react';
import Image from 'next/image';
import { formatDate } from '@/lib/utils';
import toast from 'react-hot-toast';
import ActionMenu from '@/components/atoms/ActionMenu';

type Post = typeof BLOG_POSTS[0] & { status: string };

const EMPTY_FORM = { title: '', excerpt: '', category: 'Tutorial', content: '', coverImage: '' };

export default function AdminBlogPage() {
  const [posts, setPosts] = useState<Post[]>([
    ...BLOG_POSTS.map((p) => ({ ...p })),
    {
      id: '99', slug: 'motion-graphics-draft', title: 'Motion Graphics for Beginners (PENDING REVIEW)',
      excerpt: 'A beginner guide to motion graphics submitted by Sofia Chen.',
      coverImage: 'https://images.unsplash.com/photo-1626785774573-4b799315345d?w=800&q=80',
      category: 'Tutorial', tags: ['Motion Graphics'],
      author: { name: 'Sofia Chen', avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&q=80' },
      readTime: 8, publishedAt: '2026-05-13', status: 'pending',
    }
  ]);

  const [search, setSearch] = useState('');
  const [filter, setFilter] = useState('all');
  const [showNewPost, setShowNewPost] = useState(false);
  const [newPostForm, setNewPostForm] = useState(EMPTY_FORM);
  const [submitting, setSubmitting] = useState(false);

  const filtered = posts.filter((p) => {
    const matchSearch = p.title.toLowerCase().includes(search.toLowerCase());
    const matchFilter = filter === 'all' || p.status === filter;
    return matchSearch && matchFilter;
  });

  const approvePost = (id: string) => { setPosts(prev => prev.map(p => p.id === id ? { ...p, status: 'published' } : p)); toast.success('Post published!'); };
  const rejectPost = (id: string) => { setPosts(prev => prev.map(p => p.id === id ? { ...p, status: 'draft' } : p)); toast.success('Post moved to draft.'); };
  const deletePost = (id: string) => { setPosts(prev => prev.filter(p => p.id !== id)); toast.success('Post deleted.'); };

  const createPost = async () => {
    if (!newPostForm.title.trim()) { toast.error('Post title is required.'); return; }
    setSubmitting(true);
    await new Promise(r => setTimeout(r, 800));
    const post: Post = {
      id: Date.now().toString(),
      slug: newPostForm.title.toLowerCase().replace(/\s+/g, '-'),
      title: newPostForm.title,
      excerpt: newPostForm.excerpt,
      coverImage: newPostForm.coverImage || 'https://images.unsplash.com/photo-1626785774573-4b799315345d?w=800&q=80',
      category: newPostForm.category,
      tags: [],
      author: { name: 'Admin', avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&q=80' },
      readTime: Math.ceil(newPostForm.content.split(' ').length / 200) || 3,
      publishedAt: new Date().toISOString().split('T')[0],
      status: 'published',
    };
    setPosts(prev => [post, ...prev]);
    setNewPostForm(EMPTY_FORM);
    setShowNewPost(false);
    setSubmitting(false);
    toast.success('Post created and published!');
  };

  const pendingCount = posts.filter(p => p.status === 'pending').length;

  return (
    <div className="flex flex-col gap-6">
      <div className="flex items-center justify-between flex-wrap gap-4">
        <div>
          <h1 className="font-heading text-2xl font-bold text-white">Blog Management</h1>
          <p className="text-sm text-white/45 mt-1">
            {posts.length} total posts
            {pendingCount > 0 && <span className="ml-2 text-yellow-400 font-medium">· {pendingCount} pending review</span>}
          </p>
        </div>
        <button onClick={() => setShowNewPost(true)} className="btn-primary text-sm py-2.5 px-4">
          <Plus className="w-4 h-4" /> New Post
        </button>
      </div>

      {/* New Post Modal */}
      {showNewPost && (
        <div className="fixed inset-0 z-50 flex items-start justify-center p-4 bg-black/80 backdrop-blur-sm overflow-y-auto pt-12">
          <div className="w-full max-w-2xl rounded-2xl border border-white/[0.08] bg-[#0e0e20] p-8 shadow-[0_24px_80px_rgba(0,0,0,0.6)] mb-8">
            <div className="flex items-center justify-between mb-6">
              <h2 className="font-heading text-xl font-bold text-white">New Blog Post</h2>
              <button onClick={() => setShowNewPost(false)} className="text-white/40 hover:text-white transition-colors">
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="flex flex-col gap-4">
              <div>
                <label className="text-xs text-white/50 mb-1.5 block">Post Title *</label>
                <input
                  type="text"
                  placeholder="Write a compelling title…"
                  className="form-input h-12 text-base font-medium"
                  value={newPostForm.title}
                  onChange={e => setNewPostForm({ ...newPostForm, title: e.target.value })}
                />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="text-xs text-white/50 mb-1.5 block">Category</label>
                  <select
                    className="form-input h-11 text-sm"
                    value={newPostForm.category}
                    onChange={e => setNewPostForm({ ...newPostForm, category: e.target.value })}
                  >
                    {['Tutorial', 'Guide', 'Business', 'Strategy', 'Behind the Scenes'].map(c => (
                      <option key={c} value={c} className="bg-[#0e0e20] text-white">{c}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="text-xs text-white/50 mb-1.5 block">Excerpt (summary)</label>
                  <input
                    type="text"
                    placeholder="One-line summary…"
                    className="form-input h-11 text-sm"
                    value={newPostForm.excerpt}
                    onChange={e => setNewPostForm({ ...newPostForm, excerpt: e.target.value })}
                  />
                </div>
              </div>
              <div>
                <label className="text-xs text-white/50 mb-1.5 block">Cover Image URL (optional)</label>
                <input
                  type="url"
                  placeholder="https://images.unsplash.com/…"
                  className="form-input h-11 text-sm"
                  value={newPostForm.coverImage}
                  onChange={e => setNewPostForm({ ...newPostForm, coverImage: e.target.value })}
                />
              </div>
              <div>
                <label className="text-xs text-white/50 mb-1.5 block">Content *</label>
                <textarea
                  rows={10}
                  placeholder="Write your post content here… (Markdown / HTML supported)"
                  className="form-input resize-none text-sm font-mono"
                  value={newPostForm.content}
                  onChange={e => setNewPostForm({ ...newPostForm, content: e.target.value })}
                />
              </div>
              <div className="flex gap-3 pt-2 border-t border-white/[0.06]">
                <button onClick={createPost} disabled={submitting} className="btn-primary flex-1 justify-center py-3 text-sm disabled:opacity-60">
                  {submitting ? <><span className="spinner" /> Publishing…</> : <><Send className="w-4 h-4" /> Publish Post</>}
                </button>
                <button onClick={() => setShowNewPost(false)} className="btn-secondary px-6 py-3 text-sm">Cancel</button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Filters */}
      <div className="flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1 max-w-sm">
          <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-white/30" />
          <input type="search" value={search} onChange={e => setSearch(e.target.value)} placeholder="Search posts…" className="form-input pl-10 h-11 text-sm w-full" />
        </div>
        <div className="flex items-center gap-2">
          {['all', 'published', 'pending', 'draft'].map(f => (
            <button key={f} onClick={() => setFilter(f)} className={`filter-btn capitalize text-xs ${filter === f ? 'active' : ''}`}>{f}</button>
          ))}
        </div>
      </div>

      {/* Pending banner */}
      {pendingCount > 0 && (
        <div className="glass-card p-4 border-yellow-500/20 bg-yellow-500/5 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg bg-yellow-500/20 flex items-center justify-center">
              <Eye className="w-4 h-4 text-yellow-400" />
            </div>
            <p className="text-sm text-yellow-300 font-medium">{pendingCount} post{pendingCount > 1 ? 's' : ''} waiting for your review</p>
          </div>
          <button onClick={() => setFilter('pending')} className="text-xs text-yellow-400 hover:text-yellow-300 transition-colors">Review now →</button>
        </div>
      )}

      {/* Table */}
      <div className="glass-card overflow-hidden">
        <table className="data-table">
          <thead>
            <tr>
              <th>Post</th>
              <th>Category</th>
              <th>Author</th>
              <th>Status</th>
              <th>Date</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map((post) => (
              <tr key={post.id} className={post.status === 'pending' ? 'bg-yellow-500/[0.03]' : ''}>
                <td>
                  <div className="flex items-center gap-3">
                    <div className="relative w-12 h-12 rounded-lg overflow-hidden shrink-0">
                      <Image src={post.coverImage} alt={post.title} fill className="object-cover" />
                    </div>
                    <div className="min-w-0">
                      <p className="font-medium text-white text-sm line-clamp-1">{post.title}</p>
                      <p className="text-xs text-white/35 mt-0.5 line-clamp-1">{post.excerpt}</p>
                    </div>
                  </div>
                </td>
                <td><span className="badge text-[10px]">{post.category}</span></td>
                <td>
                  <div className="flex items-center gap-2">
                    <Image src={post.author.avatar} alt={post.author.name} width={24} height={24} className="rounded-full w-6 h-6 object-cover" />
                    <span className="text-sm text-white/55">{post.author.name}</span>
                  </div>
                </td>
                <td>
                  <span className={
                    post.status === 'published' ? 'status-published' :
                    post.status === 'pending' ? 'status-pending' :
                    'status-draft'
                  }>{post.status}</span>
                </td>
                <td className="text-white/40 text-xs">{formatDate(post.publishedAt)}</td>
                <td>
                  <div className="flex items-center gap-1">
                    {post.status === 'pending' && (
                      <>
                        <button onClick={() => approvePost(post.id)} title="Approve & Publish" className="p-2 rounded-lg text-green-400/60 hover:text-green-400 hover:bg-green-500/10 transition-all">
                          <Check className="w-3.5 h-3.5" />
                        </button>
                        <button onClick={() => rejectPost(post.id)} title="Move to Draft" className="p-2 rounded-lg text-yellow-400/60 hover:text-yellow-400 hover:bg-yellow-500/10 transition-all">
                          <X className="w-3.5 h-3.5" />
                        </button>
                      </>
                    )}
                    <ActionMenu items={[
                      { label: 'Edit post', icon: <Edit3 className="w-3.5 h-3.5" />, onClick: () => toast('Open post editor') },
                      { label: 'View on site', icon: <ExternalLink className="w-3.5 h-3.5" />, onClick: () => window.open(`/blog/${post.slug}`, '_blank') },
                      { label: 'Copy link', icon: <Copy className="w-3.5 h-3.5" />, onClick: () => { navigator.clipboard.writeText(`/blog/${post.slug}`); toast.success('Link copied!'); } },
                      post.status === 'published'
                        ? { label: 'Move to Draft', icon: <X className="w-3.5 h-3.5" />, onClick: () => rejectPost(post.id) }
                        : { label: 'Publish now', icon: <Check className="w-3.5 h-3.5" />, onClick: () => approvePost(post.id) },
                      { label: 'Delete post', icon: <Send className="w-3.5 h-3.5" />, onClick: () => deletePost(post.id), danger: true },
                    ]} />
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        {filtered.length === 0 && <div className="py-16 text-center text-white/30 text-sm">No posts found.</div>}
      </div>
    </div>
  );
}
