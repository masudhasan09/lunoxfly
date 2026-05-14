'use client';

import { useState } from 'react';
import { Save, Globe, Mail, Image as ImageIcon, Youtube, Instagram, Twitter, Linkedin } from 'lucide-react';
import toast from 'react-hot-toast';

export default function AdminSettingsPage() {
  const [settings, setSettings] = useState({
    siteName: 'FrameCraft Studio',
    tagline: 'Premium Video Editing Agency',
    email: 'hello@framecraftstudio.com',
    analyticsId: 'G-XXXXXXXXXX',
    youtube: 'https://youtube.com/@framecraftstudio',
    instagram: 'https://instagram.com/framecraftstudio',
    twitter: 'https://twitter.com/framecraftstudio',
    linkedin: 'https://linkedin.com/company/framecraftstudio',
    calendarUrl: 'https://calendar.google.com/calendar/appointments/schedules/YOUR_SCHEDULE_ID',
    allowComments: true,
    requireCommentApproval: true,
    allowSignups: true,
    requireSignupApproval: true,
  });

  const save = () => toast.success('Settings saved!');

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
                onClick={() => setSettings({ ...settings, [key]: !(settings as any)[key] })}
                className={`relative w-11 h-6 rounded-full transition-all duration-300 shrink-0 ${(settings as any)[key] ? 'bg-brand-500' : 'bg-white/10'}`}
                role="switch"
                aria-checked={(settings as any)[key]}
              >
                <span className={`absolute top-1 w-4 h-4 rounded-full bg-white shadow transition-all duration-300 ${(settings as any)[key] ? 'left-6' : 'left-1'}`} />
              </button>
            </div>
          ))}
        </div>
      </div>

      <button onClick={save} className="btn-primary py-3.5 px-8 w-fit">
        <Save className="w-4 h-4" /> Save Settings
      </button>
    </div>
  );
}
