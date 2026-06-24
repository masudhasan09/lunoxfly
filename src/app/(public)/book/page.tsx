export const dynamic = 'force-dynamic';
import ScrollReveal from '@/components/atoms/ScrollReveal';
import { Calendar, Clock, Video, CheckCircle2, ArrowRight } from 'lucide-react';
import Link from 'next/link';
import type { Metadata } from 'next';
import { prisma } from '@/lib/prisma';

export const metadata: Metadata = {
  title: 'Book a Call',
  description: 'Schedule a free 30-minute strategy call with the LunoxFly team. Discuss your project and get a custom quote.',
};

const BENEFITS = [
  'Free 30-minute strategy session',
  'No commitment or pressure',
  'Custom project quote',
  'Expert advice on your content',
  'Discuss timeline & budget',
];

async function getCalendarUrl(): Promise<string> {
  try {
    const setting = await prisma.setting.findUnique({ where: { key: 'calendarUrl' } });
    return setting?.value ?? '';
  } catch {
    return '';
  }
}

export default async function BookPage() {
  const calendarUrl = await getCalendarUrl();

  return (
    <>
      {/* Hero */}
      <section className="pt-32 pb-16 hero-bg relative overflow-hidden">
        <div className="mesh-gradient" />
        <div className="section-container relative z-10 text-center">
          <ScrollReveal>
            <div className="section-label mb-4 justify-center">
              <Calendar className="w-3.5 h-3.5" /> Schedule
            </div>
            <h1 className="font-heading text-5xl sm:text-7xl font-bold text-white mb-5">
              Book a <span className="gradient-text">Free Call</span>
            </h1>
            <p className="text-white/55 text-lg max-w-xl mx-auto">
              Pick a time that works for you. We&apos;ll discuss your vision and show you exactly how LunoxFly can elevate your content.
            </p>
          </ScrollReveal>
        </div>
      </section>

      <section className="py-16">
        <div className="section-container grid grid-cols-1 lg:grid-cols-[340px_1fr] gap-10">
          {/* Left panel */}
          <aside className="flex flex-col gap-6">
            <div className="glass-card p-7">
              <div className="w-12 h-12 rounded-xl bg-brand-500/15 border border-brand-500/20 flex items-center justify-center mb-5">
                <Video className="w-5 h-5 text-brand-400" />
              </div>
              <h2 className="font-heading text-xl font-bold text-white mb-2">Strategy Call</h2>
              <p className="text-sm text-white/50 mb-5 leading-relaxed">
                A focused conversation about your project, goals, and how we can best help you achieve cinematic results.
              </p>

              <div className="flex items-center gap-2 text-sm text-white/60 mb-3">
                <Clock className="w-4 h-4 text-brand-400" />
                <span>30 minutes</span>
              </div>
              <div className="flex items-center gap-2 text-sm text-white/60 mb-6">
                <Video className="w-4 h-4 text-brand-400" />
                <span>Google Meet / Zoom</span>
              </div>

              <div className="section-divider mb-5" />
              <p className="text-xs font-semibold text-white/40 uppercase tracking-wider mb-3">What to expect</p>
              <ul className="flex flex-col gap-2.5">
                {BENEFITS.map((b) => (
                  <li key={b} className="flex items-center gap-2 text-sm text-white/65">
                    <CheckCircle2 className="w-3.5 h-3.5 text-brand-400 shrink-0" />
                    {b}
                  </li>
                ))}
              </ul>
            </div>

            {/* Contact fallback */}
            <div className="glass-card p-6">
              <p className="text-sm font-semibold text-white mb-2">Prefer email?</p>
              <p className="text-xs text-white/50 mb-4">Send us your project details and we&apos;ll get back within 24 hours.</p>
              <Link href="/contact" className="btn-secondary w-full justify-center text-sm py-2.5">
                Contact Us <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </aside>

          {/* Google Calendar Embed */}
          <ScrollReveal direction="right">
            <div className="glass-card p-4 lg:p-6 overflow-hidden rounded-2xl">
              <p className="text-xs text-white/40 mb-4 text-center uppercase tracking-widest">Select a date & time below</p>
              {calendarUrl ? (
                <div className="rounded-xl overflow-hidden bg-white">
                  <iframe
                    src={calendarUrl}
                    title="Book a call with LunoxFly"
                    width="100%"
                    height="700"
                    frameBorder="0"
                    style={{ border: 0 }}
                    aria-label="Google Calendar appointment scheduling"
                  />
                </div>
              ) : (
                <div className="rounded-xl bg-white/05 border border-white/08 flex flex-col items-center justify-center gap-3 h-[400px]">
                  <Calendar className="w-10 h-10 text-white/20" />
                  <p className="text-sm text-white/40 text-center max-w-xs">
                    No calendar URL set yet. Add your Google Calendar scheduling link in{' '}
                    <span className="text-brand-400">Admin → Settings → Google Calendar Booking</span>.
                  </p>
                </div>
              )}
            </div>
          </ScrollReveal>
        </div>
      </section>
    </>
  );
}
