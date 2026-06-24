'use client';

import { useState, useEffect } from 'react';
import { Edit3, Check, X, DollarSign, Save, PlusCircle, MinusCircle, Loader2, Table2, Trash2 } from 'lucide-react';
import toast from 'react-hot-toast';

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

interface CompRow {
  feature: string;
  starter: string;   // value or "true" | "false"
  advance: string;
  custom: string;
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

export default function AdminPricingPage() {
  const [plans, setPlans] = useState<Plan[]>([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [savingComp, setSavingComp] = useState(false);

  // Plan edit modal
  const [editingPlan, setEditingPlan] = useState<Plan | null>(null);
  const [editForm, setEditForm] = useState({
    name: '', tagline: '', price: 0, popular: false,
    features: [''], notIncluded: [''],
  });

  // Comparison table
  const [comparison, setComparison] = useState<CompRow[]>(DEFAULT_COMPARISON);
  const [editingComp, setEditingComp] = useState(false);

  // Load plans + comparison from DB
  useEffect(() => {
    fetch('/api/pricing')
      .then((r) => r.json())
      .then((data) => setPlans(Array.isArray(data) ? data : []))
      .catch(() => toast.error('Failed to load plans'));

    fetch('/api/settings')
      .then((r) => r.json())
      .then((data: Record<string, string>) => {
        if (data.comparisonTable) {
          try { setComparison(JSON.parse(data.comparisonTable)); } catch {}
        }
      })
      .finally(() => setLoading(false));
  }, []);

  // ─── Plan editing ───────────────────────────────────────────────
  const openEdit = (plan: Plan) => {
    setEditingPlan(plan);
    setEditForm({
      name: plan.name, tagline: plan.tagline, price: plan.price,
      popular: plan.popular, features: [...plan.features], notIncluded: [...plan.notIncluded],
    });
  };

  const savePlan = async () => {
    if (!editingPlan) return;
    setSaving(true);
    try {
      const updated = plans.map((p) =>
        p.planKey === editingPlan.planKey
          ? { ...p, ...editForm, features: editForm.features.filter(f => f.trim()), notIncluded: editForm.notIncluded.filter(f => f.trim()) }
          : p
      );
      const res = await fetch('/api/pricing', {
        method: 'PUT', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(updated),
      });
      if (!res.ok) throw new Error();
      setPlans(updated);
      setEditingPlan(null);
      toast.success('Plan saved!');
    } catch { toast.error('Failed to save plan'); }
    finally { setSaving(false); }
  };

  const addFeature = () => setEditForm(p => ({ ...p, features: [...p.features, ''] }));
  const removeFeature = (i: number) => setEditForm(p => ({ ...p, features: p.features.filter((_, idx) => idx !== i) }));
  const updateFeature = (i: number, val: string) => setEditForm(p => ({ ...p, features: p.features.map((f, idx) => idx === i ? val : f) }));
  const addNotIncluded = () => setEditForm(p => ({ ...p, notIncluded: [...p.notIncluded, ''] }));
  const removeNotIncluded = (i: number) => setEditForm(p => ({ ...p, notIncluded: p.notIncluded.filter((_, idx) => idx !== i) }));
  const updateNotIncluded = (i: number, val: string) => setEditForm(p => ({ ...p, notIncluded: p.notIncluded.map((f, idx) => idx === i ? val : f) }));

  // ─── Comparison table editing ───────────────────────────────────
  const updateRow = (i: number, field: keyof CompRow, val: string) =>
    setComparison(prev => prev.map((r, idx) => idx === i ? { ...r, [field]: val } : r));

  const addRow = () =>
    setComparison(prev => [...prev, { feature: '', starter: 'false', advance: 'false', custom: 'false' }]);

  const removeRow = (i: number) =>
    setComparison(prev => prev.filter((_, idx) => idx !== i));

  const saveComparison = async () => {
    setSavingComp(true);
    try {
      const res = await fetch('/api/settings', {
        method: 'PUT', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ comparisonTable: JSON.stringify(comparison) }),
      });
      if (!res.ok) throw new Error();
      setEditingComp(false);
      toast.success('Comparison table saved!');
    } catch { toast.error('Failed to save comparison table'); }
    finally { setSavingComp(false); }
  };

  if (loading) return (
    <div className="flex items-center justify-center py-32">
      <Loader2 className="w-6 h-6 text-brand-400 animate-spin" />
    </div>
  );

  return (
    <div className="flex flex-col gap-10">
      <div>
        <h1 className="font-heading text-2xl font-bold text-white">Pricing Management</h1>
        <p className="text-sm text-white/45 mt-1">Edit pricing plans and the feature comparison table — all changes reflect on the public pricing page.</p>
      </div>

      {/* ── Edit Plan Modal ── */}
      {editingPlan && (
        <div className="fixed inset-0 z-50 flex items-start justify-center p-4 bg-black/75 backdrop-blur-sm overflow-y-auto pt-12">
          <div className="glass-card p-8 w-full max-w-2xl mb-8">
            <div className="flex items-center justify-between mb-6">
              <h2 className="font-heading text-xl font-bold text-white">Edit Plan — {editingPlan.name}</h2>
              <button onClick={() => setEditingPlan(null)} className="text-white/40 hover:text-white transition-colors"><X className="w-5 h-5" /></button>
            </div>
            <div className="flex flex-col gap-5">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="text-xs text-white/50 mb-1.5 block">Plan Name</label>
                  <input type="text" className="form-input h-11 text-sm" value={editForm.name} onChange={e => setEditForm(p => ({ ...p, name: e.target.value }))} />
                </div>
                <div>
                  <label className="text-xs text-white/50 mb-1.5 block">Tagline</label>
                  <input type="text" className="form-input h-11 text-sm" value={editForm.tagline} onChange={e => setEditForm(p => ({ ...p, tagline: e.target.value }))} />
                </div>
              </div>
              <div>
                <label className="text-xs text-white/50 mb-1.5 block">Price ($)</label>
                <div className="relative">
                  <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-white/40 text-sm">$</span>
                  <input type="number" min="0" className="form-input h-11 text-sm pl-7 w-full" value={editForm.price} onChange={e => setEditForm(p => ({ ...p, price: Number(e.target.value) }))} />
                </div>
              </div>
              <div className="flex items-center justify-between py-3 px-4 glass-card rounded-xl">
                <div>
                  <p className="text-sm font-medium text-white">Mark as Popular / Featured</p>
                  <p className="text-xs text-white/40 mt-0.5">Shows "Most Popular" badge on pricing page</p>
                </div>
                <button onClick={() => setEditForm(p => ({ ...p, popular: !p.popular }))}
                  className={`relative w-11 h-6 rounded-full transition-all duration-300 shrink-0 ${editForm.popular ? 'bg-brand-500' : 'bg-white/10'}`}
                  role="switch" aria-checked={editForm.popular}>
                  <span className={`absolute top-1 w-4 h-4 rounded-full bg-white shadow transition-all duration-300 ${editForm.popular ? 'left-6' : 'left-1'}`} />
                </button>
              </div>
              {/* Features */}
              <div>
                <div className="flex items-center justify-between mb-2">
                  <label className="text-xs text-white/50">✅ Included Features</label>
                  <button onClick={addFeature} className="text-xs text-brand-400 hover:text-brand-300 flex items-center gap-1"><PlusCircle className="w-3.5 h-3.5" /> Add</button>
                </div>
                <div className="flex flex-col gap-2 max-h-52 overflow-y-auto pr-1">
                  {editForm.features.map((f, i) => (
                    <div key={i} className="flex items-center gap-2">
                      <div className="w-2 h-2 rounded-full bg-brand-400 shrink-0" />
                      <input type="text" className="form-input h-9 text-sm flex-1" value={f} placeholder={`Feature ${i + 1}`} onChange={e => updateFeature(i, e.target.value)} />
                      <button onClick={() => removeFeature(i)} className="text-white/25 hover:text-red-400 transition-colors shrink-0"><MinusCircle className="w-4 h-4" /></button>
                    </div>
                  ))}
                </div>
              </div>
              {/* Not included */}
              <div>
                <div className="flex items-center justify-between mb-2">
                  <label className="text-xs text-white/50">❌ Not Included</label>
                  <button onClick={addNotIncluded} className="text-xs text-white/40 hover:text-white/60 flex items-center gap-1"><PlusCircle className="w-3.5 h-3.5" /> Add</button>
                </div>
                <div className="flex flex-col gap-2 max-h-40 overflow-y-auto pr-1">
                  {editForm.notIncluded.map((f, i) => (
                    <div key={i} className="flex items-center gap-2">
                      <div className="w-2 h-2 rounded-full bg-white/20 shrink-0" />
                      <input type="text" className="form-input h-9 text-sm flex-1" value={f} placeholder={`Item ${i + 1}`} onChange={e => updateNotIncluded(i, e.target.value)} />
                      <button onClick={() => removeNotIncluded(i)} className="text-white/25 hover:text-red-400 transition-colors shrink-0"><MinusCircle className="w-4 h-4" /></button>
                    </div>
                  ))}
                </div>
              </div>
              <div className="flex gap-3 pt-2 border-t border-white/06">
                <button onClick={savePlan} disabled={saving} className="btn-primary flex-1 justify-center py-3 text-sm disabled:opacity-60">
                  {saving ? <Loader2 className="w-4 h-4 animate-spin" /> : <Save className="w-4 h-4" />} {saving ? 'Saving…' : 'Save Plan'}
                </button>
                <button onClick={() => setEditingPlan(null)} className="btn-secondary px-6 py-3 text-sm">Cancel</button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ── Plan Cards ── */}
      <div>
        <h2 className="font-heading text-lg font-bold text-white mb-4 flex items-center gap-2">
          <DollarSign className="w-5 h-5 text-brand-400" /> Pricing Plans
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {plans.map((plan) => (
            <div key={plan.planKey} className="glass-card p-6 relative">
              {plan.popular && <div className="absolute top-4 right-4"><span className="badge-accent text-[10px]">Popular</span></div>}
              <div className="mb-4">
                <h3 className="font-heading font-bold text-white text-lg">{plan.name}</h3>
                <p className="text-xs text-white/40 mt-0.5">{plan.tagline}</p>
              </div>
              <div className="mb-4">
                <div className="glass-card p-3 text-center">
                  <p className="text-xs text-white/40 mb-1">Price</p>
                  <p className="font-heading text-xl font-bold text-white">${plan.price.toLocaleString()}</p>
                </div>
              </div>
              <div className="mb-4">
                <p className="text-xs text-white/40 mb-2">Features ({plan.features.length})</p>
                <ul className="flex flex-col gap-1.5 max-h-32 overflow-y-auto">
                  {plan.features.map((f) => (
                    <li key={f} className="flex items-center gap-2 text-xs text-white/60">
                      <Check className="w-3 h-3 text-brand-400 shrink-0" /> {f}
                    </li>
                  ))}
                </ul>
              </div>
              <button onClick={() => openEdit(plan)} className="btn-secondary w-full justify-center text-sm py-2.5">
                <Edit3 className="w-3.5 h-3.5" /> Edit Plan
              </button>
            </div>
          ))}
        </div>
      </div>

      {/* ── Comparison Table Editor ── */}
      <div>
        <div className="flex items-center justify-between mb-4">
          <h2 className="font-heading text-lg font-bold text-white flex items-center gap-2">
            <Table2 className="w-5 h-5 text-brand-400" /> Feature Comparison Table
          </h2>
          {!editingComp ? (
            <button onClick={() => setEditingComp(true)} className="btn-secondary py-2 px-4 text-sm flex items-center gap-2">
              <Edit3 className="w-3.5 h-3.5" /> Edit Table
            </button>
          ) : (
            <div className="flex gap-2">
              <button onClick={saveComparison} disabled={savingComp} className="btn-primary py-2 px-4 text-sm flex items-center gap-2 disabled:opacity-60">
                {savingComp ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : <Save className="w-3.5 h-3.5" />} Save
              </button>
              <button onClick={() => setEditingComp(false)} className="btn-secondary py-2 px-4 text-sm">Cancel</button>
            </div>
          )}
        </div>

        <div className="glass-card overflow-hidden">
          {/* Column headers */}
          <div className="grid grid-cols-[1fr_120px_120px_120px_40px] gap-0 px-4 py-3 border-b border-white/[0.06] bg-white/[0.02]">
            <p className="text-xs font-semibold text-white/40 uppercase tracking-wider">Feature</p>
            <p className="text-xs font-semibold text-white/40 uppercase tracking-wider text-center">Starter</p>
            <p className="text-xs font-semibold text-brand-400 uppercase tracking-wider text-center">Advance</p>
            <p className="text-xs font-semibold text-cyan-400 uppercase tracking-wider text-center">Custom</p>
            {editingComp && <p />}
          </div>

          {comparison.map((row, i) => (
            <div key={i} className="grid grid-cols-[1fr_120px_120px_120px_40px] gap-0 px-4 py-2.5 border-b border-white/[0.04] last:border-0 items-center">
              {editingComp ? (
                <>
                  <input className="form-input h-8 text-xs" value={row.feature} onChange={e => updateRow(i, 'feature', e.target.value)} placeholder="Feature name" />
                  {(['starter', 'advance', 'custom'] as const).map(col => (
                    <div key={col} className="flex justify-center px-1">
                      <input className="form-input h-8 text-xs text-center w-full" value={row[col]}
                        onChange={e => updateRow(i, col, e.target.value)}
                        placeholder="true/false/text" />
                    </div>
                  ))}
                  <button onClick={() => removeRow(i)} className="text-white/20 hover:text-red-400 transition-colors flex justify-center">
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </>
              ) : (
                <>
                  <p className="text-sm text-white/70">{row.feature}</p>
                  {(['starter', 'advance', 'custom'] as const).map(col => (
                    <div key={col} className="flex justify-center">
                      {row[col] === 'true' ? <Check className="w-4 h-4 text-green-400" />
                        : row[col] === 'false' ? <X className="w-4 h-4 text-white/20" />
                        : <span className="text-xs text-white/65">{row[col]}</span>}
                    </div>
                  ))}
                  <div />
                </>
              )}
            </div>
          ))}

          {editingComp && (
            <div className="px-4 py-3 border-t border-white/[0.06]">
              <button onClick={addRow} className="text-xs text-brand-400 hover:text-brand-300 flex items-center gap-1.5 transition-colors">
                <PlusCircle className="w-3.5 h-3.5" /> Add row
              </button>
            </div>
          )}
        </div>
        {editingComp && (
          <p className="text-xs text-white/30 mt-2">
            💡 Use <code className="text-white/50">true</code> / <code className="text-white/50">false</code> for ✅/❌ icons, or type any text for a custom value.
          </p>
        )}
      </div>
    </div>
  );
}
