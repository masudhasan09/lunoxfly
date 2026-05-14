'use client';

import { useState } from 'react';
import { Save, Camera } from 'lucide-react';
import toast from 'react-hot-toast';

export default function DashboardProfilePage() {
  const [profile, setProfile] = useState({
    name: 'Sofia Chen', bio: 'Content Manager & Video Editor at FrameCraft Studio. Passionate about motion graphics and storytelling.',
    email: 'member@framecraft.com', website: '', youtube: '', instagram: '', twitter: '',
    currentPassword: '', newPassword: '', confirmPassword: '',
  });

  const save = () => toast.success('Profile updated!');
  const changePassword = async (e: React.FormEvent) => {
    e.preventDefault();
    if (profile.newPassword !== profile.confirmPassword) { toast.error('Passwords do not match.'); return; }
    
    try {
      const res = await fetch('/api/profile/password', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          currentPassword: profile.currentPassword,
          newPassword: profile.newPassword
        })
      });
      
      const data = await res.json();
      
      if (!res.ok) {
        toast.error(data.error || 'Failed to update password');
        return;
      }
      
      toast.success('Password changed successfully!');
      setProfile(p => ({ ...p, currentPassword: '', newPassword: '', confirmPassword: '' }));
    } catch (err) {
      toast.error('An error occurred.');
    }
  };

  return (
    <div className="flex flex-col gap-8 max-w-2xl">
      <div>
        <h1 className="font-heading text-2xl font-bold text-white">Profile Settings</h1>
        <p className="text-sm text-white/45 mt-1">Manage your public profile and account settings.</p>
      </div>

      {/* Avatar */}
      <div className="glass-card p-7">
        <h2 className="font-heading font-semibold text-white mb-5">Profile Photo</h2>
        <div className="flex items-center gap-5">
          <div className="relative">
            <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-cyan-500 to-brand-600 flex items-center justify-center text-white text-3xl font-bold">S</div>
            <button className="absolute -bottom-1 -right-1 w-7 h-7 rounded-full bg-brand-500 flex items-center justify-center text-white shadow-glow-sm hover:bg-brand-400 transition-all">
              <Camera className="w-3.5 h-3.5" />
            </button>
          </div>
          <div>
            <p className="text-sm font-medium text-white">Sofia Chen</p>
            <p className="text-xs text-white/40 mt-0.5">Editor role · Active</p>
            <button className="mt-2 text-xs text-brand-400 hover:text-brand-300 transition-colors">Upload new photo</button>
          </div>
        </div>
      </div>

      {/* Info */}
      <div className="glass-card p-7">
        <h2 className="font-heading font-semibold text-white mb-5">Personal Info</h2>
        <div className="flex flex-col gap-4">
          <div>
            <label className="text-xs text-white/50 mb-1.5 block">Display Name</label>
            <input type="text" className="form-input h-11 text-sm" value={profile.name} onChange={e => setProfile({ ...profile, name: e.target.value })} />
          </div>
          <div>
            <label className="text-xs text-white/50 mb-1.5 block">Email</label>
            <input type="email" className="form-input h-11 text-sm" value={profile.email} disabled />
          </div>
          <div>
            <label className="text-xs text-white/50 mb-1.5 block">Bio</label>
            <textarea rows={3} className="form-input resize-none text-sm" value={profile.bio} onChange={e => setProfile({ ...profile, bio: e.target.value })} />
          </div>
          <div>
            <label className="text-xs text-white/50 mb-1.5 block">Website</label>
            <input type="url" placeholder="https://yourwebsite.com" className="form-input h-11 text-sm" value={profile.website} onChange={e => setProfile({ ...profile, website: e.target.value })} />
          </div>
        </div>
        <button onClick={save} className="btn-primary mt-5 text-sm py-2.5 px-6">
          <Save className="w-4 h-4" /> Save Changes
        </button>
      </div>

      {/* Password */}
      <div className="glass-card p-7">
        <h2 className="font-heading font-semibold text-white mb-5">Change Password</h2>
        <form onSubmit={changePassword} className="flex flex-col gap-4">
          <div>
            <label className="text-xs text-white/50 mb-1.5 block">Current Password</label>
            <input type="password" className="form-input h-11 text-sm" value={profile.currentPassword} onChange={e => setProfile({ ...profile, currentPassword: e.target.value })} required />
          </div>
          <div>
            <label className="text-xs text-white/50 mb-1.5 block">New Password</label>
            <input type="password" className="form-input h-11 text-sm" value={profile.newPassword} onChange={e => setProfile({ ...profile, newPassword: e.target.value })} required minLength={8} />
          </div>
          <div>
            <label className="text-xs text-white/50 mb-1.5 block">Confirm New Password</label>
            <input type="password" className="form-input h-11 text-sm" value={profile.confirmPassword} onChange={e => setProfile({ ...profile, confirmPassword: e.target.value })} required />
          </div>
          <button type="submit" className="btn-secondary w-fit px-6 py-2.5 text-sm">Update Password</button>
        </form>
      </div>
    </div>
  );
}
