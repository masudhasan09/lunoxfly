'use client';

import { useState } from 'react';
import { BLOG_POSTS } from '@/lib/data';
import { Plus, Edit3, Trash2, Send, Clock, CheckCircle, X } from 'lucide-react';
import Image from 'next/image';
import { formatDate } from '@/lib/utils';
import toast from 'react-hot-toast';

const MY_POSTS = BLOG_POSTS.filter((p) => p.author.name === 'Sofia Chen').map((p) => ({ ...p }));
const DRAFT: typeof MY_POSTS[0] & { status: string } = {
  id: '999', slug: 'my-draft', title: 'Untitled Draft', excerpt: '',
  coverImage: '', category: 'Tutorial', tags: [], readTime: 0,
  author: MY_POSTS[0]?.author ?? { name: 'Sofia Chen', avatar: '' },
  publishedAt: new Date().toISOString().split('T')[0], status: 'draft',
};

export default function DashboardPostsPage() {
  const [posts, setPosts] = useState([...MY_POSTS.map(p => ({ ...p, status: 'published' })), DRAFT]);
  const [showEditor, setShowEditor] = useState(false);
  const [editorContent, setEditorContent] = useState({ title: '', excerpt: '', category: 'Tutorial', content: '' });
  const [submitting, setSubmitting] = useState(false);

  const submitForReview = async () => {
    if (!editorContent.title.trim()) { toast.error('Please add a title.'); return; }
    setSubmitting(true);
    await new Promise(r => setTimeout(r, 1000));
    const newPost = {
      id: Date.now().toString(), slug: editorContent.title.toLowerCase().replace(/\s+/g, '-'),
      title: editorContent.title, excerpt: editorContent.excerpt,
      coverImage: 'https://images.unsplash.com/photo-1626785774573-4b799315345d?w=800&q=80',
      category: editorContent.category, tags: [], readTime: 5,
      author: { name: 'Sofia Chen', avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&q=80' },
      publishedAt: new Date().toISOString().split('T')[0], status: 'pending',
    };
    setPosts(prev => [newPost, ...prev]);
    setShowEditor(false);
    setEditorContent({ title: '', excerpt: '', category: 'Tutorial', content: '' });
    setSubmitting(false);
    toast.success('Post submitted for review!');
  };

  const deletePost = (id: string) => { setPosts(prev => prev.filter(p => p.id !== id)); toast.success('Post deleted.'); };

  return (
    <div className="flex flex-col gap-6">
      <div className="flex items-center justify-between flex-wrap gap-4">
        <div>
          <h1 className="font-heading text-2xl font-bold text-white">My Posts</h1>
          <p className="text-sm text-white/45 mt-1">{posts.length} posts · Submit drafts for admin review to publish</p>
        </div>
        <button onClick={() => setShowEditor(true)} className="btn-primary text-sm py-2.5 px-4">
          <Plus className="w-4 h-4" /> New Post
        </button>
      </div>

      {/* Editor modal */}
      {showEditor && (
        <div className="fixed inset-0 z-50 flex items-start justify-center p-4 bg-black/80 backdrop-blur-sm overflow-y-auto pt-16">
          <div className="glass-card p-8 w-full max-w-3xl mb-8">
            <div className="flex items-center justify-between mb-6">
              <h2 className="font-heading text-xl font-bold text-white">New Blog Post</h2>
              <button onClick={() => setShowEditor(false)} className="text-white/40 hover:text-white"><X className="w-5 h-5" /></button>
            </div>
            <div className="flex flex-col gap-5">
              <div>
                <label className="text-xs text-white/50 mb-1.5 block">Post Title *</label>
                <input type="text" placeholder="Write a compelling title…" className="form-input h-12 text-base font-medium" value={editorContent.title} onChange={e => setEditorContent({ ...editorContent, title: e.target.value })} />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="text-xs text-white/50 mb-1.5 block">Category</label>
                  <select className="form-input h-11 text-sm" value={editorContent.category} onChange={e => setEditorContent({ ...editorContent, category: e.target.value })}>
                    {['Tutorial', 'Guide', 'Business', 'Strategy', 'Behind the Scenes'].map(c => <option key={c} value={c} className="bg-[#0e0e20] text-white">{c}</option>)}
                  </select>
                </div>
                <div>
                  <label className="text-xs text-white/50 mb-1.5 block">Excerpt (summary)</label>
                  <input type="text" placeholder="One-line summary…" className="form-input h-11 text-sm" value={editorContent.excerpt} onChange={e => setEditorContent({ ...editorContent, excerpt: e.target.value })} />
                </div>
              </div>
              <div>
                <label className="text-xs text-white/50 mb-1.5 block">Content *</label>
                <textarea rows={12} placeholder="Write your post content here… (Markdown / HTML supported)" className="form-input resize-none text-sm font-mono" value={editorContent.content} onChange={e => setEditorContent({ ...editorContent, content: e.target.value })} />
              </div>
              <div className="p-4 glass-card text-xs text-white/40 leading-relaxed">
                ℹ️ Your post will be submitted for admin review. Once approved, it will be published on the blog.
              </div>
              <div className="flex gap-3">
                <button onClick={submitForReview} disabled={submitting} className="btn-primary flex-1 justify-center py-3 text-sm disabled:opacity-60">
                  {submitting ? <><span className="spinner" /> Submitting…</> : <><Send className="w-4 h-4" /> Submit for Review</>}
                </button>
                <button onClick={() => setShowEditor(false)} className="btn-secondary px-6 py-3 text-sm">Cancel</button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Posts list */}
      <div className="flex flex-col gap-4">
        {posts.map((post) => (
          <div key={post.id} className="glass-card p-5 flex gap-4 items-center">
            {post.coverImage ? (
              <div className="relative w-16 h-16 rounded-xl overflow-hidden shrink-0">
                <Image src={post.coverImage} alt={post.title} fill className="object-cover" />
              </div>
            ) : (
              <div className="w-16 h-16 rounded-xl bg-white/05 border border-white/06 flex items-center justify-center text-2xl shrink-0">📝</div>
            )}
            <div className="flex-1 min-w-0">
              <p className="font-semibold text-white line-clamp-1">{post.title}</p>
              <div className="flex items-center gap-3 mt-1.5 flex-wrap">
                <span className="badge text-[10px]">{post.category}</span>
                <span className={
                  (post as any).status === 'published' ? 'status-published text-[10px]' :
                  (post as any).status === 'pending' ? 'status-pending text-[10px]' :
                  'status-draft text-[10px]'
                }>{(post as any).status}</span>
                <span className="text-xs text-white/30">{formatDate(post.publishedAt)}</span>
              </div>
            </div>
            <div className="flex items-center gap-1 shrink-0">
              <button className="p-2 rounded-lg text-white/30 hover:text-white hover:bg-white/05 transition-all"><Edit3 className="w-4 h-4" /></button>
              <button onClick={() => deletePost(post.id)} className="p-2 rounded-lg text-red-400/40 hover:text-red-400 hover:bg-red-500/10 transition-all"><Trash2 className="w-4 h-4" /></button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
