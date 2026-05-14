'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { signOut } from 'next-auth/react';
import { Play, LayoutDashboard, FileText, Film, User, LogOut, Menu, X, ChevronDown, Bell, DollarSign, Settings } from 'lucide-react';
import { useState } from 'react';

interface SessionUser {
  id?: string;
  name?: string | null;
  email?: string | null;
  image?: string | null;
  role: string;
}

const MOCK_NOTIFICATIONS = [
  { id: 1, title: 'Post Approved', desc: 'Your post "Best Editing Software" was approved.', time: '2m ago', read: false },
  { id: 2, title: 'Video Pending', desc: 'Your video submission is under review.', time: '1h ago', read: false },
  { id: 3, title: 'Welcome!', desc: 'Your account is now active. Start creating.', time: '2d ago', read: true },
];

export default function DashboardLayoutClient({ children, user }: { children: React.ReactNode; user: SessionUser }) {
  const pathname = usePathname();
  const [mobile, setMobile] = useState(false);
  const [showUserMenu, setShowUserMenu] = useState(false);
  const [showNotifications, setShowNotifications] = useState(false);
  const [notifications, setNotifications] = useState(MOCK_NOTIFICATIONS);

  const unread = notifications.filter((n) => !n.read).length;
  const handleSignOut = () => signOut({ callbackUrl: '/login' });
  const markAllRead = () => setNotifications((prev) => prev.map((n) => ({ ...n, read: true })));

  const initials = user.name
    ? user.name.split(' ').map(w => w[0]).join('').toUpperCase().slice(0, 2)
    : 'U';

  // KEY: If user is PRICING_MGR, their Pricing link goes to /admin/pricing (editable)
  // Regular MEMBERs get /dashboard/pricing (read-only)
  const pricingHref = user.role === 'PRICING_MGR' ? '/admin/pricing' : '/dashboard/pricing';

  const NAV = [
    { href: '/dashboard', label: 'Overview', icon: LayoutDashboard },
    { href: '/dashboard/posts', label: 'My Posts', icon: FileText },
    { href: '/dashboard/videos', label: 'My Videos', icon: Film },
    { href: pricingHref, label: 'Pricing', icon: DollarSign },
    { href: '/dashboard/profile', label: 'Profile', icon: User },
  ];

  const Sidebar = ({ onClose }: { onClose?: () => void }) => (
    <aside className="w-64 flex flex-col bg-[#08081a] border-r border-white/[0.06] h-screen sticky top-0">
      <div className="p-5 border-b border-white/[0.06] flex items-center gap-3">
        <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-brand-500 to-brand-700 flex items-center justify-center shadow-glow-sm">
          <Play className="w-4 h-4 text-white fill-white" />
        </div>
        <div>
          <p className="font-heading font-bold text-white text-sm">FrameCraft</p>
          <p className="text-[10px] text-white/40">Member Portal</p>
        </div>
        {onClose && (
          <button onClick={onClose} className="ml-auto text-white/40 hover:text-white">
            <X className="w-4 h-4" />
          </button>
        )}
      </div>
      <nav className="flex-1 p-3 flex flex-col gap-1">
        {NAV.map(({ href, label, icon: Icon }) => (
          <Link
            key={label}
            href={href}
            onClick={onClose}
            className={`sidebar-item ${pathname === href ? 'active' : ''}`}
          >
            <Icon className="w-4 h-4 shrink-0" />
            <span>{label}</span>
          </Link>
        ))}
      </nav>
      <div className="p-3 border-t border-white/[0.06]">
        <Link href="/" className="sidebar-item">
          <Play className="w-4 h-4" /> View Site
        </Link>
        <button
          onClick={() => { onClose?.(); handleSignOut(); }}
          className="sidebar-item w-full text-left text-red-400/70 hover:text-red-400 hover:bg-red-500/10"
        >
          <LogOut className="w-4 h-4" /> Sign Out
        </button>
      </div>
    </aside>
  );

  return (
    <div className="flex min-h-screen bg-[#070711]">
      <div className="hidden lg:flex"><Sidebar /></div>

      {mobile && (
        <>
          <div className="fixed inset-0 z-50 bg-black/70 lg:hidden" onClick={() => setMobile(false)} />
          <div className="fixed left-0 top-0 bottom-0 z-50 lg:hidden">
            <Sidebar onClose={() => setMobile(false)} />
          </div>
        </>
      )}

      <div className="flex-1 flex flex-col min-w-0">
        <header className="h-16 border-b border-white/[0.06] px-6 flex items-center gap-4 sticky top-0 z-40 bg-[#070711]/80 backdrop-blur-xl">
          <button onClick={() => setMobile(true)} className="lg:hidden text-white/50 hover:text-white">
            <Menu className="w-5 h-5" />
          </button>

          <div className="ml-auto flex items-center gap-3">
            {/* Notification Bell */}
            <div className="relative">
              <button
                onClick={() => { setShowNotifications(!showNotifications); setShowUserMenu(false); }}
                className="relative w-9 h-9 rounded-lg bg-white/[0.04] border border-white/[0.06] flex items-center justify-center text-white/50 hover:text-white hover:border-white/[0.12] transition-all"
              >
                <Bell className="w-4 h-4" />
                {unread > 0 && (
                  <span className="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-brand-500 text-white text-[9px] font-bold flex items-center justify-center">
                    {unread}
                  </span>
                )}
              </button>
              {showNotifications && (
                <>
                  <div className="fixed inset-0 z-30" onClick={() => setShowNotifications(false)} />
                  <div className="absolute right-0 top-full mt-2 w-80 rounded-xl border border-white/[0.08] bg-[#0e0e20] z-40 shadow-[0_16px_48px_rgba(0,0,0,0.6)] overflow-hidden">
                    <div className="px-4 py-3 border-b border-white/[0.06] flex items-center justify-between">
                      <p className="text-sm font-semibold text-white">Notifications</p>
                      {unread > 0 && (
                        <button onClick={markAllRead} className="text-xs text-brand-400 hover:text-brand-300 transition-colors">Mark all read</button>
                      )}
                    </div>
                    <div className="max-h-72 overflow-y-auto divide-y divide-white/[0.04]">
                      {notifications.map((n) => (
                        <div key={n.id} className={`px-4 py-3 flex gap-3 hover:bg-white/[0.03] ${!n.read ? 'bg-brand-500/[0.04]' : ''}`}>
                          <div className={`w-2 h-2 rounded-full mt-1.5 shrink-0 ${!n.read ? 'bg-brand-400' : 'bg-white/20'}`} />
                          <div className="flex-1 min-w-0">
                            <p className="text-sm font-medium text-white">{n.title}</p>
                            <p className="text-xs text-white/50 mt-0.5 line-clamp-2">{n.desc}</p>
                            <p className="text-[10px] text-white/30 mt-1">{n.time}</p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </>
              )}
            </div>

            {/* User Menu */}
            <div className="relative">
              <button
                onClick={() => { setShowUserMenu(!showUserMenu); setShowNotifications(false); }}
                className="flex items-center gap-2 rounded-xl border border-white/[0.08] bg-white/[0.03] px-3 py-1.5 cursor-pointer hover:border-white/15 transition-all"
              >
                <div className="w-7 h-7 rounded-lg bg-gradient-to-br from-cyan-500 to-brand-600 flex items-center justify-center text-white text-xs font-bold">
                  {initials}
                </div>
                <div className="hidden sm:block text-left">
                  <p className="text-xs font-semibold text-white leading-none">{user.name ?? 'User'}</p>
                  <p className="text-[10px] text-white/40 mt-0.5 leading-none">{user.role}</p>
                </div>
                <ChevronDown className={`w-3.5 h-3.5 text-white/40 transition-transform ${showUserMenu ? 'rotate-180' : ''}`} />
              </button>
              {showUserMenu && (
                <>
                  <div className="fixed inset-0 z-30" onClick={() => setShowUserMenu(false)} />
                  <div className="absolute right-0 top-full mt-2 w-48 rounded-xl border border-white/[0.08] bg-[#0e0e20] p-1.5 z-40 shadow-[0_16px_48px_rgba(0,0,0,0.6)]">
                    <Link href="/dashboard/profile" onClick={() => setShowUserMenu(false)} className="flex items-center gap-2.5 px-3 py-2.5 rounded-lg text-sm text-white/70 hover:text-white hover:bg-white/[0.05] transition-all">
                      <User className="w-3.5 h-3.5" /> My Profile
                    </Link>
                    <Link href="/" onClick={() => setShowUserMenu(false)} className="flex items-center gap-2.5 px-3 py-2.5 rounded-lg text-sm text-white/70 hover:text-white hover:bg-white/[0.05] transition-all">
                      <Play className="w-3.5 h-3.5" /> View Site
                    </Link>
                    <div className="h-px bg-white/[0.06] my-1" />
                    <button
                      onClick={() => { setShowUserMenu(false); handleSignOut(); }}
                      className="w-full flex items-center gap-2.5 px-3 py-2.5 rounded-lg text-sm text-red-400 hover:bg-red-500/10 transition-all"
                    >
                      <LogOut className="w-3.5 h-3.5" /> Sign Out
                    </button>
                  </div>
                </>
              )}
            </div>
          </div>
        </header>
        <main className="flex-1 p-6 lg:p-8 overflow-auto">{children}</main>
      </div>
    </div>
  );
}
