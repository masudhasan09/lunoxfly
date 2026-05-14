'use client';

import Image from 'next/image';
import ScrollReveal from '@/components/ScrollReveal';
import { PORTFOLIO_ITEMS, PORTFOLIO_CATEGORIES } from '@/lib/data';
import { formatNumber } from '@/lib/utils';
import { Play, Eye, Clock, Share2, X } from 'lucide-react';
import { useState, useEffect } from 'react';
import type { Metadata } from 'next';

function VideoModal({ item, onClose }: { item: typeof PORTFOLIO_ITEMS[0]; onClose: () => void }) {
  useEffect(() => {
    const h = (e: KeyboardEvent) => { if (e.key === 'Escape') onClose(); };
    document.addEventListener('keydown', h);
    document.body.style.overflow = 'hidden';
    return () => { document.removeEventListener('keydown', h); document.body.style.overflow = ''; };
  }, [onClose]);

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/85 backdrop-blur-md" onClick={onClose}>
      <div className="relative w-full max-w-5xl" onClick={(e) => e.stopPropagation()}>
        {/* Close */}
        <button onClick={onClose} className="absolute -top-10 right-0 flex items-center gap-2 text-white/60 hover:text-white text-sm transition-colors">
          <X className="w-4 h-4" /> Close
        </button>

        {/* Video */}
        <div className="relative aspect-video rounded-2xl overflow-hidden mb-5">
          <iframe src={`${item.embedUrl}?autoplay=1`} className="w-full h-full" allow="autoplay; fullscreen" allowFullScreen />
        </div>

        {/* Info */}
        <div className="glass-card p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <span className="badge text-[10px]">{item.category}</span>
              <span className="text-xs text-white/40">{item.client}</span>
            </div>
            <h2 className="font-heading font-bold text-white text-xl">{item.title}</h2>
            <p className="text-sm text-white/50 mt-1">{item.description}</p>
          </div>
          <div className="flex items-center gap-5 shrink-0">
            <div className="flex items-center gap-1.5 text-sm text-white/50">
              <Eye className="w-4 h-4" />
              <span>{formatNumber(item.views)}</span>
            </div>
            <div className="flex items-center gap-1.5 text-sm text-white/50">
              <Clock className="w-4 h-4" />
              <span>{item.duration}</span>
            </div>
            <button className="flex items-center gap-1.5 text-sm text-white/50 hover:text-white transition-colors">
              <Share2 className="w-4 h-4" /> Share
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function WorkPage() {
  const [activeCategory, setActiveCategory] = useState('All');
  const [activeItem, setActiveItem] = useState<typeof PORTFOLIO_ITEMS[0] | null>(null);

  const filtered = activeCategory === 'All'
    ? PORTFOLIO_ITEMS
    : PORTFOLIO_ITEMS.filter((p) => p.category === activeCategory);

  return (
    <>
      {activeItem && <VideoModal item={activeItem} onClose={() => setActiveItem(null)} />}

      {/* Header */}
      <section className="pt-32 pb-16 relative hero-bg overflow-hidden">
        <div className="mesh-gradient" />
        <div className="section-container relative z-10 text-center">
          <ScrollReveal>
            <div className="section-label mb-4 justify-center">
              <Play className="w-3.5 h-3.5 fill-current" /> Portfolio
            </div>
            <h1 className="font-heading text-5xl sm:text-7xl font-bold text-white mb-5">
              Our <span className="gradient-text">Creative Work</span>
            </h1>
            <p className="text-white/55 text-lg max-w-2xl mx-auto">
              {PORTFOLIO_ITEMS.length} projects spanning commercials, documentaries, music videos, and more. Click any to watch.
            </p>
          </ScrollReveal>
        </div>
      </section>

      {/* Filter */}
      <section className="py-8 sticky top-16 z-40 bg-[#070711]/80 backdrop-blur-xl border-b border-white/06">
        <div className="section-container">
          <div className="flex items-center gap-2 overflow-x-auto pb-1 scrollbar-hide">
            {PORTFOLIO_CATEGORIES.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`filter-btn whitespace-nowrap shrink-0 ${activeCategory === cat ? 'active' : ''}`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Grid */}
      <section className="py-16">
        <div className="section-container">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {filtered.map((item, i) => (
              <ScrollReveal key={item.id} delay={i * 60}>
                <div
                  className="video-thumb glass-card-hover group cursor-pointer"
                  onClick={() => setActiveItem(item)}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => e.key === 'Enter' && setActiveItem(item)}
                  aria-label={`Play ${item.title}`}
                >
                  <Image
                    src={item.thumbnail}
                    alt={item.title}
                    fill
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/10 to-transparent z-10 transition-all duration-300 group-hover:from-black/60" />

                  {/* Play button */}
                  <div className="absolute inset-0 flex items-center justify-center z-20">
                    <div className="w-14 h-14 rounded-full bg-white/90 flex items-center justify-center shadow-2xl scale-75 opacity-0 group-hover:opacity-100 group-hover:scale-100 transition-all duration-300">
                      <Play className="w-5 h-5 text-gray-900 fill-gray-900 ml-0.5" />
                    </div>
                  </div>

                  {/* Featured badge */}
                  {item.featured && (
                    <div className="absolute top-3 left-3 z-20">
                      <span className="badge-accent text-[10px]">★ Featured</span>
                    </div>
                  )}

                  {/* Duration */}
                  <div className="absolute top-3 right-3 z-20 px-2 py-0.5 rounded-md bg-black/60 text-xs text-white/80 font-medium">
                    {item.duration}
                  </div>

                  {/* Info */}
                  <div className="absolute bottom-0 left-0 right-0 p-5 z-20">
                    <span className="badge text-[10px] mb-2 inline-block">{item.category}</span>
                    <h3 className="font-heading font-bold text-white text-base leading-tight">{item.title}</h3>
                    <div className="flex items-center justify-between mt-2">
                      <span className="text-xs text-white/40">{item.client}</span>
                      <div className="flex items-center gap-1 text-xs text-white/40">
                        <Eye className="w-3 h-3" /> {formatNumber(item.views)}
                      </div>
                    </div>
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>

          {filtered.length === 0 && (
            <div className="text-center py-20 text-white/40">
              <p className="text-5xl mb-4">🎬</p>
              <p>No projects in this category yet.</p>
            </div>
          )}
        </div>
      </section>
    </>
  );
}
