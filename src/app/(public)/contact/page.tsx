'use client';

import ScrollReveal from '@/components/atoms/ScrollReveal';
import { Mail, MapPin, Clock, Send, MessageSquare, Loader2 } from 'lucide-react';
import { useState, useEffect } from 'react';
import toast from 'react-hot-toast';

export default function ContactPage() {
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' });
  const [loading, setLoading] = useState(false);
  const [officeHours, setOfficeHours] = useState('Mon – Fri, 9am – 6pm EST');
  const [contactEmail, setContactEmail] = useState('hello@lunoxflystudio.com');

  // Load office hours + email from settings
  useEffect(() => {
    fetch('/api/settings')
      .then((r) => r.json())
      .then((data: Record<string, string>) => {
        if (data.officeHours) setOfficeHours(data.officeHours);
        if (data.email) setContactEmail(data.email);
      })
      .catch(() => {});
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });
      if (!res.ok) throw new Error();
      toast.success("Message sent! We'll reply within 24 hours.");
      setForm({ name: '', email: '', subject: '', message: '' });
    } catch {
      toast.error('Failed to send message. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <section className="pt-32 pb-20 hero-bg relative overflow-hidden">
        <div className="mesh-gradient" />
        <div className="section-container relative z-10 text-center">
          <ScrollReveal>
            <div className="section-label mb-4 justify-center">
              <MessageSquare className="w-3.5 h-3.5" /> Contact
            </div>
            <h1 className="font-heading text-5xl sm:text-7xl font-bold text-white mb-5">
              Get in <span className="gradient-text">Touch</span>
            </h1>
            <p className="text-white/55 text-lg max-w-xl mx-auto">
              Have a project in mind? We&apos;d love to hear from you. Send a message and we&apos;ll respond within 24 hours.
            </p>
          </ScrollReveal>
        </div>
      </section>

      <section className="py-16">
        <div className="section-container grid grid-cols-1 lg:grid-cols-[360px_1fr] gap-10">
          {/* Info */}
          <aside className="flex flex-col gap-5">
            {[
              { icon: Mail, title: 'Email Us', value: contactEmail, sub: 'We reply within 24 hours' },
              { icon: Clock, title: 'Office Hours', value: officeHours, sub: 'Available for calls during these hours' },
              { icon: MapPin, title: 'Location', value: 'Remote-first Studio', sub: 'Serving clients worldwide' },
            ].map(({ icon: Icon, title, value, sub }) => (
              <div key={title} className="glass-card p-6 flex gap-4 items-start">
                <div className="w-10 h-10 rounded-xl bg-brand-500/15 border border-brand-500/20 flex items-center justify-center shrink-0">
                  <Icon className="w-4 h-4 text-brand-400" />
                </div>
                <div>
                  <p className="text-xs text-white/40 mb-0.5">{title}</p>
                  <p className="text-sm font-semibold text-white">{value}</p>
                  <p className="text-xs text-white/40 mt-0.5">{sub}</p>
                </div>
              </div>
            ))}

          </aside>

          {/* Form */}
          <ScrollReveal direction="right">
            <div className="glass-card p-8">
              <h2 className="font-heading text-2xl font-bold text-white mb-6">Send a Message</h2>
              <form onSubmit={handleSubmit} className="flex flex-col gap-5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label className="text-xs text-white/50 mb-1.5 block" htmlFor="contact-name">Your Name *</label>
                    <input id="contact-name" type="text" placeholder="Alex Rivera" className="form-input h-11 text-sm" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} required />
                  </div>
                  <div>
                    <label className="text-xs text-white/50 mb-1.5 block" htmlFor="contact-email">Email Address *</label>
                    <input id="contact-email" type="email" placeholder="you@example.com" className="form-input h-11 text-sm" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} required />
                  </div>
                </div>
                <div>
                  <label className="text-xs text-white/50 mb-1.5 block" htmlFor="contact-subject">Subject *</label>
                  <input id="contact-subject" type="text" placeholder="e.g. Brand video project inquiry" className="form-input h-11 text-sm" value={form.subject} onChange={(e) => setForm({ ...form, subject: e.target.value })} required />
                </div>
                <div>
                  <label className="text-xs text-white/50 mb-1.5 block" htmlFor="contact-message">Message *</label>
                  <textarea id="contact-message" rows={6} placeholder="Tell us about your project, timeline, and budget..." className="form-input resize-none text-sm" value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} required />
                </div>
                <button type="submit" disabled={loading} className="btn-primary py-3.5 justify-center disabled:opacity-60">
                  {loading
                    ? <span className="flex items-center gap-2"><Loader2 className="w-4 h-4 animate-spin" /> Sending…</span>
                    : <span className="flex items-center gap-2"><Send className="w-4 h-4" /> Send Message</span>}
                </button>
              </form>
            </div>
          </ScrollReveal>
        </div>
      </section>
    </>
  );
}
