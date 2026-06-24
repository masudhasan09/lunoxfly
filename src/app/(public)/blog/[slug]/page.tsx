export const dynamic = 'force-dynamic';
import Image from 'next/image';
import Link from 'next/link';
import { BLOG_POSTS } from '@/lib/data';
import { formatDate } from '@/lib/utils';
import { notFound } from 'next/navigation';
import { ArrowLeft, Clock, Share2, Twitter, Linkedin, Link2, MessageSquare } from 'lucide-react';
import type { Metadata } from 'next';

export async function generateStaticParams() {
  return BLOG_POSTS.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: { slug: string } }): Promise<Metadata> {
  const post = BLOG_POSTS.find((p) => p.slug === params.slug);
  if (!post) return {};
  return {
    title: post.title,
    description: post.excerpt,
    openGraph: {
      title: post.title,
      description: post.excerpt,
      images: [{ url: post.coverImage }],
      type: 'article',
      publishedTime: post.publishedAt,
      authors: [post.author.name],
    },
  };
}

const FULL_CONTENT = `
<p>This is a comprehensive guide covering everything you need to know about the topic. Our team of professional video editors has compiled years of expertise into this actionable resource.</p>
<h2>Getting Started</h2>
<p>Before diving into the advanced techniques, let's make sure we have a solid foundation. Understanding the basics is crucial for mastering any skill, and video editing is no exception.</p>
<p>The first thing you'll want to do is set up your workspace properly. A well-organized project structure will save you hours of frustration down the line. Create folders for your raw footage, audio, graphics, and exports.</p>
<h2>Core Techniques</h2>
<p>Once your project is set up, we can start exploring the core techniques that separate amateur edits from professional ones. These include:</p>
<ul>
  <li>Proper pacing and rhythm that keeps viewers engaged</li>
  <li>Color science and grading for consistent, cinematic looks</li>
  <li>Audio design and mixing for emotional impact</li>
  <li>Transition design that serves the story, not just looks cool</li>
</ul>
<h2>Advanced Workflow</h2>
<p>Professional editors have refined workflows that allow them to work faster and more consistently. Here's how to implement a studio-grade workflow on your own projects.</p>
<p>Start by creating project templates so you never have to set up from scratch. Then build a library of your own presets, LUTs, and custom effects that you can reuse across projects.</p>
<h2>Final Thoughts</h2>
<p>Mastering video editing takes time, patience, and deliberate practice. Focus on one technique at a time, build your skills systematically, and don't be afraid to experiment. The best editors are constantly learning and evolving.</p>
<p>If you have any questions or want to discuss your specific project, feel free to <a href="/contact">contact us</a> or <a href="/book">book a free call</a>.</p>
`;

const MOCK_COMMENTS = [
  { id: 1, name: 'Jordan M.', avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=60&q=80', content: 'This is exactly the guide I needed. Clear, actionable, and beautifully written. Thank you!', date: '2026-05-12' },
  { id: 2, name: 'Priya S.', avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=60&q=80', content: "Incredible depth here. I've been struggling with color consistency for months and this finally clicked for me.", date: '2026-05-11' },
];

export default function BlogPostPage({ params }: { params: { slug: string } }) {
  const post = BLOG_POSTS.find((p) => p.slug === params.slug);
  if (!post) notFound();

  const related = BLOG_POSTS.filter((p) => p.id !== post.id && p.category === post.category).slice(0, 2);

  return (
    <article className="pt-28 pb-24">
      {/* Back */}
      <div className="section-container mb-8">
        <Link href="/blog" className="inline-flex items-center gap-2 text-sm text-white/40 hover:text-white transition-colors">
          <ArrowLeft className="w-4 h-4" /> Back to Blog
        </Link>
      </div>

      {/* Hero image */}
      <div className="section-container mb-10">
        <div className="relative h-64 sm:h-96 rounded-2xl overflow-hidden">
          <Image src={post.coverImage} alt={post.title} fill className="object-cover" priority />
          <div className="absolute inset-0 bg-gradient-to-t from-[#070711]/80 to-transparent" />
        </div>
      </div>

      <div className="section-container grid grid-cols-1 lg:grid-cols-[1fr_320px] gap-10">
        {/* Main */}
        <div>
          {/* Meta */}
          <div className="flex flex-wrap items-center gap-3 mb-6">
            <span className="badge">{post.category}</span>
            {post.tags.map((tag) => <span key={tag} className="tag">{tag}</span>)}
          </div>

          <h1 className="font-heading text-3xl sm:text-5xl font-bold text-white leading-tight mb-6">{post.title}</h1>

          <div className="flex items-center justify-between flex-wrap gap-4 mb-10 pb-8 border-b border-white/06">
            <div className="flex items-center gap-3">
              <Image src={post.author.avatar} alt={post.author.name} width={44} height={44} className="rounded-full object-cover w-11 h-11" />
              <div>
                <p className="font-medium text-white">{post.author.name}</p>
                <p className="text-xs text-white/40">{formatDate(post.publishedAt)}</p>
              </div>
            </div>
            <div className="flex items-center gap-1.5 text-sm text-white/40">
              <Clock className="w-4 h-4" /> {post.readTime} min read
            </div>
          </div>

          {/* Content */}
          <div
            className="prose-dark prose max-w-none text-sm sm:text-base leading-relaxed [&>h2]:font-heading [&>h2]:text-2xl [&>h2]:font-bold [&>h2]:text-white [&>h2]:mt-10 [&>h2]:mb-4 [&>p]:mb-4 [&>p]:text-white/65 [&>ul]:mb-4 [&>ul]:pl-4 [&>ul>li]:mb-2 [&>ul>li]:text-white/65 [&>a]:text-brand-400 [&>a:hover]:text-brand-300"
            dangerouslySetInnerHTML={{ __html: FULL_CONTENT }}
          />

          {/* Share */}
          <div className="mt-12 pt-8 border-t border-white/06">
            <p className="text-sm font-semibold text-white/60 mb-4 flex items-center gap-2">
              <Share2 className="w-4 h-4" /> Share this post
            </p>
            <div className="flex items-center gap-3">
              {[
                { icon: Twitter, label: 'Twitter', color: 'hover:bg-sky-500/20 hover:border-sky-500/30 hover:text-sky-400' },
                { icon: Linkedin, label: 'LinkedIn', color: 'hover:bg-blue-600/20 hover:border-blue-600/30 hover:text-blue-400' },
                { icon: Link2, label: 'Copy Link', color: 'hover:bg-white/10 hover:border-white/20' },
              ].map(({ icon: Icon, label, color }) => (
                <button key={label} className={`flex items-center gap-2 px-4 py-2 rounded-xl text-sm text-white/50 border border-white/08 transition-all ${color}`}>
                  <Icon className="w-4 h-4" /> {label}
                </button>
              ))}
            </div>
          </div>

          {/* Comments */}
          <div className="mt-12">
            <h2 className="font-heading text-2xl font-bold text-white mb-8 flex items-center gap-2">
              <MessageSquare className="w-5 h-5 text-brand-400" /> Comments ({MOCK_COMMENTS.length})
            </h2>

            <div className="flex flex-col gap-5 mb-8">
              {MOCK_COMMENTS.map((c) => (
                <div key={c.id} className="glass-card p-5 flex gap-4">
                  <Image src={c.avatar} alt={c.name} width={40} height={40} className="rounded-full w-10 h-10 object-cover shrink-0 mt-0.5" />
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-2">
                      <span className="font-semibold text-white text-sm">{c.name}</span>
                      <span className="text-xs text-white/30">{formatDate(c.date)}</span>
                    </div>
                    <p className="text-sm text-white/60 leading-relaxed">{c.content}</p>
                  </div>
                </div>
              ))}
            </div>

            {/* Comment form */}
            <div className="glass-card p-6">
              <h3 className="font-heading font-bold text-white mb-5">Leave a Comment</h3>
              <form className="flex flex-col gap-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="text-xs text-white/50 mb-1.5 block" htmlFor="comment-name">Name</label>
                    <input id="comment-name" type="text" placeholder="Your name" className="form-input h-11 text-sm" />
                  </div>
                  <div>
                    <label className="text-xs text-white/50 mb-1.5 block" htmlFor="comment-email">Email</label>
                    <input id="comment-email" type="email" placeholder="your@email.com" className="form-input h-11 text-sm" />
                  </div>
                </div>
                <div>
                  <label className="text-xs text-white/50 mb-1.5 block" htmlFor="comment-text">Comment</label>
                  <textarea id="comment-text" rows={4} placeholder="Share your thoughts..." className="form-input resize-none text-sm" />
                </div>
                <button type="submit" className="btn-primary w-fit px-7 py-3 text-sm">Post Comment</button>
              </form>
            </div>
          </div>
        </div>

        {/* Sidebar */}
        <aside className="flex flex-col gap-6">
          {/* Author card */}
          <div className="glass-card p-6 text-center">
            <Image src={post.author.avatar} alt={post.author.name} width={72} height={72} className="rounded-full object-cover w-18 h-18 mx-auto mb-3" />
            <p className="font-heading font-bold text-white mb-1">{post.author.name}</p>
            <p className="text-xs text-white/40 mb-4">Senior Video Editor at LunoxFly</p>
            <Link href="/book" className="btn-primary w-full justify-center text-sm py-2.5">Book a Call</Link>
          </div>

          {/* Related */}
          {related.length > 0 && (
            <div>
              <p className="text-xs font-semibold text-white/40 uppercase tracking-wider mb-4">Related Posts</p>
              <div className="flex flex-col gap-4">
                {related.map((p) => (
                  <Link key={p.id} href={`/blog/${p.slug}`} className="glass-card-hover flex gap-3 p-4">
                    <div className="relative w-16 h-16 rounded-lg overflow-hidden shrink-0">
                      <Image src={p.coverImage} alt={p.title} fill className="object-cover" />
                    </div>
                    <div>
                      <p className="text-sm font-medium text-white leading-snug line-clamp-2">{p.title}</p>
                      <p className="text-xs text-white/40 mt-1">{p.readTime} min read</p>
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          )}

          {/* Newsletter CTA */}
          <div className="glass-card p-6">
            <h3 className="font-heading font-bold text-white mb-2">Get Weekly Tips</h3>
            <p className="text-xs text-white/50 mb-4">Join 2,000+ video professionals getting our best tutorials every Thursday.</p>
            <input type="email" placeholder="your@email.com" className="form-input h-10 text-sm mb-3 w-full" />
            <button className="btn-primary w-full justify-center text-sm py-2.5">Subscribe Free</button>
          </div>
        </aside>
      </div>
    </article>
  );
}
