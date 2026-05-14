'use client';

import Link from 'next/link';
import { Play, Eye, EyeOff, ArrowRight, Chrome } from 'lucide-react';
import { useState } from 'react';
import { signIn } from 'next-auth/react';
import { useRouter } from 'next/navigation';
import toast from 'react-hot-toast';

export default function LoginPage() {
  const router = useRouter();
  const [mode, setMode] = useState<'login' | 'signup'>('login');
  const [showPass, setShowPass] = useState(false);
  const [loading, setLoading] = useState(false);
  const [form, setForm] = useState({ name: '', email: '', password: '' });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    if (mode === 'login') {
      const result = await signIn('credentials', {
        email: form.email,
        password: form.password,
        redirect: false,
      });

      setLoading(false);

      if (result?.error) {
        toast.error('Invalid email or password.');
        return;
      }

      // Fetch session to get the role and redirect accordingly
      const sessionRes = await fetch('/api/auth/session');
      const session = await sessionRes.json();
      const role = session?.user?.role;

      toast.success(`Welcome back, ${session?.user?.name?.split(' ')[0] ?? 'User'}!`);

      if (role === 'ADMIN') {
        router.push('/admin');
      } else if (role === 'EDITOR') {
        router.push('/admin');
      } else if (role === 'PRICING_MGR') {
        router.push('/dashboard');
      } else {
        router.push('/dashboard');
      }
    } else {
      // Signup: create account via API route
      const res = await fetch('/api/auth/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name: form.name, email: form.email, password: form.password }),
      });
      setLoading(false);
      if (res.ok) {
        toast.success('Account created! Awaiting admin approval.');
        setMode('login');
      } else {
        const data = await res.json();
        toast.error(data.error ?? 'Could not create account.');
      }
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
          <span className="font-heading font-bold text-white text-xl">FrameCraft Studio</span>
        </Link>

        <div className="glass-card p-8">
          {/* Tab toggle */}
          <div className="flex gap-1 p-1 rounded-xl bg-white/[0.04] border border-white/[0.06] mb-8">
            {(['login', 'signup'] as const).map((m) => (
              <button
                key={m}
                onClick={() => setMode(m)}
                className={`flex-1 py-2.5 rounded-lg text-sm font-medium transition-all capitalize ${
                  mode === m ? 'bg-brand-500 text-white shadow-glow-sm' : 'text-white/50 hover:text-white'
                }`}
              >
                {m === 'login' ? 'Sign In' : 'Create Account'}
              </button>
            ))}
          </div>

          <h1 className="font-heading text-2xl font-bold text-white mb-1">
            {mode === 'login' ? 'Welcome back' : 'Join FrameCraft'}
          </h1>
          <p className="text-sm text-white/45 mb-7">
            {mode === 'login'
              ? 'Sign in to access your dashboard.'
              : 'Create an account — admin approval required for contributor access.'}
          </p>

          <form onSubmit={handleSubmit} className="flex flex-col gap-4">
            {mode === 'signup' && (
              <div>
                <label className="text-xs text-white/50 mb-1.5 block" htmlFor="name">Full Name</label>
                <input
                  id="name" type="text" placeholder="Alex Rivera"
                  className="form-input h-11 text-sm" value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })} required
                />
              </div>
            )}

            <div>
              <label className="text-xs text-white/50 mb-1.5 block" htmlFor="email">Email Address</label>
              <input
                id="email" type="email" placeholder="you@example.com"
                className="form-input h-11 text-sm" value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                required autoComplete="email"
              />
            </div>

            <div>
              <div className="flex items-center justify-between mb-1.5">
                <label className="text-xs text-white/50" htmlFor="password">Password</label>
                {mode === 'login' && (
                  <Link href="/forgot-password" className="text-xs text-brand-400 hover:text-brand-300 transition-colors">
                    Forgot password?
                  </Link>
                )}
              </div>
              <div className="relative">
                <input
                  id="password" type={showPass ? 'text' : 'password'}
                  placeholder="••••••••" className="form-input h-11 text-sm pr-10"
                  value={form.password}
                  onChange={(e) => setForm({ ...form, password: e.target.value })}
                  required minLength={8}
                  autoComplete={mode === 'login' ? 'current-password' : 'new-password'}
                />
                <button
                  type="button" onClick={() => setShowPass(!showPass)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-white/30 hover:text-white/60 transition-colors"
                  aria-label={showPass ? 'Hide password' : 'Show password'}
                >
                  {showPass ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>

            {mode === 'signup' && (
              <label className="flex items-start gap-3 cursor-pointer">
                <input type="checkbox" required className="mt-0.5 accent-brand-500 w-4 h-4 shrink-0" />
                <span className="text-xs text-white/50 leading-relaxed">
                  I agree to the{' '}
                  <Link href="/terms" className="text-brand-400 hover:underline">Terms of Service</Link>
                  {' '}and{' '}
                  <Link href="/privacy" className="text-brand-400 hover:underline">Privacy Policy</Link>
                </span>
              </label>
            )}

            <button
              type="submit" disabled={loading}
              className="btn-primary justify-center py-3 mt-1 disabled:opacity-60 disabled:cursor-not-allowed"
            >
              {loading ? (
                <span className="flex items-center gap-2">
                  <span className="spinner" /> {mode === 'login' ? 'Signing in…' : 'Creating account…'}
                </span>
              ) : (
                <span className="flex items-center gap-2">
                  {mode === 'login' ? 'Sign In' : 'Create Account'}
                  <ArrowRight className="w-4 h-4" />
                </span>
              )}
            </button>
          </form>

          <div className="flex items-center gap-3 my-6">
            <div className="flex-1 h-px bg-white/06" />
            <span className="text-xs text-white/25">or continue with</span>
            <div className="flex-1 h-px bg-white/06" />
          </div>

          <button
            onClick={() => signIn('google', { callbackUrl: '/dashboard' })}
            className="btn-secondary w-full justify-center py-3 text-sm gap-3"
          >
            <Chrome className="w-4 h-4" />
            Continue with Google
          </button>
        </div>

        {/* Demo credentials hint */}
        <div className="glass-card p-4 mt-4">
          <p className="text-xs text-white/35 mb-2 text-center">Demo credentials</p>
          <div className="grid grid-cols-2 gap-1 text-[11px] font-mono">
            <span className="text-white/40">admin@framecraft.com</span><span className="text-white/60">admin123</span>
            <span className="text-white/40">editor@framecraft.com</span><span className="text-white/60">editor123</span>
            <span className="text-white/40">pricing@framecraft.com</span><span className="text-white/60">pricing123</span>
            <span className="text-white/40">member@framecraft.com</span><span className="text-white/60">member123</span>
          </div>
        </div>
      </div>
    </div>
  );
}
