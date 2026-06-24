'use client';

import Link from 'next/link';
import { Play, Twitter, Instagram, Youtube, Linkedin, ArrowUpRight, Mail } from 'lucide-react';
import { NAV_LINKS } from '@/lib/data';
import { useState, useEffect } from 'react';

const SOCIAL_ICONS = [
  { icon: Youtube, key: 'youtube', label: 'YouTube' },
  { icon: Instagram, key: 'instagram', label: 'Instagram' },
  { icon: Twitter, key: 'twitter', label: 'Twitter / X' },
  { icon: Linkedin, key: 'linkedin', label: 'LinkedIn' },
];

const QUICK_LINKS = [
  { href: '/work', label: 'Portfolio' },
  { href: '/services', label: 'Services' },
  { href: '/pricing', label: 'Pricing' },
  { href: '/blog', label: 'Blog' },
  { href: '/book', label: 'Book a Call' },
  { href: '/contact', label: 'Contact' },
];

const LEGAL_LINKS = [
  { href: '/privacy', label: 'Privacy Policy' },
  { href: '/terms', label: 'Terms of Service' },
];

export default function Footer() {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);
  const [socialLinks, setSocialLinks] = useState<Record<string, string>>({});
  const [contactEmail, setContactEmail] = useState('hello@lunoxflystudio.com');

  // Load social links + contact email from settings
  useEffect(() => {
    fetch('/api/settings')
      .then((r) => r.json())
      .then((data: Record<string, string>) => {
        setSocialLinks({
          youtube: data.youtube || '',
          instagram: data.instagram || '',
          twitter: data.twitter || '',
          linkedin: data.linkedin || '',
        });
        if (data.email) setContactEmail(data.email);
      })
      .catch(() => {});
  }, []);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) { setSubscribed(true); setEmail(''); }
  };

  return (
    <footer className="relative mt-32 border-t border-white/[0.06]">
      {/* Gradient top edge */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-brand-500/40 to-transparent" />

      {/* Mesh background */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute bottom-0 left-1/4 w-96 h-96 bg-brand-500/5 rounded-full blur-3xl" />
        <div className="absolute bottom-0 right-1/4 w-64 h-64 bg-cyan-500/5 rounded-full blur-3xl" />
      </div>

      <div className="section-container relative z-10 py-16 lg:py-24">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8">
          {/* Brand */}
          <div className="lg:col-span-2 flex flex-col gap-6 max-w-sm">
            <Link href="/" className="flex items-center gap-2.5 w-fit group">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-brand-500 to-brand-700 flex items-center justify-center shadow-glow-sm group-hover:shadow-glow transition-all">
                <Play className="w-4 h-4 text-white fill-white" />
              </div>
              <div className="flex flex-col leading-tight">
                <span className="font-heading font-bold text-white text-lg">LunoxFly</span>
                <span className="text-[10px] text-white/40 tracking-widest uppercase">Studio</span>
              </div>
            </Link>
            <p className="text-sm text-white/50 leading-relaxed">
              We craft cinematic video experiences that transform brands, captivate audiences, and drive real results. Premium editing for visionaries.
            </p>
            {/* Newsletter */}
            <div>
              <p className="text-xs font-semibold text-white/60 uppercase tracking-wider mb-3">Newsletter</p>
              {subscribed ? (
                <p className="text-sm text-brand-400 font-medium">🎉 You&apos;re subscribed!</p>
              ) : (
                <form onSubmit={handleSubscribe} className="flex gap-2">
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="your@email.com"
                    className="form-input flex-1 h-10 text-xs"
                    required
                  />
                  <button type="submit" className="btn-primary px-4 py-0 h-10 text-xs whitespace-nowrap">
                    Subscribe
                  </button>
                </form>
              )}
            </div>
            {/* Socials — loaded from settings */}
            <div className="flex items-center gap-3">
              {SOCIAL_ICONS.map(({ icon: Icon, key, label }) => {
                const href = socialLinks[key];
                if (!href) return null;
                return (
                  <a
                    key={label}
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={label}
                    className="w-9 h-9 rounded-lg flex items-center justify-center text-white/40 hover:text-white hover:bg-white/08 border border-white/06 hover:border-white/15 transition-all duration-200"
                  >
                    <Icon className="w-4 h-4" />
                  </a>
                );
              })}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <p className="text-xs font-semibold text-white/60 uppercase tracking-wider mb-5">Navigation</p>
            <ul className="flex flex-col gap-3">
              {QUICK_LINKS.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-white/50 hover:text-white transition-colors flex items-center gap-1 group w-fit"
                  >
                    {link.label}
                    <ArrowUpRight className="w-3 h-3 opacity-0 group-hover:opacity-100 transition-opacity" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <p className="text-xs font-semibold text-white/60 uppercase tracking-wider mb-5">Get in Touch</p>
            <div className="flex flex-col gap-4">
              <a href={`mailto:${contactEmail}`} className="flex items-start gap-3 group">
                <div className="w-8 h-8 rounded-lg bg-brand-500/10 border border-brand-500/20 flex items-center justify-center shrink-0 mt-0.5 group-hover:bg-brand-500/20 transition-all">
                  <Mail className="w-3.5 h-3.5 text-brand-400" />
                </div>
                <div>
                  <p className="text-xs text-white/40 mb-0.5">Email Us</p>
                  <p className="text-sm text-white/70 group-hover:text-white transition-colors">{contactEmail}</p>
                </div>
              </a>
              <div className="glass-card p-4 mt-2">
                <p className="text-xs text-white/40 mb-1">Response Time</p>
                <p className="text-sm font-semibold text-white">Within 24 hours</p>
                <div className="flex items-center gap-1.5 mt-2">
                  <div className="w-1.5 h-1.5 rounded-full bg-green-400 animate-pulse" />
                  <span className="text-xs text-green-400">Currently accepting projects</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="section-divider mt-12 mb-6" />
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-white/30">
            © {new Date().getFullYear()} LunoxFly. All rights reserved.
          </p>
          <div className="flex items-center gap-6">
            {LEGAL_LINKS.map((link) => (
              <Link key={link.href} href={link.href} className="text-xs text-white/30 hover:text-white/60 transition-colors">
                {link.label}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
