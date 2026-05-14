'use client';

import { PRICING_PLANS } from '@/lib/data';
import { Check, X, ArrowRight, Zap, Star } from 'lucide-react';
import Link from 'next/link';
import toast from 'react-hot-toast';

const PLAN_COLORS: Record<string, { border: string; glow: string; badge: string; btn: string }> = {
  starter: {
    border: 'border-white/[0.08]',
    glow: '',
    badge: '',
    btn: 'btn-secondary',
  },
  advance: {
    border: 'border-brand-500/40',
    glow: 'shadow-[0_0_40px_rgba(59,110,247,0.15)]',
    badge: 'bg-brand-500/20 text-brand-300 border border-brand-500/30',
    btn: 'btn-primary',
  },
  custom: {
    border: 'border-cyan-500/30',
    glow: '',
    badge: 'bg-cyan-500/15 text-cyan-300 border border-cyan-500/25',
    btn: 'btn-outline',
  },
};

export default function DashboardPricingPage() {
  return (
    <div className="flex flex-col gap-8">
      {/* Header */}
      <div>
        <h1 className="font-heading text-2xl font-bold text-white">Pricing Plans</h1>
        <p className="text-sm text-white/45 mt-1">
          Choose the plan that fits your project needs. All plans are per-project based.
        </p>
      </div>

      {/* Info Banner */}
      <div className="glass-card p-4 flex items-start gap-3 border-brand-500/20 bg-brand-500/[0.04]">
        <Zap className="w-4 h-4 text-brand-400 mt-0.5 shrink-0" />
        <div>
          <p className="text-sm font-medium text-white">Project-Based Pricing</p>
          <p className="text-xs text-white/50 mt-0.5">
            No subscriptions. Every plan is quoted per project. Contact us to discuss your specific
            requirements and get a custom quote.
          </p>
        </div>
      </div>

      {/* Plans Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
        {PRICING_PLANS.map((plan) => {
          const colors = PLAN_COLORS[plan.id] ?? PLAN_COLORS.starter;
          return (
            <div
              key={plan.id}
              className={`relative flex flex-col rounded-2xl border bg-white/[0.03] backdrop-blur-md p-7 transition-all duration-300 ${colors.border} ${colors.glow}`}
            >
              {/* Popular badge */}
              {plan.popular && (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                  <span
                    className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold ${colors.badge}`}
                  >
                    <Star className="w-3 h-3 fill-current" /> Most Popular
                  </span>
                </div>
              )}

              {/* Plan name */}
              <div className="mb-5">
                <h3 className="font-heading text-xl font-bold text-white mb-1">{plan.name}</h3>
                <p className="text-xs text-white/45">{plan.tagline}</p>
              </div>

              {/* Price */}
              <div className="mb-5 pb-5 border-b border-white/[0.06]">
                <div className="flex items-end gap-1.5">
                  <span className="font-heading text-4xl font-bold text-white">
                    ${plan.price.toLocaleString()}
                  </span>
                  <span className="text-white/40 text-sm pb-1">/ project</span>
                </div>
                <p className="text-[11px] text-white/30 mt-1">Starting price — custom quotes available</p>
              </div>

              {/* Features */}
              <ul className="flex flex-col gap-2.5 flex-1 mb-6">
                {plan.features.map((f) => (
                  <li key={f} className="flex items-start gap-2.5 text-sm text-white/70">
                    <Check className="w-4 h-4 text-brand-400 shrink-0 mt-0.5" />
                    {f}
                  </li>
                ))}
                {plan.notIncluded.map((f) => (
                  <li key={f} className="flex items-start gap-2.5 text-sm text-white/25 line-through decoration-white/15">
                    <X className="w-4 h-4 text-white/20 shrink-0 mt-0.5" />
                    {f}
                  </li>
                ))}
              </ul>

              {/* CTA */}
              <Link
                href="/book"
                className={`${colors.btn} justify-center py-3 text-sm`}
              >
                Get a Quote <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          );
        })}
      </div>

      {/* Comparison Note */}
      <div className="glass-card p-6">
        <h2 className="font-heading font-semibold text-white mb-4">Plan Comparison</h2>
        <div className="overflow-x-auto">
          <table className="data-table text-sm">
            <thead>
              <tr>
                <th className="w-2/5">Feature</th>
                <th className="text-center text-white/60">Starter</th>
                <th className="text-center text-brand-400">Advance</th>
                <th className="text-center text-cyan-400">Custom</th>
              </tr>
            </thead>
            <tbody>
              {[
                ['Videos per project', '2', '8', 'Unlimited'],
                ['Max duration', '10 min', '30 min', 'Unlimited'],
                ['Color grading', 'Basic', 'Advanced', 'Full suite'],
                ['Motion graphics', false, true, true],
                ['Rush delivery', false, false, true],
                ['Dedicated editor', false, true, 'Senior editor'],
                ['Revision rounds', '2', '5', 'Unlimited'],
                ['Raw file access', false, false, true],
                ['Priority support', false, false, true],
              ].map(([feature, starter, advance, custom]) => (
                <tr key={feature as string}>
                  <td className="font-medium text-white/70">{feature}</td>
                  {[starter, advance, custom].map((val, i) => (
                    <td key={i} className="text-center">
                      {typeof val === 'boolean' ? (
                        val ? (
                          <Check className="w-4 h-4 text-green-400 mx-auto" />
                        ) : (
                          <X className="w-4 h-4 text-white/20 mx-auto" />
                        )
                      ) : (
                        <span className="text-xs text-white/60">{val}</span>
                      )}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* CTA card */}
      <div className="glass-card p-6 flex flex-col sm:flex-row items-center justify-between gap-4">
        <div>
          <h3 className="font-heading font-semibold text-white">Need a custom package?</h3>
          <p className="text-sm text-white/50 mt-1">
            Have unique requirements? Let&apos;s discuss a tailored solution for you.
          </p>
        </div>
        <Link href="/book" className="btn-primary shrink-0 text-sm py-2.5 px-5">
          Book a Free Call
        </Link>
      </div>
    </div>
  );
}
