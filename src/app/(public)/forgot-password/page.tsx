'use client';

import Link from 'next/link';
import { Play, ArrowRight, ArrowLeft, Mail, CheckCircle, Copy, ExternalLink } from 'lucide-react';
import { useState } from 'react';
import toast from 'react-hot-toast';

export default function ForgotPasswordPage() {
  const [email, setEmail] = useState('');
  const [loading, setLoading] = useState(false);
  const [sent, setSent] = useState(false);
  const [devResetUrl, setDevResetUrl] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      const res = await fetch('/api/auth/forgot-password', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email }),
      });

      const data = await res.json();

      if (!res.ok) {
        toast.error(data.error ?? 'Something went wrong.');
        return;
      }

      setSent(true);
      // In dev mode, show the reset URL directly (no email server)
      if (data.resetUrl) {
        setDevResetUrl(data.resetUrl);
      }
    } catch {
      toast.error('Network error. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const copyLink = () => {
    if (devResetUrl) {
      navigator.clipboard.writeText(devResetUrl);
      toast.success('Reset link copied!');
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center relative overflow-hidden hero-bg p-4">
      <div className="mesh-gradient" />
      <div className="absolute top-1/4 left-1/4 w-80 h-80 bg-brand-500/10 rounded-full blur-3xl animate-float" />
      <div className="absolute bottom-1/4 right-1/4 w-60 h-60 bg-cyan-500/08 rounded-full blur-3xl animate-float" style={{ animationDelay: '3s' }} />

      <div className="relative z-10 w-full max-w-md">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2.5 justify-center mb-10 group">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-brand-500 to-brand-700 flex items-center justify-center shadow-glow group-hover:shadow-glow-lg transition-all">
            <Play className="w-4 h-4 text-white fill-white" />
          </div>
          <span className="font-heading font-bold text-white text-xl">LunoxFly</span>
        </Link>

        <div className="glass-card p-8">
          {!sent ? (
            <>
              <div className="w-12 h-12 rounded-2xl bg-brand-500/15 border border-brand-500/25 flex items-center justify-center mb-6">
                <Mail className="w-6 h-6 text-brand-400" />
              </div>

              <h1 className="font-heading text-2xl font-bold text-white mb-2">Forgot your password?</h1>
              <p className="text-sm text-white/45 mb-7">
                Enter your email address and we&apos;ll generate a reset link for you.
              </p>

              <form onSubmit={handleSubmit} className="flex flex-col gap-4">
                <div>
                  <label className="text-xs text-white/50 mb-1.5 block" htmlFor="email">
                    Email Address
                  </label>
                  <input
                    id="email"
                    type="email"
                    placeholder="you@example.com"
                    className="form-input h-11 text-sm"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                    autoComplete="email"
                  />
                </div>

                <button
                  type="submit"
                  disabled={loading}
                  className="btn-primary justify-center py-3 mt-1 disabled:opacity-60 disabled:cursor-not-allowed"
                >
                  {loading ? (
                    <span className="flex items-center gap-2">
                      <span className="spinner" /> Sending…
                    </span>
                  ) : (
                    <span className="flex items-center gap-2">
                      Send Reset Link <ArrowRight className="w-4 h-4" />
                    </span>
                  )}
                </button>
              </form>
            </>
          ) : (
            <>
              <div className="w-12 h-12 rounded-2xl bg-green-500/15 border border-green-500/25 flex items-center justify-center mb-6">
                <CheckCircle className="w-6 h-6 text-green-400" />
              </div>

              <h1 className="font-heading text-2xl font-bold text-white mb-2">Reset link generated</h1>
              <p className="text-sm text-white/45 mb-6">
                If <span className="text-white/70">{email}</span> exists in our system, a reset link has been created.
              </p>

              {devResetUrl && (
                <div className="rounded-xl border border-amber-500/25 bg-amber-500/08 p-4 mb-6">
                  <p className="text-xs text-amber-400 font-semibold mb-2 flex items-center gap-1.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-amber-400 inline-block" />
                    Dev Mode — Reset Link (no email server)
                  </p>
                  <p className="text-xs text-white/50 break-all font-mono mb-3">{devResetUrl}</p>
                  <div className="flex gap-2">
                    <button
                      onClick={copyLink}
                      className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium text-white/80 bg-white/[0.06] hover:bg-white/[0.1] border border-white/10 transition-all"
                    >
                      <Copy className="w-3 h-3" /> Copy
                    </button>
                    <a
                      href={devResetUrl}
                      className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium text-brand-400 bg-brand-500/10 hover:bg-brand-500/20 border border-brand-500/20 transition-all"
                    >
                      <ExternalLink className="w-3 h-3" /> Open link
                    </a>
                  </div>
                </div>
              )}

              <button
                onClick={() => { setSent(false); setEmail(''); setDevResetUrl(null); }}
                className="btn-secondary w-full justify-center py-3 text-sm"
              >
                Try another email
              </button>
            </>
          )}

          <div className="mt-6 pt-6 border-t border-white/[0.06]">
            <Link
              href="/login"
              className="flex items-center gap-2 text-sm text-white/40 hover:text-white/70 transition-colors justify-center"
            >
              <ArrowLeft className="w-4 h-4" /> Back to Sign In
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
