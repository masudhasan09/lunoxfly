'use client';

import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { signOut } from 'next-auth/react';
import {
  Play, LayoutDashboard, Users, Film, FileText, Briefcase,
  DollarSign, Calendar, MessageSquare, Settings, LogOut,
  Bell, Search, ChevronDown, Menu, X
} from 'lucide-react';
import { useState } from 'react';

interface User {
  id?: string;
  name?: string | null;
  email?: string | null;
  image?: string | null;
  role: string;
}

const ALL_NAV_ITEMS = [
  { href: '/admin', label: 'Overview', icon: LayoutDashboard, roles: ['ADMIN', 'EDITOR', 'PRICING_MGR'] },
  { href: '/admin/users', label: 'Users', icon: Users, roles: ['ADMIN'] },
  { href: '/admin/portfolio', label: 'Portfolio', icon: Film, roles: ['ADMIN', 'EDITOR'] },
  { href: '/admin/blog', label: 'Blog Posts', icon: FileText, roles: ['ADMIN', 'EDITOR'] },
  { href: '/admin/services', label: 'Services', icon: Briefcase, roles: ['ADMIN', 'EDITOR'] },
  { href: '/admin/pricing', label: 'Pricing', icon: DollarSign, roles: ['ADMIN', 'PRICING_MGR'] },
  { href: '/admin/bookings', label: 'Bookings', icon: Calendar, roles: ['ADMIN', 'EDITOR'] },
  { href: '/admin/comments', label: 'Comments', icon: MessageSquare, roles: ['ADMIN', 'EDITOR'] },
  { href: '/admin/settings', label: 'Settings', icon: Settings, roles: ['ADMIN'] },
];

const MOCK_NOTIFICATIONS = [
  { id: 1, title: 'New Booking', desc: 'Emma Collins booked a strategy call for May 20.', time: '30m ago', read: false },
  { id: 2, title: 'New Post Pending', desc: 'Jordan submitted a new blog post for review.', time: '5m ago', read: false },
  { id: 3, title: 'Comment Flagged', desc: 'A comment on "Color Grading" was flagged as spam.', time: '2h ago', read: false },
  { id: 4, title: 'User Invited', desc: 'Priya Sharma accepted the team invitation.', time: '1d ago', read: true },
];

export default function AdminLayoutClient({ children, user }: { children: React.ReactNode; user: User }) {
  const pathname = usePathname();
  const router = useRouter();
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [mobileSidebar, setMobileSidebar] = useState(false);
  const [showUserMenu, setShowUserMenu] = useState(false);
  const [showNotifications, setShowNotifications] = useState(false);
  const [notifications, setNotifications] = useState(MOCK_NOTIFICATIONS);

  const NAV_ITEMS = ALL_NAV_ITEMS.filter(item => item.roles.includes(user.role));
  const unread = notifications.filter((n) => !n.read).length;
  const markAllRead = () => setNotifications((prev) => prev.map((n) => ({ ...n, read: true })));
  const handleSignOut = () => signOut({ callbackUrl: '/login' });

  const initials = user.name
    ? user.name.split(' ').map(w => w[0]).join('').toUpperCase().slice(0, 2)
    : 'U';

  const Sidebar = ({ mobile = false }: { mobile?: boolean }) => (
    <aside className={`${mobile ? 'w-72' : sidebarOpen ? 'w-64' : 'w-20'} flex flex-col bg-[#08081a] border-r border-white/[0.06] transition-all duration-300 h-screen sticky top-0`}>
      <div className="p-5 border-b border-white/[0.06] flex items-center gap-3">
        <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-brand-500 to-brand-700 flex items-center justify-center shadow-glow-sm shrink-0">
          <Play className="w-4 h-4 text-white fill-white" />
        </div>
        {(sidebarOpen || mobile) && (
          <div>
            <p className="font-heading font-bold text-white text-sm">FrameCraft</p>
            <p className="text-[10px] text-white/40">Admin Panel</p>
          </div>
        )}
        {!mobile && (
          <button onClick={() => setSidebarOpen(!sidebarOpen)} className="ml-auto text-white/30 hover:text-white transition-colors">
            <Menu className="w-4 h-4" />
          </button>
        )}
      </div>

      <nav className="flex-1 p-3 flex flex-col gap-1 overflow-y-auto">
        {NAV_ITEMS.map(({ href, label, icon: Icon }) => {
          const active = pathname === href;
          return (
            <Link
              key={href} href={href}
              onClick={() => setMobileSidebar(false)}
              className={`sidebar-item ${active ? 'active' : ''} ${!sidebarOpen && !mobile ? 'justify-center px-3' : ''}`}
              title={!sidebarOpen ? label : undefined}
            >
              <Icon className="w-4 h-4 shrink-0" />
              {(sidebarOpen || mobile) && <span>{label}</span>}
            </Link>
          );
        })}
      </nav>

      <div className="p-3 border-t border-white/[0.06]">
        <Link href="/" className={`sidebar-item ${!sidebarOpen && !mobile ? 'justify-center px-3' : ''}`}>
          <Play className="w-4 h-4 shrink-0" />
          {(sidebarOpen || mobile) && <span>View Site</span>}
        </Link>
        <button
          onClick={handleSignOut}
          className={`sidebar-item w-full text-left text-red-400/70 hover:text-red-400 hover:bg-red-500/10 ${!sidebarOpen && !mobile ? 'justify-center px-3' : ''}`}
        >
          <LogOut className="w-4 h-4 shrink-0" />
          {(sidebarOpen || mobile) && <span>Sign Out</span>}
        </button>
      </div>
    </aside>
  );

  return (
    <div className="flex min-h-screen bg-[#070711]">
      <div className="hidden lg:flex"><Sidebar /></div>

      {mobileSidebar && (
        <>
          <div className="fixed inset-0 z-50 bg-black/70 lg:hidden" onClick={() => setMobileSidebar(false)} />
          <div className="fixed left-0 top-0 bottom-0 z-50 lg:hidden">
            <div className="relative">
              <button onClick={() => setMobileSidebar(false)} className="absolute top-4 right-3 text-white/50 hover:text-white z-10">
                <X className="w-5 h-5" />
              </button>
              <Sidebar mobile />
            </div>
          </div>
        </>
      )}

      <div className="flex-1 flex flex-col min-w-0">
        <header className="h-16 border-b border-white/[0.06] px-6 flex items-center gap-4 sticky top-0 z-40 bg-[#070711]/80 backdrop-blur-xl">
          <button onClick={() => setMobileSidebar(true)} className="lg:hidden text-white/50 hover:text-white">
            <Menu className="w-5 h-5" />
          </button>

          <div className="relative flex-1 max-w-sm hidden sm:block">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-white/30" />
            <input type="search" placeholder="Search…" className="form-input pl-9 h-9 text-sm w-full" />
          </div>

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
                        <div key={n.id} className={`px-4 py-3 flex gap-3 transition-colors hover:bg-white/[0.03] ${!n.read ? 'bg-brand-500/[0.04]' : ''}`}>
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
                <div className="w-7 h-7 rounded-lg bg-gradient-to-br from-brand-500 to-brand-700 flex items-center justify-center text-white text-xs font-bold">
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
                    <Link href="/admin/settings" onClick={() => setShowUserMenu(false)} className="flex items-center gap-2.5 px-3 py-2.5 rounded-lg text-sm text-white/70 hover:text-white hover:bg-white/[0.05] transition-all">
                      <Settings className="w-3.5 h-3.5" /> Settings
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
