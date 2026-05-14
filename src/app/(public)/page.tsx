'use client';

import Link from 'next/link';
import Image from 'next/image';
import ScrollReveal from '@/components/ScrollReveal';
import { PORTFOLIO_ITEMS, SERVICES, TESTIMONIALS, STATS, BLOG_POSTS } from '@/lib/data';
import { formatNumber, formatDate } from '@/lib/utils';
import {
  Play, ArrowRight, Star, ChevronRight, CheckCircle2, Sparkles, TrendingUp, Award
} from 'lucide-react';
import { useState, useEffect, useRef } from 'react';

// ── Video Modal ─────────────────────────────────────────────────────
function VideoModal({ url, onClose }: { url: string; onClose: () => void }) {
  useEffect(() => {
    const handler = (e: KeyboardEvent) => { if (e.key === 'Escape') onClose(); };
    document.addEventListener('keydown', handler);
    document.body.style.overflow = 'hidden';
    return () => { document.removeEventListener('keydown', handler); document.body.style.overflow = ''; };
  }, [onClose]);

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-4xl aspect-video rounded-2xl overflow-hidden shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <iframe
          src={`${url}?autoplay=1`}
          className="w-full h-full"
          allow="autoplay; fullscreen"
          allowFullScreen
        />
        <button
          onClick={onClose}
          className="absolute top-3 right-3 w-8 h-8 rounded-full bg-black/60 flex items-center justify-center text-white hover:bg-black/80 transition-all"
        >
          ✕
        </button>
      </div>
    </div>
  );
}

// ── Cursor Glow ─────────────────────────────────────────────────────
function CursorGlow() {
  useEffect(() => {
    const glow = document.getElementById('cursor-glow');
    if (!glow) return;
    const move = (e: MouseEvent) => {
      glow.style.left = e.clientX + 'px';
      glow.style.top = e.clientY + 'px';
    };
    window.addEventListener('mousemove', move);
    return () => window.removeEventListener('mousemove', move);
  }, []);
  return null;
}

// ── Marquee (Testimonials) ──────────────────────────────────────────
function TestimonialsMarquee() {
  const doubled = [...TESTIMONIALS, ...TESTIMONIALS];
  return (
    <div className="overflow-hidden">
      <div className="marquee-track gap-5">
        {doubled.map((t, i) => (
          <div key={i} className="glass-card p-6 w-80 shrink-0">
            <div className="flex items-center gap-1 mb-3">
              {Array.from({ length: t.rating }).map((_, s) => (
                <Star key={s} className="w-3.5 h-3.5 fill-yellow-400 text-yellow-400" />
              ))}
            </div>
            <p className="text-sm text-white/70 leading-relaxed mb-4 line-clamp-3">&ldquo;{t.content}&rdquo;</p>
            <div className="flex items-center gap-3">
              <Image src={t.avatar} alt={t.name} width={36} height={36} className="rounded-full object-cover w-9 h-9" />
              <div>
                <p className="text-sm font-semibold text-white">{t.name}</p>
                <p className="text-xs text-white/40">{t.role}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

// ── Main Page ───────────────────────────────────────────────────────
export default function HomePage() {
  const [activeVideo, setActiveVideo] = useState<string | null>(null);
  const featured = PORTFOLIO_ITEMS.filter((p) => p.featured).slice(0, 4);
  const latestPosts = BLOG_POSTS.slice(0, 3);

  return (
    <>
      <CursorGlow />
      {activeVideo && <VideoModal url={activeVideo} onClose={() => setActiveVideo(null)} />}

      {/* ── HERO ─────────────────────────────────────────────────── */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden hero-bg pt-20">
        <div className="mesh-gradient" />

        {/* Floating orbs */}
        <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-brand-500/10 rounded-full blur-3xl animate-float" style={{ animationDelay: '0s' }} />
        <div className="absolute top-1/3 right-1/4 w-48 h-48 bg-cyan-500/08 rounded-full blur-3xl animate-float" style={{ animationDelay: '2s' }} />
        <div className="absolute bottom-1/4 left-1/3 w-56 h-56 bg-purple-500/06 rounded-full blur-3xl animate-float" style={{ animationDelay: '4s' }} />

        <div className="section-container relative z-10 py-24 text-center">
          {/* Label */}
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-brand-500/10 border border-brand-500/20 mb-8 animate-fade-up">
            <Sparkles className="w-3.5 h-3.5 text-brand-400" />
            <span className="text-xs font-medium text-brand-400 tracking-wide">Premium Video Editing Studio</span>
          </div>

          {/* Headline */}
          <h1 className="font-heading text-5xl sm:text-6xl lg:text-8xl font-bold text-white leading-[1.05] tracking-tight mb-6 animate-fade-up" style={{ animationDelay: '0.1s' }}>
            We Turn{' '}
            <span className="gradient-text">Raw Footage</span>
            <br />
            Into Cinematic{' '}
            <span className="relative">
              <span className="gradient-text-blue">Stories</span>
              <svg className="absolute -bottom-2 left-0 w-full" height="6" viewBox="0 0 300 6" fill="none">
                <path d="M0 3 Q75 0 150 3 Q225 6 300 3" stroke="url(#underline)" strokeWidth="2.5" strokeLinecap="round"/>
                <defs>
                  <linearGradient id="underline" x1="0" y1="0" x2="300" y2="0">
                    <stop stopColor="#3b6ef7" />
                    <stop offset="1" stopColor="#22d3ee" />
                  </linearGradient>
                </defs>
              </svg>
            </span>
          </h1>

          <p className="text-base sm:text-xl text-white/55 max-w-2xl mx-auto leading-relaxed mb-10 animate-fade-up" style={{ animationDelay: '0.2s' }}>
            FrameCraft Studio delivers world-class video editing, color grading, and motion graphics that captivate audiences and grow brands — on time, every time.
          </p>

          {/* CTAs */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16 animate-fade-up" style={{ animationDelay: '0.3s' }}>
            <Link href="/work" className="btn-primary px-8 py-4 text-base">
              <span>View Our Work</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
            <Link href="/book" className="btn-secondary px-8 py-4 text-base">
              Book a Free Call
            </Link>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 max-w-3xl mx-auto animate-fade-up" style={{ animationDelay: '0.4s' }}>
            {STATS.map((stat) => (
              <div key={stat.label} className="glass-card px-4 py-5">
                <div className="text-2xl font-heading font-bold text-white mb-1">{stat.value}</div>
                <div className="text-xs text-white/40">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 animate-bounce">
          <span className="text-xs text-white/30 tracking-widest uppercase">Scroll</span>
          <div className="w-px h-8 bg-gradient-to-b from-white/30 to-transparent" />
        </div>
      </section>

      {/* ── FEATURED WORK ─────────────────────────────────────────── */}
      <section className="py-24 lg:py-32 relative">
        <div className="section-container">
          <ScrollReveal className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-14">
            <div>
              <div className="section-label mb-3">
                <TrendingUp className="w-3.5 h-3.5" /> Featured Work
              </div>
              <h2 className="font-heading text-3xl sm:text-5xl font-bold text-white">
                Our Latest <span className="gradient-text">Projects</span>
              </h2>
            </div>
            <Link href="/work" className="btn-outline shrink-0">
              View All Work <ArrowRight className="w-4 h-4" />
            </Link>
          </ScrollReveal>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            {featured.map((item, i) => (
              <ScrollReveal key={item.id} delay={i * 100}>
                <div
                  className="video-thumb glass-card-hover group cursor-pointer"
                  onClick={() => setActiveVideo(item.embedUrl)}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => e.key === 'Enter' && setActiveVideo(item.embedUrl)}
                  aria-label={`Play ${item.title}`}
                >
                  <Image
                    src={item.thumbnail}
                    alt={item.title}
                    fill
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                    sizes="(max-width: 640px) 100vw, 50vw"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent z-10" />

                  {/* Play button */}
                  <div className="absolute inset-0 flex items-center justify-center z-20 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <div className="w-16 h-16 rounded-full bg-white/90 flex items-center justify-center shadow-2xl scale-90 group-hover:scale-100 transition-transform duration-300">
                      <Play className="w-6 h-6 text-gray-900 fill-gray-900 ml-1" />
                    </div>
                  </div>

                  {/* Info overlay */}
                  <div className="absolute bottom-0 left-0 right-0 p-5 z-20">
                    <div className="flex items-center gap-2 mb-2">
                      <span className="badge text-[10px]">{item.category}</span>
                      <span className="text-xs text-white/50">{item.duration}</span>
                    </div>
                    <h3 className="font-heading font-bold text-white text-lg leading-tight">{item.title}</h3>
                    <p className="text-xs text-white/50 mt-0.5">{item.client}</p>
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* ── SERVICES OVERVIEW ─────────────────────────────────────── */}
      <section className="py-24 lg:py-32 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-brand-500/[0.03] to-transparent pointer-events-none" />
        <div className="section-container relative z-10">
          <ScrollReveal className="text-center mb-16">
            <div className="section-label mb-3 justify-center">
              <Award className="w-3.5 h-3.5" /> What We Do
            </div>
            <h2 className="font-heading text-3xl sm:text-5xl font-bold text-white mb-4">
              Services Built for <span className="gradient-text">Visionaries</span>
            </h2>
            <p className="text-white/50 max-w-xl mx-auto">
              From quick social clips to full cinematic productions — we have a service for every creative need.
            </p>
          </ScrollReveal>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {SERVICES.map((service, i) => (
              <ScrollReveal key={service.id} delay={i * 80}>
                <div className="glass-card-hover p-7 h-full flex flex-col group">
                  <div className="text-4xl mb-5 group-hover:scale-110 transition-transform duration-300 w-fit">{service.icon}</div>
                  <h3 className="font-heading font-bold text-white text-xl mb-3">{service.title}</h3>
                  <p className="text-sm text-white/55 leading-relaxed mb-5 flex-1">{service.description}</p>
                  <ul className="flex flex-col gap-2">
                    {service.features.slice(0, 3).map((f) => (
                      <li key={f} className="flex items-center gap-2 text-xs text-white/50">
                        <CheckCircle2 className="w-3.5 h-3.5 text-brand-400 shrink-0" />
                        {f}
                      </li>
                    ))}
                  </ul>
                  <Link href="/services" className="mt-5 flex items-center gap-1 text-xs font-semibold text-brand-400 hover:text-brand-300 transition-colors group/link">
                    Learn More <ChevronRight className="w-3.5 h-3.5 group-hover/link:translate-x-0.5 transition-transform" />
                  </Link>
                </div>
              </ScrollReveal>
            ))}
          </div>

          <ScrollReveal className="text-center mt-10">
            <Link href="/services" className="btn-primary px-8 py-4">
              Explore All Services <ArrowRight className="w-4 h-4" />
            </Link>
          </ScrollReveal>
        </div>
      </section>

      {/* ── TESTIMONIALS ──────────────────────────────────────────── */}
      <section className="py-24 overflow-hidden">
        <div className="section-container mb-12">
          <ScrollReveal className="text-center">
            <div className="section-label mb-3 justify-center">
              <Star className="w-3.5 h-3.5 fill-current" /> Client Reviews
            </div>
            <h2 className="font-heading text-3xl sm:text-5xl font-bold text-white">
              Loved by <span className="gradient-text">380+ Clients</span>
            </h2>
          </ScrollReveal>
        </div>
        <TestimonialsMarquee />
      </section>

      {/* ── BLOG TEASERS ──────────────────────────────────────────── */}
      <section className="py-24 lg:py-32">
        <div className="section-container">
          <ScrollReveal className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-14">
            <div>
              <div className="section-label mb-3">
                <Sparkles className="w-3.5 h-3.5" /> From the Blog
              </div>
              <h2 className="font-heading text-3xl sm:text-5xl font-bold text-white">
                Insights & <span className="gradient-text">Tutorials</span>
              </h2>
            </div>
            <Link href="/blog" className="btn-outline shrink-0">
              View All Posts <ArrowRight className="w-4 h-4" />
            </Link>
          </ScrollReveal>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {latestPosts.map((post, i) => (
              <ScrollReveal key={post.id} delay={i * 100}>
                <Link href={`/blog/${post.slug}`} className="glass-card-hover group flex flex-col overflow-hidden h-full">
                  <div className="relative h-48 overflow-hidden">
                    <Image
                      src={post.coverImage}
                      alt={post.title}
                      fill
                      className="object-cover transition-transform duration-700 group-hover:scale-105"
                      sizes="(max-width: 768px) 100vw, 33vw"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
                    <div className="absolute top-3 left-3">
                      <span className="badge text-[10px]">{post.category}</span>
                    </div>
                  </div>
                  <div className="p-6 flex flex-col flex-1">
                    <h3 className="font-heading font-bold text-white text-base leading-snug mb-3 group-hover:text-brand-300 transition-colors line-clamp-2">
                      {post.title}
                    </h3>
                    <p className="text-sm text-white/50 leading-relaxed line-clamp-2 flex-1">{post.excerpt}</p>
                    <div className="flex items-center justify-between mt-4 pt-4 border-t border-white/06">
                      <div className="flex items-center gap-2">
                        <Image src={post.author.avatar} alt={post.author.name} width={24} height={24} className="rounded-full object-cover w-6 h-6" />
                        <span className="text-xs text-white/40">{post.author.name}</span>
                      </div>
                      <span className="text-xs text-white/30">{post.readTime} min read</span>
                    </div>
                  </div>
                </Link>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA SECTION ───────────────────────────────────────────── */}
      <section className="py-24 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-brand-950 via-[#0d1b3e] to-brand-950" />
        <div className="absolute inset-0">
          <div className="absolute inset-0 opacity-30" style={{ backgroundImage: 'radial-gradient(circle at 30% 50%, rgba(59,110,247,0.3) 0%, transparent 60%), radial-gradient(circle at 70% 50%, rgba(34,211,238,0.2) 0%, transparent 60%)' }} />
        </div>

        <div className="section-container relative z-10 text-center">
          <ScrollReveal>
            <div className="section-label mb-5 justify-center">
              <Play className="w-3.5 h-3.5 fill-current" /> Ready to Start?
            </div>
            <h2 className="font-heading text-4xl sm:text-6xl font-bold text-white mb-6">
              Let&apos;s Create Something<br />
              <span className="gradient-text">Extraordinary Together</span>
            </h2>
            <p className="text-white/55 text-lg max-w-xl mx-auto mb-10">
              Book a free 30-minute strategy call. We&apos;ll discuss your project, share ideas, and show you exactly how we can elevate your content.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link href="/book" className="btn-primary px-10 py-4 text-base">
                Book a Free Call <ArrowRight className="w-4 h-4" />
              </Link>
              <Link href="/pricing" className="btn-secondary px-10 py-4 text-base">
                View Pricing
              </Link>
            </div>
          </ScrollReveal>
        </div>
      </section>
    </>
  );
}
