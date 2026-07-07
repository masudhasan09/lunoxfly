'use client';

import { useState, useEffect, useCallback } from 'react';
import { Search, Plus, Shield, Trash2, UserCheck, UserX, Mail, KeyRound, ExternalLink, Save, Eye, EyeOff, X } from 'lucide-react';
import Image from 'next/image';
import toast from 'react-hot-toast';
import ActionMenu from '@/components/atoms/ActionMenu';

type User = {
  id: string;
  name: string;
  email: string;
  role: string;
  status: string;
  createdAt: string;
  avatar: string | null;
};

const ROLE_LABELS: Record<string, string> = {
  ADMIN: 'Admin',
  EDITOR: 'Editor',
  PRICING_MGR: 'Pricing Mgr',
  MEMBER: 'Member',
};

// ── Custom Role Dropdown (avoids OS/GTK theme overriding native select) ──
function RoleDropdown({ value, onChange, onSave, isDirty }: {
  value: string;
  onChange: (role: string) => void;
  onSave: () => void;
  isDirty: boolean;
}) {
  const [open, setOpen] = useState(false);

  return (
    <div className="flex items-center gap-2">
      <div className="relative">
        <button
          type="button"
          onClick={() => setOpen((o) => !o)}
          className="flex items-center gap-2 px-3 py-1.5 rounded-lg text-xs font-medium text-white border border-white/10 bg-white/[0.05] hover:bg-white/[0.09] transition-all min-w-[100px] justify-between"
        >
          <span>{ROLE_LABELS[value] ?? value}</span>
          <svg className={`w-3 h-3 text-white/40 transition-transform ${open ? 'rotate-180' : ''}`} fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" /></svg>
        </button>
        {open && (
          <div className="absolute top-full left-0 mt-1 z-50 w-36 rounded-xl border border-white/10 bg-[#0e0e1a] shadow-[0_8px_32px_rgba(0,0,0,0.6)] overflow-hidden">
            {Object.entries(ROLE_LABELS).map(([key, label]) => (
              <button
                key={key}
                type="button"
                onClick={() => { onChange(key); setOpen(false); }}
                className={`w-full text-left px-3 py-2 text-xs font-medium transition-colors ${value === key ? 'text-violet-400 bg-violet-500/10' : 'text-white/80 hover:bg-white/[0.06] hover:text-white'}`}
              >
                {label}
              </button>
            ))}
          </div>
        )}
      </div>
      {isDirty && (
        <button
          onClick={onSave}
          className="flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-xs font-semibold text-white bg-violet-600 hover:bg-violet-500 transition-all shrink-0"
        >
          <Save className="w-3 h-3" /> Save
        </button>
      )}
    </div>
  );
}

export default function AdminUsersPage() {
  const [users, setUsers] = useState<User[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [showInvite, setShowInvite] = useState(false);
  const [inviteEmail, setInviteEmail] = useState('');
  const [inviteRole, setInviteRole] = useState('MEMBER');
  const [pendingRoles, setPendingRoles] = useState<Record<string, string>>({});
  const [resetTarget, setResetTarget] = useState<User | null>(null);
  const [resetPassword, setResetPassword] = useState('');
  const [resetConfirm, setResetConfirm] = useState('');
  const [showResetPass, setShowResetPass] = useState(false);
  const [resetLoading, setResetLoading] = useState(false);

  const fetchUsers = useCallback(async () => {
    setLoading(true);
    const res = await fetch('/api/users');
    if (res.ok) {
      const data = await res.json();
      setUsers(data);
    }
    setLoading(false);
  }, []);

  useEffect(() => { fetchUsers(); }, [fetchUsers]);

  const filtered = users.filter(
    (u) => u.name.toLowerCase().includes(search.toLowerCase()) || u.email.toLowerCase().includes(search.toLowerCase())
  );

  const onRoleChange = (id: string, role: string) => {
    const current = users.find(u => u.id === id)?.role;
    if (role === current) {
      const next = { ...pendingRoles }; delete next[id]; setPendingRoles(next);
    } else {
      setPendingRoles(prev => ({ ...prev, [id]: role }));
    }
  };

  const saveRole = async (id: string) => {
    const newRole = pendingRoles[id];
    if (!newRole) return;

    const res = await fetch(`/api/users/${id}`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ role: newRole }),
    });

    if (res.ok) {
      const updated: User = await res.json();
      setUsers(prev => prev.map(u => u.id === id ? { ...u, role: updated.role } : u));
      const next = { ...pendingRoles }; delete next[id]; setPendingRoles(next);
      toast.success(`Role updated to ${ROLE_LABELS[newRole]}`);
    } else {
      toast.error('Failed to update role.');
    }
  };

  const deleteUser = async (id: string) => {
    const res = await fetch(`/api/users/${id}`, { method: 'DELETE' });
    if (res.ok) {
      setUsers(prev => prev.filter(u => u.id !== id));
      toast.success('User deleted.');
    } else {
      toast.error('Failed to delete user.');
    }
  };

  const approveUser = async (id: string) => {
    const res = await fetch(`/api/users/${id}`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ status: 'active' }),
    });
    if (res.ok) {
      setUsers(prev => prev.map(u => u.id === id ? { ...u, status: 'active' } : u));
      toast.success('User approved.');
    }
  };

  const handleAdminReset = async () => {
    if (!resetTarget) return;
    if (resetPassword.length < 8) { toast.error('Password must be at least 8 characters.'); return; }
    if (resetPassword !== resetConfirm) { toast.error('Passwords do not match.'); return; }
    setResetLoading(true);
    try {
      const res = await fetch(`/api/users/${resetTarget.id}/reset-password`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ password: resetPassword }),
      });
      if (res.ok) {
        toast.success(`Password reset for ${resetTarget.name}`);
        setResetTarget(null);
        setResetPassword('');
        setResetConfirm('');
      } else {
        const d = await res.json();
        toast.error(d.error ?? 'Failed to reset password.');
      }
    } catch { toast.error('Network error.'); }
    finally { setResetLoading(false); }
  };

  return (
    <div className="flex flex-col gap-6">
      {/* Header */}
      <div className="flex items-center justify-between flex-wrap gap-4">
        <div>
          <h1 className="font-heading text-2xl font-bold text-white">User Management</h1>
          <p className="text-sm text-white/45 mt-1">{users.length} total users — manage roles and access.</p>
        </div>
        <button onClick={() => setShowInvite(true)} className="btn-primary text-sm py-2.5 px-4">
          <Plus className="w-4 h-4" /> Invite User
        </button>
      </div>

      {/* Invite modal */}
      {showInvite && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-sm">
          <div className="w-full max-w-md rounded-2xl border border-white/[0.08] bg-[#0e0e20] p-8 shadow-[0_24px_80px_rgba(0,0,0,0.6)]">
            <h2 className="font-heading text-xl font-bold text-white mb-6 flex items-center gap-2">
              <Mail className="w-5 h-5 text-brand-400" /> Invite User
            </h2>
            <div className="flex flex-col gap-4">
              <div>
                <label className="text-xs text-white/50 mb-1.5 block">Email Address</label>
                <input type="email" value={inviteEmail} onChange={(e) => setInviteEmail(e.target.value)} placeholder="user@example.com" className="form-input h-11 text-sm" />
              </div>
              <div>
                <label className="text-xs text-white/50 mb-1.5 block">Role</label>
                <select value={inviteRole} onChange={(e) => setInviteRole(e.target.value)} className="form-input h-11 text-sm" style={{ color: 'white', background: 'rgba(255,255,255,0.06)' }}>
                  {Object.keys(ROLE_LABELS).map((r) => <option key={r} value={r} style={{ background: '#0e0e20', color: 'white' }}>{ROLE_LABELS[r]}</option>)}
                </select>
              </div>
              <div className="flex gap-3 mt-2">
                <button
                  className="btn-primary flex-1 justify-center py-3 text-sm"
                  onClick={() => { toast.success(`Invite sent to ${inviteEmail}`); setShowInvite(false); setInviteEmail(''); }}
                >
                  Send Invite
                </button>
                <button onClick={() => setShowInvite(false)} className="btn-secondary flex-1 justify-center py-3 text-sm">Cancel</button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Search */}
      <div className="relative max-w-sm">
        <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-white/30" />
        <input type="search" value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search users…" className="form-input pl-10 h-11 text-sm w-full" />
      </div>

      {/* Table */}
      <div className="glass-card overflow-hidden">
        {loading ? (
          <div className="py-16 text-center text-white/30 text-sm">Loading users…</div>
        ) : (
          <table className="data-table">
            <thead>
              <tr>
                <th>User</th>
                <th>Role</th>
                <th>Status</th>
                <th>Joined</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((user) => (
                <tr key={user.id}>
                  <td>
                    <div className="flex items-center gap-3">
                      {user.avatar ? (
                        <Image src={user.avatar} alt={user.name} width={36} height={36} className="rounded-full object-cover w-9 h-9 shrink-0" />
                      ) : (
                        <div className="w-9 h-9 rounded-full bg-gradient-to-br from-brand-500 to-brand-700 flex items-center justify-center text-white text-sm font-bold shrink-0">
                          {user.name.charAt(0)}
                        </div>
                      )}
                      <div>
                        <p className="font-medium text-white text-sm">{user.name}</p>
                        <p className="text-xs text-white/40">{user.email}</p>
                      </div>
                    </div>
                  </td>
                  <td>
                    <RoleDropdown
                      value={pendingRoles[user.id] ?? user.role}
                      onChange={(role) => onRoleChange(user.id, role)}
                      onSave={() => saveRole(user.id)}
                      isDirty={!!pendingRoles[user.id]}
                    />
                  </td>
                  <td>
                    {user.status === 'active'
                      ? <span className="status-published text-[10px]">Active</span>
                      : user.status === 'pending'
                      ? <span className="status-pending text-[10px]">Pending</span>
                      : <span className="status-draft text-[10px]">Suspended</span>}
                  </td>
                  <td className="text-white/40 text-xs">{new Date(user.createdAt).toLocaleDateString()}</td>
                  <td>
                    <div className="flex items-center gap-1">
                      {user.status === 'pending' && (
                        <button
                          title="Approve"
                          onClick={() => approveUser(user.id)}
                          className="p-2 rounded-lg text-green-400/60 hover:text-green-400 hover:bg-green-500/10 transition-all"
                        >
                          <UserCheck className="w-3.5 h-3.5" />
                        </button>
                      )}
                      <ActionMenu items={[
                        { label: 'View profile', icon: <ExternalLink className="w-3.5 h-3.5" />, onClick: () => toast(`Viewing ${user.name}`) },
                        { label: 'Reset password', icon: <KeyRound className="w-3.5 h-3.5" />, onClick: () => { setResetTarget(user); setResetPassword(''); setResetConfirm(''); setShowResetPass(false); } },
                        { label: user.status === 'active' ? 'Suspend user' : 'Activate user', icon: <UserX className="w-3.5 h-3.5" />, onClick: async () => {
                          const newStatus = user.status === 'active' ? 'suspended' : 'active';
                          const res = await fetch(`/api/users/${user.id}`, { method: 'PATCH', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ status: newStatus }) });
                          if (res.ok) { setUsers(prev => prev.map(u => u.id === user.id ? { ...u, status: newStatus } : u)); toast.success('Status updated.'); }
                        }},
                        { label: 'Delete user', icon: <Trash2 className="w-3.5 h-3.5" />, onClick: () => deleteUser(user.id), danger: true },
                      ]} />
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
        {!loading && filtered.length === 0 && (
          <div className="py-16 text-center text-white/30 text-sm">No users found.</div>
        )}
      </div>

      {/* Reset Password Modal */}
      {resetTarget && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-sm">
          <div className="w-full max-w-md rounded-2xl border border-white/[0.08] bg-[#0e0e20] p-8 shadow-[0_24px_80px_rgba(0,0,0,0.6)]">
            <div className="flex items-center justify-between mb-6">
              <h2 className="font-heading text-xl font-bold text-white flex items-center gap-2">
                <KeyRound className="w-5 h-5 text-brand-400" /> Reset Password
              </h2>
              <button onClick={() => setResetTarget(null)} className="text-white/30 hover:text-white transition-colors">
                <X className="w-5 h-5" />
              </button>
            </div>
            <p className="text-sm text-white/45 mb-6">
              Setting a new password for <span className="text-white/80 font-medium">{resetTarget.name}</span> ({resetTarget.email})
            </p>
            <div className="flex flex-col gap-4">
              <div>
                <label className="text-xs text-white/50 mb-1.5 block">New Password</label>
                <div className="relative">
                  <input
                    type={showResetPass ? 'text' : 'password'}
                    placeholder="Min. 8 characters"
                    className="form-input h-11 text-sm pr-10"
                    value={resetPassword}
                    onChange={(e) => setResetPassword(e.target.value)}
                    minLength={8}
                  />
                  <button type="button" onClick={() => setShowResetPass(v => !v)} className="absolute right-3 top-1/2 -translate-y-1/2 text-white/30 hover:text-white/60 transition-colors">
                    {showResetPass ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
              </div>
              <div>
                <label className="text-xs text-white/50 mb-1.5 block">Confirm Password</label>
                <input
                  type={showResetPass ? 'text' : 'password'}
                  placeholder="Repeat password"
                  className={`form-input h-11 text-sm ${resetConfirm && resetConfirm !== resetPassword ? 'border-red-500/50' : ''}`}
                  value={resetConfirm}
                  onChange={(e) => setResetConfirm(e.target.value)}
                  minLength={8}
                />
                {resetConfirm && resetConfirm !== resetPassword && (
                  <p className="text-xs text-red-400 mt-1">Passwords do not match</p>
                )}
              </div>
              <div className="flex gap-3 mt-2">
                <button
                  onClick={handleAdminReset}
                  disabled={resetLoading || !resetPassword || !resetConfirm}
                  className="btn-primary flex-1 justify-center py-3 text-sm disabled:opacity-60 disabled:cursor-not-allowed"
                >
                  {resetLoading ? <span className="flex items-center gap-2"><span className="spinner" />Updating…</span> : 'Update Password'}
                </button>
                <button onClick={() => setResetTarget(null)} className="btn-secondary flex-1 justify-center py-3 text-sm">Cancel</button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* RBAC Matrix */}
      <div className="glass-card p-6">
        <div className="flex items-center gap-2 mb-4">
          <Shield className="w-4 h-4 text-brand-400" />
          <h3 className="font-heading font-semibold text-white">Role Permission Matrix</h3>
        </div>
        <div className="overflow-x-auto">
          <table className="data-table text-xs">
            <thead>
              <tr>
                <th>Permission</th>
                <th className="text-purple-400 text-center">Admin</th>
                <th className="text-cyan-400 text-center">Editor</th>
                <th className="text-brand-400 text-center">Pricing Mgr</th>
                <th className="text-white/60 text-center">Member</th>
              </tr>
            </thead>
            <tbody>
              {[
                ['Manage Users & Roles', true, false, false, false],
                ['Create/Edit Blog Posts', true, true, false, false],
                ['Upload Video Links', true, true, false, false],
                ['Edit Pricing & Services', true, false, true, false],
                ['View Pricing (read-only)', true, true, true, true],
                ['Book a Meeting', true, true, true, true],
                ['View Public Content', true, true, true, true],
              ].map(([perm, ...vals]) => (
                <tr key={perm as string}>
                  <td className="font-medium">{perm}</td>
                  {vals.map((v, i) => (
                    <td key={i} className="text-center">
                      {v ? <span className="text-green-400">✓</span> : <span className="text-white/20">–</span>}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
