'use client';

import { useState } from 'react';
import { SERVICES } from '@/lib/data';
import { Plus, Edit3, Trash2, Save, X } from 'lucide-react';
import toast from 'react-hot-toast';

type Service = typeof SERVICES[0];
const EMPTY_FORM = { icon: '🎬', title: '', description: '', features: [''] };

export default function AdminServicesPage() {
  const [services, setServices] = useState(SERVICES);
  const [editing, setEditing] = useState<string | null>(null);
  const [editForm, setEditForm] = useState({ title: '', description: '', icon: '' });

  // Add Service modal state
  const [showAddModal, setShowAddModal] = useState(false);
  const [addForm, setAddForm] = useState(EMPTY_FORM);

  const startEdit = (s: Service) => {
    setEditing(s.id);
    setEditForm({ title: s.title, description: s.description, icon: s.icon });
  };

  const saveEdit = (id: string) => {
    setServices(prev => prev.map(s => s.id === id ? { ...s, ...editForm } : s));
    setEditing(null);
    toast.success('Service updated!');
  };

  const deleteService = (id: string) => {
    setServices(prev => prev.filter(s => s.id !== id));
    toast.success('Service removed.');
  };

  const addService = () => {
    if (!addForm.title.trim()) { toast.error('Service title is required.'); return; }
    if (!addForm.description.trim()) { toast.error('Description is required.'); return; }
    const newService: Service = {
      id: Date.now().toString(),
      icon: addForm.icon || '✨',
      title: addForm.title,
      description: addForm.description,
      features: addForm.features.filter(f => f.trim()),
    };
    setServices(prev => [...prev, newService]);
    setAddForm(EMPTY_FORM);
    setShowAddModal(false);
    toast.success('Service added!');
  };

  const updateFeature = (i: number, val: string) =>
    setAddForm(prev => ({ ...prev, features: prev.features.map((f, idx) => idx === i ? val : f) }));
  const addFeatureField = () =>
    setAddForm(prev => ({ ...prev, features: [...prev.features, ''] }));
  const removeFeatureField = (i: number) =>
    setAddForm(prev => ({ ...prev, features: prev.features.filter((_, idx) => idx !== i) }));

  return (
    <div className="flex flex-col gap-6">
      <div className="flex items-center justify-between flex-wrap gap-4">
        <div>
          <h1 className="font-heading text-2xl font-bold text-white">Services</h1>
          <p className="text-sm text-white/45 mt-1">{services.length} services — edit or reorder to update your public page.</p>
        </div>
        <button onClick={() => setShowAddModal(true)} className="btn-primary text-sm py-2.5 px-4">
          <Plus className="w-4 h-4" /> Add Service
        </button>
      </div>

      {/* Add Service Modal */}
      {showAddModal && (
        <div className="fixed inset-0 z-50 flex items-start justify-center p-4 bg-black/80 backdrop-blur-sm overflow-y-auto pt-12">
          <div className="w-full max-w-lg rounded-2xl border border-white/[0.08] bg-[#0e0e20] p-8 shadow-[0_24px_80px_rgba(0,0,0,0.6)] mb-8">
            <div className="flex items-center justify-between mb-6">
              <h2 className="font-heading text-xl font-bold text-white">Add New Service</h2>
              <button onClick={() => setShowAddModal(false)} className="text-white/40 hover:text-white transition-colors">
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="flex flex-col gap-4">
              <div className="grid grid-cols-3 gap-4">
                <div>
                  <label className="text-xs text-white/50 mb-1.5 block">Icon (emoji)</label>
                  <input
                    type="text"
                    className="form-input h-11 text-2xl text-center"
                    value={addForm.icon}
                    onChange={e => setAddForm({ ...addForm, icon: e.target.value })}
                    placeholder="🎬"
                  />
                </div>
                <div className="col-span-2">
                  <label className="text-xs text-white/50 mb-1.5 block">Service Title *</label>
                  <input
                    type="text"
                    className="form-input h-11 text-sm"
                    placeholder="e.g. Video Editing"
                    value={addForm.title}
                    onChange={e => setAddForm({ ...addForm, title: e.target.value })}
                  />
                </div>
              </div>
              <div>
                <label className="text-xs text-white/50 mb-1.5 block">Description *</label>
                <textarea
                  rows={3}
                  className="form-input resize-none text-sm"
                  placeholder="Describe what this service includes…"
                  value={addForm.description}
                  onChange={e => setAddForm({ ...addForm, description: e.target.value })}
                />
              </div>
              <div>
                <div className="flex items-center justify-between mb-2">
                  <label className="text-xs text-white/50">Features</label>
                  <button onClick={addFeatureField} className="text-xs text-brand-400 hover:text-brand-300 transition-colors">+ Add feature</button>
                </div>
                <div className="flex flex-col gap-2">
                  {addForm.features.map((f, i) => (
                    <div key={i} className="flex items-center gap-2">
                      <div className="w-1.5 h-1.5 rounded-full bg-brand-400 shrink-0" />
                      <input
                        type="text"
                        className="form-input h-9 text-sm flex-1"
                        placeholder={`Feature ${i + 1}`}
                        value={f}
                        onChange={e => updateFeature(i, e.target.value)}
                      />
                      {addForm.features.length > 1 && (
                        <button onClick={() => removeFeatureField(i)} className="text-white/25 hover:text-red-400 transition-colors shrink-0">
                          <X className="w-4 h-4" />
                        </button>
                      )}
                    </div>
                  ))}
                </div>
              </div>
              <div className="flex gap-3 pt-2 border-t border-white/[0.06]">
                <button onClick={addService} className="btn-primary flex-1 justify-center py-3 text-sm">
                  <Plus className="w-4 h-4" /> Add Service
                </button>
                <button onClick={() => setShowAddModal(false)} className="btn-secondary px-6 py-3 text-sm">Cancel</button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Services list */}
      <div className="flex flex-col gap-4">
        {services.map((service) => (
          <div key={service.id} className="glass-card p-6">
            {editing === service.id ? (
              <div className="flex flex-col gap-4">
                <div className="grid grid-cols-3 gap-4">
                  <div>
                    <label className="text-xs text-white/50 mb-1.5 block">Icon (emoji)</label>
                    <input type="text" className="form-input h-11 text-xl text-center" value={editForm.icon} onChange={e => setEditForm({ ...editForm, icon: e.target.value })} />
                  </div>
                  <div className="col-span-2">
                    <label className="text-xs text-white/50 mb-1.5 block">Title</label>
                    <input type="text" className="form-input h-11 text-sm" value={editForm.title} onChange={e => setEditForm({ ...editForm, title: e.target.value })} />
                  </div>
                </div>
                <div>
                  <label className="text-xs text-white/50 mb-1.5 block">Description</label>
                  <textarea rows={3} className="form-input resize-none text-sm" value={editForm.description} onChange={e => setEditForm({ ...editForm, description: e.target.value })} />
                </div>
                <div className="flex gap-3">
                  <button onClick={() => saveEdit(service.id)} className="btn-primary text-sm py-2.5 px-5">
                    <Save className="w-4 h-4" /> Save
                  </button>
                  <button onClick={() => setEditing(null)} className="btn-secondary text-sm py-2.5 px-5">
                    <X className="w-4 h-4" /> Cancel
                  </button>
                </div>
              </div>
            ) : (
              <div className="flex items-start gap-5">
                <div className="text-4xl shrink-0">{service.icon}</div>
                <div className="flex-1 min-w-0">
                  <h3 className="font-heading font-bold text-white text-lg">{service.title}</h3>
                  <p className="text-sm text-white/55 mt-1 leading-relaxed">{service.description}</p>
                  <div className="flex flex-wrap gap-2 mt-3">
                    {service.features.map(f => <span key={f} className="tag">{f}</span>)}
                  </div>
                </div>
                <div className="flex items-center gap-2 shrink-0">
                  <button onClick={() => startEdit(service)} className="p-2 rounded-lg text-white/30 hover:text-white hover:bg-white/[0.05] transition-all" title="Edit">
                    <Edit3 className="w-4 h-4" />
                  </button>
                  <button onClick={() => deleteService(service.id)} className="p-2 rounded-lg text-red-400/40 hover:text-red-400 hover:bg-red-500/10 transition-all" title="Delete">
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
