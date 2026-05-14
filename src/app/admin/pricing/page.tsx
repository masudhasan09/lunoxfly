'use client';

import { useState } from 'react';
import { PRICING_PLANS } from '@/lib/data';
import { Plus, Edit3, Trash2, Tag, Check, X, DollarSign, Save, PlusCircle, MinusCircle } from 'lucide-react';
import toast from 'react-hot-toast';
import ActionMenu from '@/components/ActionMenu';

export default function AdminPricingPage() {
  const [plans, setPlans] = useState(PRICING_PLANS);

  // Edit Plan modal state
  const [editingPlan, setEditingPlan] = useState<typeof PRICING_PLANS[0] | null>(null);
  const [editForm, setEditForm] = useState({ name: '', tagline: '', price: 0, features: [''], popular: false });

  const openEditPlan = (plan: typeof PRICING_PLANS[0]) => {
    setEditingPlan(plan);
    setEditForm({
      name: plan.name,
      tagline: plan.tagline,
      price: plan.price as number,
      features: [...plan.features],
      popular: plan.popular,
    });
  };

  const savePlan = () => {
    if (!editingPlan) return;
    setPlans(prev => prev.map(p => p.id === editingPlan.id ? {
      ...p,
      name: editForm.name,
      tagline: editForm.tagline,
      price: editForm.price,
      features: editForm.features.filter(f => f.trim()),
      popular: editForm.popular,
    } : p));
    setEditingPlan(null);
    toast.success('Plan updated!');
  };

  const addFeature = () => setEditForm(prev => ({ ...prev, features: [...prev.features, ''] }));
  const removeFeature = (i: number) => setEditForm(prev => ({ ...prev, features: prev.features.filter((_, idx) => idx !== i) }));
  const updateFeature = (i: number, val: string) => setEditForm(prev => ({ ...prev, features: prev.features.map((f, idx) => idx === i ? val : f) }));

  return (
    <div className="flex flex-col gap-8">
      <div>
        <h1 className="font-heading text-2xl font-bold text-white">Pricing Management</h1>
        <p className="text-sm text-white/45 mt-1">Edit project-based service plans — Starter, Advance, and Custom.</p>
      </div>

      {/* Edit Plan Modal */}
      {editingPlan && (
        <div className="fixed inset-0 z-50 flex items-start justify-center p-4 bg-black/75 backdrop-blur-sm overflow-y-auto pt-12">
          <div className="glass-card p-8 w-full max-w-2xl mb-8">
            <div className="flex items-center justify-between mb-6">
              <h2 className="font-heading text-xl font-bold text-white">Edit Plan — {editingPlan.name}</h2>
              <button onClick={() => setEditingPlan(null)} className="text-white/40 hover:text-white transition-colors"><X className="w-5 h-5" /></button>
            </div>

            <div className="flex flex-col gap-5">
              {/* Basic info */}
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

              {/* Pricing */}
              <div>
                <label className="text-xs text-white/50 mb-1.5 block">Price ($)</label>
                <div className="relative">
                  <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-white/40 text-sm">$</span>
                  <input type="number" min="0" className="form-input h-11 text-sm pl-7 w-full" value={editForm.price} onChange={e => setEditForm(p => ({ ...p, price: Number(e.target.value) }))} />
                </div>
              </div>

              {/* Popular toggle */}
              <div className="flex items-center justify-between py-3 px-4 glass-card rounded-xl">
                <div>
                  <p className="text-sm font-medium text-white">Mark as Popular / Featured</p>
                  <p className="text-xs text-white/40 mt-0.5">Shows "Most Popular" badge on pricing page</p>
                </div>
                <button
                  onClick={() => setEditForm(p => ({ ...p, popular: !p.popular }))}
                  className={`relative w-11 h-6 rounded-full transition-all duration-300 shrink-0 ${editForm.popular ? 'bg-brand-500' : 'bg-white/10'}`}
                  role="switch" aria-checked={editForm.popular}
                >
                  <span className={`absolute top-1 w-4 h-4 rounded-full bg-white shadow transition-all duration-300 ${editForm.popular ? 'left-6' : 'left-1'}`} />
                </button>
              </div>

              {/* Features */}
              <div>
                <div className="flex items-center justify-between mb-2">
                  <label className="text-xs text-white/50">Features</label>
                  <button onClick={addFeature} className="text-xs text-brand-400 hover:text-brand-300 flex items-center gap-1 transition-colors">
                    <PlusCircle className="w-3.5 h-3.5" /> Add feature
                  </button>
                </div>
                <div className="flex flex-col gap-2 max-h-60 overflow-y-auto pr-1">
                  {editForm.features.map((f, i) => (
                    <div key={i} className="flex items-center gap-2">
                      <div className="w-2 h-2 rounded-full bg-brand-400 shrink-0" />
                      <input
                        type="text"
                        className="form-input h-9 text-sm flex-1"
                        value={f}
                        placeholder={`Feature ${i + 1}`}
                        onChange={e => updateFeature(i, e.target.value)}
                      />
                      <button onClick={() => removeFeature(i)} className="text-white/25 hover:text-red-400 transition-colors shrink-0">
                        <MinusCircle className="w-4 h-4" />
                      </button>
                    </div>
                  ))}
                </div>
              </div>

              {/* Actions */}
              <div className="flex gap-3 pt-2 border-t border-white/06">
                <button onClick={savePlan} className="btn-primary flex-1 justify-center py-3 text-sm">
                  <Save className="w-4 h-4" /> Save Plan
                </button>
                <button onClick={() => setEditingPlan(null)} className="btn-secondary px-6 py-3 text-sm">
                  Cancel
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Plans */}
      <div>
        <h2 className="font-heading text-lg font-bold text-white mb-4 flex items-center gap-2">
          <DollarSign className="w-5 h-5 text-brand-400" /> Pricing Plans
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {plans.map((plan) => (
            <div key={plan.id} className="glass-card p-6 relative">
              {plan.popular && <div className="absolute top-4 right-4"><span className="badge-accent text-[10px]">Popular</span></div>}
              <div className="flex items-start justify-between mb-4">
                <div>
                  <h3 className="font-heading font-bold text-white text-lg">{plan.name}</h3>
                  <p className="text-xs text-white/40 mt-0.5">{plan.tagline}</p>
                </div>
              </div>
              <div className="mb-4">
                <div className="glass-card p-3 text-center">
                  <p className="text-xs text-white/40 mb-1">Price</p>
                  <p className="font-heading text-xl font-bold text-white">${plan.price}</p>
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
              <button onClick={() => openEditPlan(plan)} className="btn-secondary w-full justify-center text-sm py-2.5">
                <Edit3 className="w-3.5 h-3.5" /> Edit Plan
              </button>
            </div>
          ))}
        </div>
      </div>

    </div>
  );
}
