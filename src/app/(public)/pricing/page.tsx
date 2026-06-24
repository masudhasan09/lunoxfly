export const dynamic = 'force-dynamic';
import ScrollReveal from '@/components/atoms/ScrollReveal';
import { prisma } from '@/lib/prisma';
import Link from 'next/link';
import { ArrowRight, Check, X, Zap } from 'lucide-react';

export const revalidate = 0;

interface CompRow {
  feature: string;
  starter: string;
  advance: string;
  custom: string;
}

interface Plan {
  id: string;
  planKey: string;
  name: string;
  tagline: string;
  price: number;
  popular: boolean;
  features: string[];
  notIncluded: string[];
  sortOrder: number;
}

const DEFAULT_COMPARISON: CompRow[] = [
  { feature: 'Videos per project', starter: '2', advance: '8', custom: 'Unlimited' },
  { feature: 'Max duration', starter: '10 min', advance: '30 min', custom: 'Unlimited' },
  { feature: 'Color grading', starter: 'Basic', advance: 'Advanced', custom: 'Full suite' },
  { feature: 'Motion graphics', starter: 'false', advance: 'true', custom: 'true' },
  { feature: 'Rush delivery', starter: 'false', advance: 'false', custom: 'true' },
  { feature: 'Dedicated editor', starter: 'false', advance: 'true', custom: 'Senior editor' },
  { feature: 'Revision rounds', starter: '2', advance: '5', custom: 'Unlimited' },
  { feature: 'Raw file access', starter: 'false', advance: 'false', custom: 'true' },
  { feature: 'Priority support', starter: 'false', advance: 'false', custom: 'true' },
  { feature: 'White-label', starter: 'false', advance: 'false', custom: 'true' },
];

async function getPlans(): Promise<Plan[]> {
  try {
    const rows = await prisma.pricingPlan.findMany({ orderBy: { sortOrder: 'asc' } });
    return rows.map((p) => ({
      ...p,
      features: JSON.parse(p.features) as string[],
      notIncluded: JSON.parse(p.notIncluded) as string[],
    }));
  } catch { return []; }
}

async function getComparison(): Promise<CompRow[]> {
  try {
    const setting = await prisma.setting.findUnique({ where: { key: 'comparisonTable' } });
    if (setting?.value) return JSON.parse(setting.value) as CompRow[];
  } catch {}
  return DEFAULT_COMPARISON;
}

function CellValue({ val }: { val: string }) {
  if (val === 'true') return <Check className="w-4 h-4 text-green-400 mx-auto" />;
  if (val === 'false') return <X className="w-4 h-4 text-white/20 mx-auto" />;
  return <span className="text-sm text-white/65">{val}</span>;
}

export default async function PricingPage() {
  const [plans, comparison] = await Promise.all([getPlans(), getComparison()]);

  return (
    <>
      {/* Hero */}
      <section className="pt-32 pb-20 hero-bg relative overflow-hidden">
        <div className="mesh-gradient" />
        <div className="section-container relative z-10 text-center">
          <ScrollReveal>
            <div className="section-label mb-4 justify-center">
              <Zap className="w-3.5 h-3.5 fill-current" /> Pricing
            </div>
            <h1 className="font-heading text-5xl sm:text-7xl font-bold text-white mb-5">
              Simple, <span className="gradient-text">Transparent</span> Pricing
            </h1>
            <p className="text-white/55 text-lg max-w-xl mx-auto">
              No subscriptions. No hidden fees. Every package is priced per project so you only pay for what you need.
            </p>
          </ScrollReveal>
        </div>
      </section>

      {/* Plans */}
      <section className="py-16">
        <div className="section-container">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto">
            {plans.map((plan, i) => (
              <ScrollReveal key={plan.planKey} delay={i * 100}>
                <div className={`pricing-card h-full flex flex-col ${plan.popular ? 'featured' : ''}`}>
                  {plan.popular && (
                    <div className="absolute top-4 right-4">
                      <span className="badge-accent text-xs">Most Popular</span>
                    </div>
                  )}
                  <div className="mb-6">
                    <h3 className="font-heading text-2xl font-bold text-white mb-1">{plan.name}</h3>
                    <p className="text-sm text-white/45">{plan.tagline}</p>
                  </div>
                  <div className="flex items-end gap-2 mb-1">
                    <span className="font-heading text-5xl font-bold text-white">
                      ${plan.price.toLocaleString()}
                    </span>
                  </div>
                  <p className="text-xs text-white/40 mb-5">Starting price per project</p>
                  <div className="section-divider my-1 mb-5" />
                  <ul className="flex flex-col gap-3 flex-1 mb-6">
                    {plan.features.map((f) => (
                      <li key={f} className="flex items-start gap-2.5 text-sm text-white/70">
                        <Check className="w-4 h-4 text-brand-400 shrink-0 mt-0.5" /> {f}
                      </li>
                    ))}
                    {plan.notIncluded.map((f) => (
                      <li key={f} className="flex items-start gap-2.5 text-sm text-white/25 line-through decoration-white/15">
                        <X className="w-4 h-4 text-white/20 shrink-0 mt-0.5" /> {f}
                      </li>
                    ))}
                  </ul>
                  <Link href="/book" className={plan.popular ? 'btn-primary justify-center py-3.5' : 'btn-secondary justify-center py-3.5'}>
                    Get a Quote <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Comparison Table — loaded from DB */}
      <section className="py-16">
        <div className="section-container">
          <ScrollReveal className="text-center mb-12">
            <h2 className="font-heading text-3xl font-bold text-white">
              Full <span className="gradient-text">Feature Comparison</span>
            </h2>
          </ScrollReveal>
          <ScrollReveal>
            <div className="glass-card overflow-hidden max-w-4xl mx-auto">
              <table className="data-table">
                <thead>
                  <tr>
                    <th className="w-1/2">Feature</th>
                    <th className="text-center text-white/60">
                      {plans[0]?.name ?? 'Starter'}
                    </th>
                    <th className="text-center text-brand-400">
                      {plans[1]?.name ?? 'Advance'}
                    </th>
                    <th className="text-center text-cyan-400">
                      {plans[2]?.name ?? 'Custom'}
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {comparison.map((row) => (
                    <tr key={row.feature}>
                      <td className="font-medium text-white/70">{row.feature}</td>
                      <td className="text-center"><CellValue val={row.starter} /></td>
                      <td className="text-center"><CellValue val={row.advance} /></td>
                      <td className="text-center"><CellValue val={row.custom} /></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-16">
        <div className="section-container max-w-3xl">
          <ScrollReveal className="text-center mb-10">
            <h2 className="font-heading text-3xl font-bold text-white">Common Questions</h2>
          </ScrollReveal>
          {[
            { q: 'Are these prices per project or monthly?', a: 'All our plans are priced per project. You pay once for the scope of work agreed upon — no recurring subscriptions.' },
            { q: 'What video formats do you deliver?', a: 'We deliver MP4 (H.264/H.265) by default, plus ProRes, MOV, or any format you need for broadcast.' },
            { q: 'Do I own the final videos?', a: 'Absolutely. Once delivered and paid, you own full rights to all final deliverables.' },
            { q: 'Can I get a custom quote?', a: "Yes! The Custom plan is built around your exact needs. Book a free call and we'll put together a tailored proposal." },
            { q: 'How do I send footage?', a: 'Via Frame.io, Google Drive, Dropbox, or WeTransfer — whatever works best for you.' },
          ].map((item) => (
            <ScrollReveal key={item.q}>
              <details className="glass-card p-5 mb-3 group">
                <summary className="font-heading font-semibold text-white cursor-pointer list-none flex items-center justify-between">
                  {item.q}
                  <span className="text-white/40 group-open:rotate-180 transition-transform duration-200">▾</span>
                </summary>
                <p className="text-sm text-white/55 leading-relaxed mt-3">{item.a}</p>
              </details>
            </ScrollReveal>
          ))}
        </div>
      </section>
    </>
  );
}
