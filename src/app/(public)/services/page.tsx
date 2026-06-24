export const dynamic = 'force-dynamic';
import ScrollReveal from '@/components/atoms/ScrollReveal';
import { SERVICES } from '@/lib/data';
import Link from 'next/link';
import { ArrowRight, CheckCircle2, Zap } from 'lucide-react';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Our Services',
  description: 'Professional video editing, color grading, motion graphics, and more. Full-service post-production for brands, creators, and agencies.',
};

const PROCESS_STEPS = [
  { step: '01', title: 'Discovery Call', desc: 'We start with a free consultation to understand your vision, goals, and timeline.' },
  { step: '02', title: 'Brief & Assets', desc: 'You send us your raw footage, brand guidelines, and creative direction.' },
  { step: '03', title: 'First Cut', desc: 'Our editor delivers the first rough cut within the agreed timeline.' },
  { step: '04', title: 'Revisions', desc: 'You provide feedback and we refine until the edit is perfect.' },
  { step: '05', title: 'Final Delivery', desc: 'Receive your final video in all required formats, ready to publish.' },
];

const TOOLS = ['Adobe Premiere Pro', 'DaVinci Resolve', 'After Effects', 'Final Cut Pro', 'Cinema 4D', 'Audition', 'Photoshop', 'Frame.io'];

export default function ServicesPage() {
  return (
    <>
      {/* Hero */}
      <section className="pt-32 pb-20 hero-bg relative overflow-hidden">
        <div className="mesh-gradient" />
        <div className="section-container relative z-10 text-center">
          <ScrollReveal>
            <div className="section-label mb-4 justify-center">
              <Zap className="w-3.5 h-3.5 fill-current" /> Services
            </div>
            <h1 className="font-heading text-5xl sm:text-7xl font-bold text-white mb-5">
              What We <span className="gradient-text">Offer</span>
            </h1>
            <p className="text-white/55 text-lg max-w-2xl mx-auto">
              End-to-end post-production services designed to make your content unforgettable. Every project gets the Hollywood treatment.
            </p>
          </ScrollReveal>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-24">
        <div className="section-container">
          <div className="flex flex-col gap-8">
            {SERVICES.map((service, i) => (
              <ScrollReveal key={service.id} direction={i % 2 === 0 ? 'left' : 'right'}>
                <div className="glass-card-hover p-8 lg:p-10 grid grid-cols-1 lg:grid-cols-5 gap-8 items-center">
                  <div className="lg:col-span-2">
                    <div className="text-6xl mb-5">{service.icon}</div>
                    <h2 className="font-heading text-3xl font-bold text-white mb-3">{service.title}</h2>
                    <p className="text-white/55 leading-relaxed">{service.description}</p>
                  </div>
                  <div className="lg:col-span-2">
                    <p className="text-xs font-semibold text-white/40 uppercase tracking-wider mb-4">What&apos;s Included</p>
                    <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                      {service.features.map((f) => (
                        <li key={f} className="flex items-center gap-2.5 text-sm text-white/65">
                          <CheckCircle2 className="w-4 h-4 text-brand-400 shrink-0" />
                          {f}
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div className="lg:col-span-1 flex flex-col gap-3">
                    <Link href="/pricing" className="btn-primary justify-center text-sm">
                      Get a Quote <ArrowRight className="w-4 h-4" />
                    </Link>
                    <Link href="/book" className="btn-secondary justify-center text-sm">
                      Book a Call
                    </Link>
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Our Process */}
      <section className="py-24 bg-gradient-to-b from-transparent via-brand-500/[0.03] to-transparent">
        <div className="section-container">
          <ScrollReveal className="text-center mb-16">
            <div className="section-label mb-3 justify-center">
              <CheckCircle2 className="w-3.5 h-3.5" /> Our Process
            </div>
            <h2 className="font-heading text-4xl font-bold text-white">
              How It <span className="gradient-text">Works</span>
            </h2>
          </ScrollReveal>

          <div className="relative">
            {/* Connector line */}
            <div className="hidden lg:block absolute top-10 left-[10%] right-[10%] h-px bg-gradient-to-r from-transparent via-brand-500/30 to-transparent" />

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6">
              {PROCESS_STEPS.map((step, i) => (
                <ScrollReveal key={step.step} delay={i * 100}>
                  <div className="glass-card p-6 text-center relative">
                    <div className="w-12 h-12 rounded-xl bg-brand-500/15 border border-brand-500/20 flex items-center justify-center mx-auto mb-4">
                      <span className="text-brand-400 font-heading font-bold text-sm">{step.step}</span>
                    </div>
                    <h3 className="font-heading font-bold text-white mb-2">{step.title}</h3>
                    <p className="text-xs text-white/50 leading-relaxed">{step.desc}</p>
                  </div>
                </ScrollReveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Tools */}
      <section className="py-16">
        <div className="section-container text-center">
          <ScrollReveal>
            <p className="text-xs font-semibold text-white/30 uppercase tracking-widest mb-8">Tools We Master</p>
            <div className="flex flex-wrap justify-center gap-3">
              {TOOLS.map((tool) => (
                <span key={tool} className="glass-card px-5 py-2.5 text-sm font-medium text-white/60 hover:text-white transition-colors">{tool}</span>
              ))}
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20">
        <div className="section-container text-center">
          <ScrollReveal>
            <div className="glass-card max-w-3xl mx-auto p-12 relative overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-br from-brand-500/10 to-cyan-500/5" />
              <div className="relative z-10">
                <h2 className="font-heading text-4xl font-bold text-white mb-4">Ready to Elevate Your Content?</h2>
                <p className="text-white/50 mb-8">Book a free strategy call and let&apos;s discuss your next project.</p>
                <Link href="/book" className="btn-primary px-10 py-4">
                  Book a Free Call <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>
    </>
  );
}
