'use client';

import Link from 'next/link';
import { Play, Eye, EyeOff, ArrowRight, KeyRound, CheckCircle, AlertCircle } from 'lucide-react';
import { useState, useEffect, Suspense } from 'react';
import { useSearchParams, useRouter } from 'next/navigation';
import toast from 'react-hot-toast';

function ResetPasswordForm() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const token = searchParams.get('token');

  const [password, setPassword] = useState('');
  const [confirm, setConfirm] = useState('');
  const [showPass, setShowPass] = useState(false);
  const [loading, setLoading] = useState(false);
  const [done, setDone] = useState(false);
  const [tokenError, setTokenError] = useState<string | null>(null);

  useEffect(() => {
    if (!token) {
      setTokenError('No reset token found. Please request a new reset link.');
    }
  }, [token]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (password !== confirm) {
      toast.error('Passwords do not match.');
      return;
    }

    if (password.length < 8) {
      toast.error('Password must be at least 8 characters.');
      return;
    }

    setLoading(true);

    try {
      const res = await fetch('/api/auth/reset-password', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ token, password }),
      });

      const data = await res.json();

      if (!res.ok) {
        toast.error(data.error ?? 'Something went wrong.');
        if (data.error?.includes('expired') || data.error?.includes('Invalid')) {
          setTokenError(data.error);
        }
        return;
      }

      setDone(true);
      toast.success('Password updated successfully!');
      setTimeout(() => router.push('/login'), 2500);
    } catch {
      toast.error('Network error. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const strength = password.length === 0 ? 0
    : password.length < 8 ? 1
    : password.length < 12 ? 2
    : /[A-Z]/.test(password) && /[0-9]/.test(password) && /[^A-Za-z0-9]/.test(password) ? 4
    : 3;

  const strengthLabels = ['', 'Weak', 'Fair', 'Good', 'Strong'];
  const strengthColors = ['', 'bg-red-500', 'bg-amber-500', 'bg-blue-500', 'bg-green-500'];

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
          {tokenError ? (
            <>
              <div className="w-12 h-12 rounded-2xl bg-red-500/15 border border-red-500/25 flex items-center justify-center mb-6">
                <AlertCircle className="w-6 h-6 text-red-400" />
              </div>
              <h1 className="font-heading text-2xl font-bold text-white mb-2">Link expired or invalid</h1>
              <p className="text-sm text-white/45 mb-6">{tokenError}</p>
              <Link href="/forgot-password" className="btn-primary justify-center py-3 w-full text-center flex">
                Request new link <ArrowRight className="w-4 h-4" />
              </Link>
            </>
          ) : done ? (
            <>
              <div className="w-12 h-12 rounded-2xl bg-green-500/15 border border-green-500/25 flex items-center justify-center mb-6">
                <CheckCircle className="w-6 h-6 text-green-400" />
              </div>
              <h1 className="font-heading text-2xl font-bold text-white mb-2">Password updated!</h1>
              <p className="text-sm text-white/45 mb-6">
                Your password has been changed. Redirecting you to sign in…
              </p>
              <Link href="/login" className="btn-primary justify-center py-3 w-full text-center flex">
                Sign In <ArrowRight className="w-4 h-4" />
              </Link>
            </>
          ) : (
            <>
              <div className="w-12 h-12 rounded-2xl bg-brand-500/15 border border-brand-500/25 flex items-center justify-center mb-6">
                <KeyRound className="w-6 h-6 text-brand-400" />
              </div>

              <h1 className="font-heading text-2xl font-bold text-white mb-2">Set new password</h1>
              <p className="text-sm text-white/45 mb-7">
                Choose a strong password for your account.
              </p>

              <form onSubmit={handleSubmit} className="flex flex-col gap-4">
                <div>
                  <label className="text-xs text-white/50 mb-1.5 block" htmlFor="password">
                    New Password
                  </label>
                  <div className="relative">
                    <input
                      id="password"
                      type={showPass ? 'text' : 'password'}
                      placeholder="••••••••"
                      className="form-input h-11 text-sm pr-10"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      required
                      minLength={8}
                      autoComplete="new-password"
                    />
                    <button
                      type="button"
                      onClick={() => setShowPass(!showPass)}
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-white/30 hover:text-white/60 transition-colors"
                    >
                      {showPass ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                    </button>
                  </div>

                  {/* Password strength bar */}
                  {password.length > 0 && (
                    <div className="mt-2">
                      <div className="flex gap-1 mb-1">
                        {[1, 2, 3, 4].map((i) => (
                          <div
                            key={i}
                            className={`h-1 flex-1 rounded-full transition-all duration-300 ${
                              i <= strength ? strengthColors[strength] : 'bg-white/10'
                            }`}
                          />
                        ))}
                      </div>
                      <p className="text-xs text-white/40">{strengthLabels[strength]}</p>
                    </div>
                  )}
                </div>

                <div>
                  <label className="text-xs text-white/50 mb-1.5 block" htmlFor="confirm">
                    Confirm Password
                  </label>
                  <input
                    id="confirm"
                    type={showPass ? 'text' : 'password'}
                    placeholder="••••••••"
                    className={`form-input h-11 text-sm ${
                      confirm && confirm !== password ? 'border-red-500/50' : ''
                    }`}
                    value={confirm}
                    onChange={(e) => setConfirm(e.target.value)}
                    required
                    minLength={8}
                    autoComplete="new-password"
                  />
                  {confirm && confirm !== password && (
                    <p className="text-xs text-red-400 mt-1">Passwords do not match</p>
                  )}
                </div>

                <button
                  type="submit"
                  disabled={loading || (!!confirm && confirm !== password)}
                  className="btn-primary justify-center py-3 mt-1 disabled:opacity-60 disabled:cursor-not-allowed"
                >
                  {loading ? (
                    <span className="flex items-center gap-2">
                      <span className="spinner" /> Updating…
                    </span>
                  ) : (
                    <span className="flex items-center gap-2">
                      Update Password <ArrowRight className="w-4 h-4" />
                    </span>
                  )}
                </button>
              </form>
            </>
          )}

          <div className="mt-6 pt-6 border-t border-white/[0.06] text-center">
            <Link href="/login" className="text-sm text-white/40 hover:text-white/70 transition-colors">
              Back to Sign In
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function ResetPasswordPage() {
  return (
    <Suspense fallback={
      <div className="min-h-screen flex items-center justify-center hero-bg">
        <div className="spinner" />
      </div>
    }>
      <ResetPasswordForm />
    </Suspense>
  );
}
