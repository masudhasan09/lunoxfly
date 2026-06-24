export const dynamic = 'force-dynamic';
import ScrollReveal from '@/components/atoms/ScrollReveal';
import { BLOG_POSTS } from '@/lib/data';
import Link from 'next/link';
import Image from 'next/image';
import { formatDate } from '@/lib/utils';
import { BookOpen, Search, Clock, ArrowRight } from 'lucide-react';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Blog',
  description: 'Video editing tutorials, industry insights, business tips, and behind-the-scenes from the LunoxFly team.',
};

const CATEGORIES = ['All', 'Tutorial', 'Guide', 'Business', 'Strategy'];

export default function BlogPage() {
  const featured = BLOG_POSTS[0];
  const rest = BLOG_POSTS.slice(1);

  return (
    <>
      {/* Hero */}
      <section className="pt-32 pb-20 hero-bg relative overflow-hidden">
        <div className="mesh-gradient" />
        <div className="section-container relative z-10 text-center">
          <ScrollReveal>
            <div className="section-label mb-4 justify-center">
              <BookOpen className="w-3.5 h-3.5" /> Blog
            </div>
            <h1 className="font-heading text-5xl sm:text-7xl font-bold text-white mb-5">
              Insights & <span className="gradient-text">Tutorials</span>
            </h1>
            <p className="text-white/55 text-lg max-w-xl mx-auto">
              Pro tips, tutorials, and industry news from our video editing team. Updated weekly.
            </p>
          </ScrollReveal>
        </div>
      </section>

      <section className="py-16">
        <div className="section-container">
          {/* Search + Filter */}
          <ScrollReveal className="flex flex-col sm:flex-row gap-4 mb-12">
            <div className="relative flex-1 max-w-md">
              <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-white/30" />
              <input type="search" placeholder="Search posts..." className="form-input pl-10 h-11 w-full text-sm" />
            </div>
            <div className="flex items-center gap-2 flex-wrap">
              {CATEGORIES.map((cat) => (
                <button key={cat} className="filter-btn text-xs">{cat}</button>
              ))}
            </div>
          </ScrollReveal>

          {/* Featured Post */}
          <ScrollReveal className="mb-12">
            <Link href={`/blog/${featured.slug}`} className="glass-card-hover group grid grid-cols-1 lg:grid-cols-2 overflow-hidden rounded-2xl">
              <div className="relative h-64 lg:h-auto overflow-hidden">
                <Image
                  src={featured.coverImage}
                  alt={featured.title}
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  priority
                />
              </div>
              <div className="p-8 lg:p-10 flex flex-col justify-center">
                <div className="flex items-center gap-2 mb-4">
                  <span className="badge">{featured.category}</span>
                  <span className="badge-accent text-xs">Featured</span>
                </div>
                <h2 className="font-heading text-2xl lg:text-3xl font-bold text-white mb-4 leading-snug group-hover:text-brand-300 transition-colors">
                  {featured.title}
                </h2>
                <p className="text-white/55 leading-relaxed mb-6 line-clamp-3">{featured.excerpt}</p>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <Image src={featured.author.avatar} alt={featured.author.name} width={36} height={36} className="rounded-full object-cover w-9 h-9" />
                    <div>
                      <p className="text-sm font-medium text-white">{featured.author.name}</p>
                      <p className="text-xs text-white/40">{formatDate(featured.publishedAt)}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-1.5 text-xs text-white/40">
                    <Clock className="w-3.5 h-3.5" /> {featured.readTime} min read
                  </div>
                </div>
              </div>
            </Link>
          </ScrollReveal>

          {/* Post Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {rest.map((post, i) => (
              <ScrollReveal key={post.id} delay={i * 80}>
                <Link href={`/blog/${post.slug}`} className="glass-card-hover group flex flex-col overflow-hidden h-full rounded-2xl">
                  <div className="relative h-48 overflow-hidden">
                    <Image
                      src={post.coverImage}
                      alt={post.title}
                      fill
                      className="object-cover transition-transform duration-700 group-hover:scale-105"
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    />
                    <div className="absolute top-3 left-3">
                      <span className="badge text-[10px]">{post.category}</span>
                    </div>
                  </div>
                  <div className="p-6 flex flex-col flex-1">
                    <div className="flex gap-2 flex-wrap mb-3">
                      {post.tags.slice(0, 2).map((tag) => (
                        <span key={tag} className="tag">{tag}</span>
                      ))}
                    </div>
                    <h3 className="font-heading font-bold text-white leading-snug mb-3 group-hover:text-brand-300 transition-colors line-clamp-2 flex-1">
                      {post.title}
                    </h3>
                    <p className="text-sm text-white/50 line-clamp-2 mb-4">{post.excerpt}</p>
                    <div className="flex items-center justify-between mt-auto pt-4 border-t border-white/06">
                      <div className="flex items-center gap-2">
                        <Image src={post.author.avatar} alt={post.author.name} width={24} height={24} className="rounded-full w-6 h-6 object-cover" />
                        <span className="text-xs text-white/40">{post.author.name}</span>
                      </div>
                      <span className="text-xs text-white/30">{post.readTime} min</span>
                    </div>
                  </div>
                </Link>
              </ScrollReveal>
            ))}
          </div>

          {/* Load more */}
          <ScrollReveal className="text-center mt-12">
            <button className="btn-secondary px-8 py-3">
              Load More Posts <ArrowRight className="w-4 h-4" />
            </button>
          </ScrollReveal>
        </div>
      </section>
    </>
  );
}
