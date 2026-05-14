'use client';

import { useState } from 'react';
import { PORTFOLIO_ITEMS, PORTFOLIO_CATEGORIES } from '@/lib/data';
import { Plus, Edit3, Trash2, Eye, Star, Search } from 'lucide-react';
import Image from 'next/image';
import { formatNumber } from '@/lib/utils';
import toast from 'react-hot-toast';

export default function AdminPortfolioPage() {
  const [items, setItems] = useState(PORTFOLIO_ITEMS);
  const [showForm, setShowForm] = useState(false);
  const [search, setSearch] = useState('');
  const [form, setForm] = useState({ title: '', category: 'Commercial', client: '', embedUrl: '', thumbnail: '', description: '', duration: '' });

  const filtered = items.filter((i) =>
    i.title.toLowerCase().includes(search.toLowerCase()) || i.category.toLowerCase().includes(search.toLowerCase())
  );

  const handleAdd = (e: React.FormEvent) => {
    e.preventDefault();
    const newItem = { ...form, id: Date.now().toString(), views: 0, featured: false };
    setItems((prev) => [newItem, ...prev]);
    setShowForm(false);
    setForm({ title: '', category: 'Commercial', client: '', embedUrl: '', thumbnail: '', description: '', duration: '' });
    toast.success('Video added to portfolio!');
  };

  const toggleFeatured = (id: string) => setItems((prev) => prev.map((i) => i.id === id ? { ...i, featured: !i.featured } : i));
  const deleteItem = (id: string) => { setItems((prev) => prev.filter((i) => i.id !== id)); toast.success('Video removed.'); };

  return (
    <div className="flex flex-col gap-6">
      <div className="flex items-center justify-between flex-wrap gap-4">
        <div>
          <h1 className="font-heading text-2xl font-bold text-white">Portfolio Management</h1>
          <p className="text-sm text-white/45 mt-1">{items.length} videos · Manage your portfolio showcase</p>
        </div>
        <button onClick={() => setShowForm(true)} className="btn-primary text-sm py-2.5 px-4">
          <Plus className="w-4 h-4" /> Add Video
        </button>
      </div>

      {/* Add form modal */}
      {showForm && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm overflow-y-auto">
          <div className="glass-card p-8 w-full max-w-xl my-4">
            <h2 className="font-heading text-xl font-bold text-white mb-6">Add Portfolio Video</h2>
            <form onSubmit={handleAdd} className="flex flex-col gap-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="col-span-2">
                  <label className="text-xs text-white/50 mb-1.5 block">Title *</label>
                  <input type="text" placeholder="e.g. Brand Film for Nike" className="form-input h-11 text-sm" value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} required />
                </div>
                <div>
                  <label className="text-xs text-white/50 mb-1.5 block">Category</label>
                  <select className="form-input h-11 text-sm" value={form.category} onChange={(e) => setForm({ ...form, category: e.target.value })}>
                    {PORTFOLIO_CATEGORIES.filter((c) => c !== 'All').map((c) => <option key={c}>{c}</option>)}
                  </select>
                </div>
                <div>
                  <label className="text-xs text-white/50 mb-1.5 block">Client</label>
                  <input type="text" placeholder="e.g. Nike" className="form-input h-11 text-sm" value={form.client} onChange={(e) => setForm({ ...form, client: e.target.value })} />
                </div>
                <div className="col-span-2">
                  <label className="text-xs text-white/50 mb-1.5 block">YouTube / Vimeo Embed URL *</label>
                  <input type="url" placeholder="https://www.youtube.com/embed/..." className="form-input h-11 text-sm" value={form.embedUrl} onChange={(e) => setForm({ ...form, embedUrl: e.target.value })} required />
                </div>
                <div className="col-span-2">
                  <label className="text-xs text-white/50 mb-1.5 block">Thumbnail Image URL</label>
                  <input type="url" placeholder="https://images.unsplash.com/..." className="form-input h-11 text-sm" value={form.thumbnail} onChange={(e) => setForm({ ...form, thumbnail: e.target.value })} />
                </div>
                <div>
                  <label className="text-xs text-white/50 mb-1.5 block">Duration</label>
                  <input type="text" placeholder="2:30" className="form-input h-11 text-sm" value={form.duration} onChange={(e) => setForm({ ...form, duration: e.target.value })} />
                </div>
                <div className="col-span-2">
                  <label className="text-xs text-white/50 mb-1.5 block">Description</label>
                  <textarea rows={3} placeholder="Brief description of the project..." className="form-input resize-none text-sm" value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} />
                </div>
              </div>
              <div className="flex gap-3 mt-2">
                <button type="submit" className="btn-primary flex-1 justify-center py-3 text-sm">Add to Portfolio</button>
                <button type="button" onClick={() => setShowForm(false)} className="btn-secondary flex-1 justify-center py-3 text-sm">Cancel</button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Search */}
      <div className="relative max-w-sm">
        <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-white/30" />
        <input type="search" value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search videos…" className="form-input pl-10 h-11 text-sm w-full" />
      </div>

      {/* Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
        {filtered.map((item) => (
          <div key={item.id} className="glass-card overflow-hidden group">
            <div className="relative aspect-video">
              {item.thumbnail ? (
                <Image src={item.thumbnail} alt={item.title} fill className="object-cover" />
              ) : (
                <div className="absolute inset-0 bg-brand-500/10 flex items-center justify-center text-white/20 text-4xl">🎬</div>
              )}
              <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-2">
                <button onClick={() => toggleFeatured(item.id)} className={`p-2 rounded-lg text-sm transition-all ${item.featured ? 'bg-yellow-500/30 text-yellow-300' : 'bg-white/10 text-white/60 hover:text-yellow-300'}`} title={item.featured ? 'Remove from featured' : 'Mark as featured'}>
                  <Star className={`w-4 h-4 ${item.featured ? 'fill-current' : ''}`} />
                </button>
                <button className="p-2 rounded-lg bg-white/10 text-white/60 hover:text-white transition-all" title="Edit">
                  <Edit3 className="w-4 h-4" />
                </button>
                <button onClick={() => deleteItem(item.id)} className="p-2 rounded-lg bg-red-500/20 text-red-400 hover:bg-red-500/30 transition-all" title="Delete">
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
              {item.featured && (
                <div className="absolute top-2 left-2"><span className="badge-accent text-[10px]">★ Featured</span></div>
              )}
            </div>
            <div className="p-4">
              <p className="font-semibold text-white text-sm line-clamp-1">{item.title}</p>
              <div className="flex items-center justify-between mt-1">
                <span className="badge text-[10px]">{item.category}</span>
                <div className="flex items-center gap-1 text-xs text-white/30">
                  <Eye className="w-3 h-3" /> {formatNumber(item.views)}
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
