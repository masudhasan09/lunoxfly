'use client';

import { useState, useEffect, useCallback } from 'react';
import { PORTFOLIO_CATEGORIES } from '@/lib/data';
import { Plus, Trash2, Eye, Star, Search, Loader2 } from 'lucide-react';
import Image from 'next/image';
import toast from 'react-hot-toast';

// ── Types ────────────────────────────────────────────────────────
interface PortfolioItem {
  id: string; title: string; category: string; client?: string | null;
  embedUrl: string; thumbnail?: string | null; description?: string | null;
  duration?: string | null; platform: string; aspectRatio: string;
  views: number; featured: boolean; createdAt: string;
}
type Platform = 'youtube' | 'youtube-short' | 'vimeo' | 'instagram' | 'facebook' | null;

// ── Platform detection ────────────────────────────────────────────
function detectPlatform(url: string): Platform {
  if (url.includes('youtube.com/shorts/')) return 'youtube-short';
  if (/(?:youtube\.com\/(?:embed\/|watch\?v=)|youtu\.be\/)/.test(url)) return 'youtube';
  if (/(?:vimeo\.com|player\.vimeo\.com)/.test(url)) return 'vimeo';
  if (url.includes('instagram.com')) return 'instagram';
  if (url.includes('facebook.com') || url.includes('fb.watch')) return 'facebook';
  return null;
}

// ── Convert any URL → proper embed URL ───────────────────────────
function toEmbedUrl(url: string): string {
  // YouTube Shorts
  const shortsMatch = url.match(/youtube\.com\/shorts\/([a-zA-Z0-9_-]{11})/);
  if (shortsMatch) return `https://www.youtube.com/embed/${shortsMatch[1]}`;

  // YouTube regular (watch, youtu.be, already-embed)
  const ytMatch = url.match(/(?:youtube\.com\/(?:embed\/|watch\?v=)|youtu\.be\/)([a-zA-Z0-9_-]{11})/);
  if (ytMatch) return `https://www.youtube.com/embed/${ytMatch[1]}`;

  // Vimeo
  const vimeoMatch = url.match(/(?:vimeo\.com\/(?:video\/)?|player\.vimeo\.com\/video\/)(\d+)/);
  if (vimeoMatch) return `https://player.vimeo.com/video/${vimeoMatch[1]}`;

  // Instagram (post, reel, tv)
  const igMatch = url.match(/instagram\.com\/(p|reel|tv)\/([A-Za-z0-9_-]+)/);
  if (igMatch) return `https://www.instagram.com/${igMatch[1]}/${igMatch[2]}/embed/`;

  // Facebook video
  if (url.includes('facebook.com') || url.includes('fb.watch')) {
    return `https://www.facebook.com/plugins/video.php?href=${encodeURIComponent(url)}&show_text=false&mute=0`;
  }

  return url;
}

// ── Extract thumbnail ─────────────────────────────────────────────
async function getThumbnail(url: string, platform: Platform): Promise<string> {
  if (platform === 'youtube' || platform === 'youtube-short') {
    const m = url.match(/(?:youtube\.com\/(?:shorts\/|embed\/|watch\?v=)|youtu\.be\/)([a-zA-Z0-9_-]{11})/);
    if (m) return `https://img.youtube.com/vi/${m[1]}/hqdefault.jpg`;
  }
  if (platform === 'vimeo') {
    const m = url.match(/(?:vimeo\.com\/(?:video\/)?|player\.vimeo\.com\/video\/)(\d+)/);
    if (m) {
      try {
        const res = await fetch(`https://vimeo.com/api/v2/video/${m[1]}.json`);
        const data = await res.json();
        return data[0]?.thumbnail_large ?? '';
      } catch { return ''; }
    }
  }
  // Instagram & Facebook — no public thumbnail API, return empty (icon shown instead)
  return '';
}

// ── Platform badge labels + colors ───────────────────────────────
const PLATFORM_META: Record<string, { label: string; color: string; icon: string }> = {
  youtube:       { label: 'YouTube',    color: 'bg-red-500/20 text-red-400',     icon: '▶' },
  'youtube-short': { label: 'YT Short', color: 'bg-red-500/20 text-red-400',     icon: '↑' },
  vimeo:         { label: 'Vimeo',      color: 'bg-cyan-500/20 text-cyan-400',   icon: '▶' },
  instagram:     { label: 'Instagram',  color: 'bg-pink-500/20 text-pink-400',   icon: '◈' },
  facebook:      { label: 'Facebook',   color: 'bg-blue-500/20 text-blue-400',   icon: '◈' },
};

const emptyForm = { title: '', category: 'Commercial', client: '', embedUrl: '', thumbnail: '', description: '', duration: '' };

export default function AdminPortfolioPage() {
  const [items, setItems] = useState<PortfolioItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [search, setSearch] = useState('');
  const [form, setForm] = useState(emptyForm);
  const [thumbLoading, setThumbLoading] = useState(false);
  const [platform, setPlatform] = useState<Platform>(null);
  const [saving, setSaving] = useState(false);

  const fetchItems = useCallback(async () => {
    setLoading(true);
    try {
      const res = await fetch('/api/portfolio');
      if (res.ok) setItems(await res.json());
    } catch { toast.error('Network error loading portfolio.'); }
    finally { setLoading(false); }
  }, []);

  useEffect(() => { fetchItems(); }, [fetchItems]);

  const filtered = items.filter((i) =>
    i.title.toLowerCase().includes(search.toLowerCase()) ||
    i.category.toLowerCase().includes(search.toLowerCase())
  );

  // Auto-detect platform, convert to embed URL, fetch thumbnail
  const handleEmbedUrlChange = async (url: string) => {
    const p = detectPlatform(url);
    const embedUrl = toEmbedUrl(url);
    setPlatform(p);
    setForm((f) => ({ ...f, embedUrl, thumbnail: '' }));
    if (!url || !p) return;
    setThumbLoading(true);
    const thumb = await getThumbnail(url, p);
    setForm((f) => ({ ...f, thumbnail: thumb }));
    setThumbLoading(false);
  };

  const handleAdd = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    const aspectRatio = platform === 'youtube-short' || platform === 'instagram' ? '9:16' : '16:9';
    try {
      const res = await fetch('/api/portfolio', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...form, platform: platform ?? 'youtube', aspectRatio }),
      });
      if (res.ok) {
        const created = await res.json();
        setItems((prev) => [created, ...prev]);
        setShowForm(false); setForm(emptyForm); setPlatform(null);
        toast.success('Video saved!');
      } else { toast.error('Failed to save — is the database running?'); }
    } catch { toast.error('Network error.'); }
    finally { setSaving(false); }
  };

  const toggleFeatured = async (item: PortfolioItem) => {
    const newVal = !item.featured;
    setItems((prev) => prev.map((i) => i.id === item.id ? { ...i, featured: newVal } : i));
    await fetch(`/api/portfolio/${item.id}`, { method: 'PATCH', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ featured: newVal }) });
  };

  const deleteItem = async (id: string) => {
    setItems((prev) => prev.filter((i) => i.id !== id));
    await fetch(`/api/portfolio/${id}`, { method: 'DELETE' });
    toast.success('Removed.');
  };

  const pm = platform ? PLATFORM_META[platform] : null;

  return (
    <div className="flex flex-col gap-6">
      <div className="flex items-center justify-between flex-wrap gap-4">
        <div>
          <h1 className="font-heading text-2xl font-bold text-white">Portfolio Management</h1>
          <p className="text-sm text-white/45 mt-1">{items.length} videos · Supports YouTube, Shorts, Vimeo, Instagram, Facebook</p>
        </div>
        <button onClick={() => setShowForm(true)} className="btn-primary text-sm py-2.5 px-4">
          <Plus className="w-4 h-4" /> Add Video
        </button>
      </div>

      {/* Modal */}
      {showForm && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm overflow-y-auto">
          <div className="glass-card p-8 w-full max-w-xl my-4">
            <h2 className="font-heading text-xl font-bold text-white mb-2">Add Portfolio Video</h2>
            <p className="text-xs text-white/40 mb-6">Supports YouTube, YouTube Shorts, Vimeo, Instagram Reels, Facebook Videos</p>
            <form onSubmit={handleAdd} className="flex flex-col gap-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="col-span-2">
                  <label className="text-xs text-white/50 mb-1.5 block">Title *</label>
                  <input type="text" placeholder="e.g. Brand Film for Nike" className="form-input h-11 text-sm"
                    value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} required />
                </div>
                <div>
                  <label className="text-xs text-white/50 mb-1.5 block">Category</label>
                  <select className="form-input h-11 text-sm" value={form.category} onChange={(e) => setForm({ ...form, category: e.target.value })}>
                    {PORTFOLIO_CATEGORIES.filter((c) => c !== 'All').map((c) => <option key={c}>{c}</option>)}
                  </select>
                </div>
                <div>
                  <label className="text-xs text-white/50 mb-1.5 block">Client</label>
                  <input type="text" placeholder="e.g. Nike" className="form-input h-11 text-sm"
                    value={form.client} onChange={(e) => setForm({ ...form, client: e.target.value })} />
                </div>
                <div className="col-span-2">
                  <label className="text-xs text-white/50 mb-1.5 block">
                    Video URL *
                    {pm && <span className={`ml-2 text-[10px] font-semibold px-2 py-0.5 rounded-full ${pm.color}`}>{pm.icon} {pm.label} detected</span>}
                  </label>
                  <input type="url" className="form-input h-11 text-sm"
                    placeholder="YouTube / Shorts / Vimeo / Instagram / Facebook URL"
                    value={form.embedUrl} onChange={(e) => handleEmbedUrlChange(e.target.value)} required />
                  <p className="text-[10px] text-white/25 mt-1">
                    youtube.com/watch · youtu.be · youtube.com/shorts · vimeo.com · instagram.com/reel · facebook.com
                  </p>
                </div>

                {/* Thumbnail preview */}
                <div className="col-span-2">
                  {thumbLoading && (
                    <div className="h-28 rounded-xl bg-white/[0.04] border border-white/[0.06] flex items-center justify-center gap-2 text-white/40 text-sm">
                      <Loader2 className="w-4 h-4 animate-spin" /> Fetching thumbnail…
                    </div>
                  )}
                  {!thumbLoading && form.thumbnail && (
                    <div className={`relative rounded-xl overflow-hidden border border-white/[0.08] ${platform === 'youtube-short' || platform === 'instagram' ? 'aspect-[9/16] max-h-48' : 'aspect-video'}`}>
                      <Image src={form.thumbnail} alt="Thumbnail" fill className="object-cover" />
                      {pm && <div className="absolute top-2 left-2 text-[10px] px-2 py-0.5 rounded-full bg-black/60 text-white">{pm.icon} {pm.label} · auto-detected thumbnail</div>}
                    </div>
                  )}
                  {!thumbLoading && !form.thumbnail && platform && ['instagram','facebook'].includes(platform) && (
                    <div className="h-16 rounded-xl bg-white/[0.03] border border-white/[0.06] flex items-center justify-center text-white/30 text-xs gap-2">
                      {pm?.icon} {pm?.label} — thumbnail not available (video will still play)
                    </div>
                  )}
                  {!thumbLoading && !form.thumbnail && form.embedUrl && platform && !['instagram','facebook'].includes(platform) && (
                    <div className="h-16 rounded-xl bg-white/[0.03] border border-white/[0.06] flex items-center justify-center text-white/30 text-xs">
                      Could not detect thumbnail — check URL format
                    </div>
                  )}
                </div>

                <div>
                  <label className="text-xs text-white/50 mb-1.5 block">Duration</label>
                  <input type="text" placeholder="2:30" className="form-input h-11 text-sm"
                    value={form.duration} onChange={(e) => setForm({ ...form, duration: e.target.value })} />
                </div>
                <div className="col-span-2">
                  <label className="text-xs text-white/50 mb-1.5 block">Description</label>
                  <textarea rows={2} placeholder="Brief description..." className="form-input resize-none text-sm"
                    value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} />
                </div>
              </div>
              <div className="flex gap-3 mt-2">
                <button type="submit" disabled={saving} className="btn-primary flex-1 justify-center py-3 text-sm disabled:opacity-60">
                  {saving ? <><Loader2 className="w-4 h-4 animate-spin" /> Saving…</> : 'Add to Portfolio'}
                </button>
                <button type="button" onClick={() => { setShowForm(false); setForm(emptyForm); setPlatform(null); }}
                  className="btn-secondary flex-1 justify-center py-3 text-sm">Cancel</button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Search */}
      <div className="relative max-w-sm">
        <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-white/30" />
        <input type="search" value={search} onChange={(e) => setSearch(e.target.value)}
          placeholder="Search videos…" className="form-input pl-10 h-11 text-sm w-full" />
      </div>

      {loading && <div className="flex items-center justify-center py-20 gap-3 text-white/40"><Loader2 className="w-5 h-5 animate-spin" /> Loading…</div>}
      {!loading && items.length === 0 && (
        <div className="glass-card p-16 text-center text-white/30">
          <div className="text-5xl mb-4">🎬</div>
          <p className="text-sm">No videos yet. Click <strong className="text-white/50">Add Video</strong> to get started.</p>
        </div>
      )}

      {!loading && (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
          {filtered.map((item) => {
            const meta = PLATFORM_META[item.platform] ?? PLATFORM_META['youtube'];
            return (
              <div key={item.id} className="glass-card overflow-hidden group">
                <div className="relative aspect-video">
                  {item.thumbnail
                    ? <Image src={item.thumbnail} alt={item.title} fill className="object-cover" />
                    : <div className="absolute inset-0 flex items-center justify-center text-4xl bg-violet-500/10">{meta.icon}</div>
                  }
                  <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-2">
                    <button onClick={() => toggleFeatured(item)}
                      className={`p-2 rounded-lg transition-all ${item.featured ? 'bg-yellow-500/30 text-yellow-300' : 'bg-white/10 text-white/60 hover:text-yellow-300'}`}>
                      <Star className={`w-4 h-4 ${item.featured ? 'fill-current' : ''}`} />
                    </button>
                    <button onClick={() => deleteItem(item.id)} className="p-2 rounded-lg bg-red-500/20 text-red-400 hover:bg-red-500/30 transition-all">
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                  {item.featured && <div className="absolute top-2 left-2"><span className="badge-accent text-[10px]">★ Featured</span></div>}
                  <div className={`absolute top-2 right-2 text-[10px] px-1.5 py-0.5 rounded-full ${meta.color}`}>{meta.label}</div>
                  {item.aspectRatio === '9:16' && (
                    <div className="absolute bottom-2 right-2 text-[10px] px-1.5 py-0.5 rounded-full bg-violet-500/20 text-violet-300">Short</div>
                  )}
                </div>
                <div className="p-4">
                  <p className="font-semibold text-white text-sm line-clamp-1">{item.title}</p>
                  <div className="flex items-center justify-between mt-1">
                    <span className="badge text-[10px]">{item.category}</span>
                    <div className="flex items-center gap-1 text-xs text-white/30"><Eye className="w-3 h-3" /> {item.views.toLocaleString()}</div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
