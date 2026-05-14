'use client';

import { useState } from 'react';
import { Plus, Trash2, Eye, Youtube, X } from 'lucide-react';
import { formatNumber } from '@/lib/utils';
import toast from 'react-hot-toast';

const MY_VIDEOS = [
  { id: '1', title: 'Color Theory in Film', platform: 'YouTube', embedUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ', status: 'approved', views: 4200, submitted: '2026-05-01' },
  { id: '2', title: 'Sound Design Basics', platform: 'Vimeo', embedUrl: 'https://player.vimeo.com/video/123456', status: 'pending', views: 0, submitted: '2026-05-12' },
];

const PLATFORMS = ['YouTube', 'Vimeo', 'Instagram', 'Facebook', 'TikTok', 'Twitter/X'];

export default function DashboardVideosPage() {
  const [videos, setVideos] = useState(MY_VIDEOS);
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState({ title: '', platform: 'YouTube', embedUrl: '', description: '' });

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    setVideos(prev => [...prev, { ...form, id: Date.now().toString(), status: 'pending', views: 0, submitted: new Date().toISOString().split('T')[0] }]);
    setShowForm(false);
    setForm({ title: '', platform: 'YouTube', embedUrl: '', description: '' });
    toast.success('Video submitted for review!');
  };

  return (
    <div className="flex flex-col gap-6">
      <div className="flex items-center justify-between flex-wrap gap-4">
        <div>
          <h1 className="font-heading text-2xl font-bold text-white">My Video Submissions</h1>
          <p className="text-sm text-white/45 mt-1">Submit YouTube, Vimeo, or social video links for admin review.</p>
        </div>
        <button onClick={() => setShowForm(true)} className="btn-primary text-sm py-2.5 px-4">
          <Plus className="w-4 h-4" /> Submit Video
        </button>
      </div>

      {showForm && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm">
          <div className="glass-card p-8 w-full max-w-lg">
            <div className="flex items-center justify-between mb-6">
              <h2 className="font-heading text-xl font-bold text-white">Submit a Video</h2>
              <button onClick={() => setShowForm(false)} className="text-white/40 hover:text-white"><X className="w-5 h-5" /></button>
            </div>
            <form onSubmit={submit} className="flex flex-col gap-4">
              <div>
                <label className="text-xs text-white/50 mb-1.5 block">Video Title *</label>
                <input type="text" className="form-input h-11 text-sm" value={form.title} onChange={e => setForm({ ...form, title: e.target.value })} required />
              </div>
              <div>
                <label className="text-xs text-white/50 mb-1.5 block">Platform</label>
                <select className="form-input h-11 text-sm" value={form.platform} onChange={e => setForm({ ...form, platform: e.target.value })}>
                  {PLATFORMS.map(p => <option key={p}>{p}</option>)}
                </select>
              </div>
              <div>
                <label className="text-xs text-white/50 mb-1.5 block">Embed URL *</label>
                <input type="url" placeholder="https://www.youtube.com/embed/..." className="form-input h-11 text-sm" value={form.embedUrl} onChange={e => setForm({ ...form, embedUrl: e.target.value })} required />
              </div>
              <div className="flex gap-3 mt-2">
                <button type="submit" className="btn-primary flex-1 justify-center py-3 text-sm">Submit for Review</button>
                <button type="button" onClick={() => setShowForm(false)} className="btn-secondary flex-1 justify-center py-3 text-sm">Cancel</button>
              </div>
            </form>
          </div>
        </div>
      )}

      <div className="flex flex-col gap-4">
        {videos.map((v) => (
          <div key={v.id} className="glass-card p-5 flex gap-4 items-center">
            <div className="w-12 h-12 rounded-xl bg-brand-500/10 border border-brand-500/20 flex items-center justify-center text-brand-400 shrink-0">
              <Youtube className="w-5 h-5" />
            </div>
            <div className="flex-1 min-w-0">
              <p className="font-semibold text-white">{v.title}</p>
              <div className="flex items-center gap-3 mt-1.5 flex-wrap">
                <span className="tag text-[10px]">{v.platform}</span>
                <span className={v.status === 'approved' ? 'status-published text-[10px]' : 'status-pending text-[10px]'}>{v.status}</span>
                {v.status === 'approved' && <span className="flex items-center gap-1 text-xs text-white/40"><Eye className="w-3 h-3" />{formatNumber(v.views)}</span>}
              </div>
            </div>
            <button onClick={() => setVideos(prev => prev.filter(x => x.id !== v.id))} className="p-2 rounded-lg text-red-400/40 hover:text-red-400 hover:bg-red-500/10 transition-all shrink-0">
              <Trash2 className="w-4 h-4" />
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
