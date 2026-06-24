'use client';

import { useState, useEffect } from 'react';
import { Save, Globe, Mail, Clock, Youtube, Instagram, Twitter, Linkedin, Loader2 } from 'lucide-react';
import toast from 'react-hot-toast';

const DEFAULTS = {
  siteName: 'LunoxFly',
  tagline: 'Premium Video Editing Agency',
  email: 'hello@lunoxflystudio.com',
  officeHours: 'Mon – Fri, 9am – 6pm EST',
  analyticsId: 'G-XXXXXXXXXX',
  youtube: 'https://youtube.com/@lunoxflystudio',
  instagram: 'https://instagram.com/lunoxflystudio',
  twitter: 'https://twitter.com/lunoxflystudio',
  linkedin: 'https://linkedin.com/company/lunoxflystudio',
  calendarUrl: '',
  allowComments: 'true',
  requireCommentApproval: 'true',
  allowSignups: 'true',
  requireSignupApproval: 'true',
};

export default function AdminSettingsPage() {
  const [settings, setSettings] = useState(DEFAULTS);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  // Load settings from DB on mount
  useEffect(() => {
    fetch('/api/settings')
      .then((r) => r.json())
      .then((data: Record<string, string>) => {
        setSettings((prev) => ({ ...prev, ...data }));
      })
      .catch(() => toast.error('Could not load settings'))
      .finally(() => setLoading(false));
  }, []);

  const save = async () => {
    setSaving(true);
    try {
      const res = await fetch('/api/settings', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(settings),
      });
      if (!res.ok) throw new Error();
      toast.success('Settings saved!');
    } catch {
      toast.error('Failed to save settings');
    } finally {
      setSaving(false);
    }
  };

  const bool = (key: keyof typeof settings) => settings[key] === 'true';
  const toggleBool = (key: keyof typeof settings) =>
    setSettings((prev) => ({ ...prev, [key]: prev[key] === 'true' ? 'false' : 'true' }));

  if (loading) {
    return (
      <div className="flex items-center justify-center py-32">
        <Loader2 className="w-6 h-6 text-brand-400 animate-spin" />
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-8 max-w-3xl">
      <div>
        <h1 className="font-heading text-2xl font-bold text-white">Site Settings</h1>
        <p className="text-sm text-white/45 mt-1">Manage global site configuration and integrations.</p>
      </div>

      {/* General */}
      <div className="glass-card p-7">
        <h2 className="font-heading font-bold text-white mb-5 flex items-center gap-2"><Globe className="w-4 h-4 text-brand-400" /> General</h2>
        <div className="flex flex-col gap-4">
          <div>
            <label className="text-xs text-white/50 mb-1.5 block">Studio / Site Name</label>
            <input type="text" value={settings.siteName} onChange={(e) => setSettings({ ...settings, siteName: e.target.value })} className="form-input h-11 text-sm" />
          </div>
          <div>
            <label className="text-xs text-white/50 mb-1.5 block">Tagline / Meta Description</label>
            <input type="text" value={settings.tagline} onChange={(e) => setSettings({ ...settings, tagline: e.target.value })} className="form-input h-11 text-sm" />
          </div>
          <div>
            <label className="text-xs text-white/50 mb-1.5 block">Contact Email</label>
            <input type="email" value={settings.email} onChange={(e) => setSettings({ ...settings, email: e.target.value })} className="form-input h-11 text-sm" />
          </div>
          <div>
            <label className="text-xs text-white/50 mb-1.5 block flex items-center gap-1.5">
              <Clock className="w-3.5 h-3.5" /> Office Hours <span className="text-white/25">(shown on Contact page)</span>
            </label>
            <input
              type="text"
              value={settings.officeHours}
              onChange={(e) => setSettings({ ...settings, officeHours: e.target.value })}
              placeholder="e.g. Mon – Fri, 9am – 6pm EST"
              className="form-input h-11 text-sm"
            />
          </div>
          <div>
            <label className="text-xs text-white/50 mb-1.5 block">Google Analytics ID</label>
            <input type="text" value={settings.analyticsId} onChange={(e) => setSettings({ ...settings, analyticsId: e.target.value })} className="form-input h-11 text-sm font-mono" />
          </div>
        </div>
      </div>


      {/* Social */}
      <div className="glass-card p-7">
        <h2 className="font-heading font-bold text-white mb-5 flex items-center gap-2"><Instagram className="w-4 h-4 text-brand-400" /> Social Links</h2>
        <div className="flex flex-col gap-4">
          {[
            { icon: Youtube, key: 'youtube', label: 'YouTube URL' },
            { icon: Instagram, key: 'instagram', label: 'Instagram URL' },
            { icon: Twitter, key: 'twitter', label: 'Twitter / X URL' },
            { icon: Linkedin, key: 'linkedin', label: 'LinkedIn URL' },
          ].map(({ icon: Icon, key, label }) => (
            <div key={key} className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-lg bg-white/05 border border-white/06 flex items-center justify-center text-white/40 shrink-0">
                <Icon className="w-4 h-4" />
              </div>
              <input
                type="url"
                value={(settings as any)[key]}
                onChange={(e) => setSettings({ ...settings, [key]: e.target.value })}
                placeholder={label}
                className="form-input h-11 text-sm flex-1"
              />
            </div>
          ))}
        </div>
      </div>

      {/* Google Calendar */}
      <div className="glass-card p-7">
        <h2 className="font-heading font-bold text-white mb-2 flex items-center gap-2">
          <Mail className="w-4 h-4 text-brand-400" /> Google Calendar Booking
        </h2>
        <p className="text-xs text-white/40 mb-4">Your Google Calendar appointment scheduling URL (shown on Book a Call page).</p>
        <input
          type="url"
          value={settings.calendarUrl}
          onChange={(e) => setSettings({ ...settings, calendarUrl: e.target.value })}
          placeholder="https://calendar.google.com/calendar/appointments/schedules/..."
          className="form-input h-11 text-sm"
        />
        <p className="text-xs text-white/30 mt-2">Create your appointment schedule at calendar.google.com → Appointment schedules</p>
      </div>

      {/* Permissions */}
      <div className="glass-card p-7">
        <h2 className="font-heading font-bold text-white mb-5">Permissions & Moderation</h2>
        <div className="flex flex-col gap-4">
          {[
            { key: 'allowComments', label: 'Allow comments on blog posts', desc: 'Visitors can submit comments' },
            { key: 'requireCommentApproval', label: 'Require comment approval', desc: 'All comments must be approved before showing' },
            { key: 'allowSignups', label: 'Allow new signups', desc: 'Users can create new accounts' },
            { key: 'requireSignupApproval', label: 'Require signup approval', desc: 'New accounts need admin approval for contributor access' },
          ].map(({ key, label, desc }) => (
            <div key={key} className="flex items-center justify-between gap-4 py-3 border-b border-white/04 last:border-0">
              <div>
                <p className="text-sm font-medium text-white">{label}</p>
                <p className="text-xs text-white/40 mt-0.5">{desc}</p>
              </div>
              <button
                onClick={() => toggleBool(key as keyof typeof settings)}
                className={`relative w-11 h-6 rounded-full transition-all duration-300 shrink-0 ${bool(key as keyof typeof settings) ? 'bg-brand-500' : 'bg-white/10'}`}
                role="switch"
                aria-checked={bool(key as keyof typeof settings)}
              >
                <span className={`absolute top-1 w-4 h-4 rounded-full bg-white shadow transition-all duration-300 ${bool(key as keyof typeof settings) ? 'left-6' : 'left-1'}`} />
              </button>
            </div>
          ))}
        </div>
      </div>

      <button onClick={save} disabled={saving} className="btn-primary py-3.5 px-8 w-fit disabled:opacity-60">
        {saving ? <Loader2 className="w-4 h-4 animate-spin" /> : <Save className="w-4 h-4" />}
        {saving ? 'Saving…' : 'Save Settings'}
      </button>
    </div>
  );
}
