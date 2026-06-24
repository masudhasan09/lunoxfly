'use client';

import { Calendar, Clock, Mail, CheckCircle, XCircle, Trash2, Edit3, ExternalLink, X, Save, User } from 'lucide-react';
import { useState } from 'react';
import ActionMenu from '@/components/atoms/ActionMenu';
import toast from 'react-hot-toast';

const MOCK_BOOKINGS = [
  { id: '1', name: 'Jordan Michaels', email: 'jordan@techvision.com', service: 'Strategy Call', date: '2026-05-15', time: '10:00 AM', status: 'confirmed', notes: 'Looking for a brand video package' },
  { id: '2', name: 'Emma Collins', email: 'emma@weddingphotos.com', service: 'Strategy Call', date: '2026-05-16', time: '2:00 PM', status: 'pending', notes: 'Wedding videography inquiry' },
  { id: '3', name: 'David Kim', email: 'david@youtube.com', service: 'Strategy Call', date: '2026-05-17', time: '11:00 AM', status: 'confirmed', notes: 'YouTube channel editing subscription' },
  { id: '4', name: 'Priya Sharma', email: 'priya@indie.com', service: 'Strategy Call', date: '2026-05-14', time: '3:00 PM', status: 'cancelled', notes: 'Short film post-production' },
  { id: '5', name: 'Marcus Webb', email: 'marcus@fitlife.com', service: 'Strategy Call', date: '2026-05-18', time: '9:00 AM', status: 'confirmed', notes: 'Social media content package' },
];

type Booking = typeof MOCK_BOOKINGS[0];

const STATUS_STYLES: Record<string, string> = {
  confirmed: 'status-published text-[10px]',
  pending: 'status-pending text-[10px]',
  cancelled: 'text-[10px] badge bg-red-500/15 text-red-400 border-red-500/20',
};

export default function AdminBookingsPage() {
  const [bookings, setBookings] = useState(MOCK_BOOKINGS);
  const [filter, setFilter] = useState('all');
  const [viewBooking, setViewBooking] = useState<Booking | null>(null);
  const [editBooking, setEditBooking] = useState<Booking | null>(null);
  const [editForm, setEditForm] = useState<Booking | null>(null);

  const filtered = filter === 'all' ? bookings : bookings.filter((b) => b.status === filter);

  const updateStatus = (id: string, status: string) =>
    setBookings((prev) => prev.map((b) => b.id === id ? { ...b, status } : b));

  const openEdit = (b: Booking) => {
    setEditBooking(b);
    setEditForm({ ...b });
    setViewBooking(null);
  };

  const saveEdit = () => {
    if (!editForm) return;
    setBookings((prev) => prev.map((b) => b.id === editForm.id ? { ...editForm } : b));
    setEditBooking(null);
    setEditForm(null);
    toast.success('Booking updated!');
  };

  return (
    <div className="flex flex-col gap-6">
      <div>
        <h1 className="font-heading text-2xl font-bold text-white">Bookings</h1>
        <p className="text-sm text-white/45 mt-1">Manage all scheduled strategy calls and client meetings.</p>
      </div>

      {/* View Details Modal */}
      {viewBooking && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-sm">
          <div className="w-full max-w-lg rounded-2xl border border-white/[0.08] bg-[#0e0e20] p-8 shadow-[0_24px_80px_rgba(0,0,0,0.6)]">
            <div className="flex items-center justify-between mb-6">
              <h2 className="font-heading text-xl font-bold text-white">Booking Details</h2>
              <button onClick={() => setViewBooking(null)} className="text-white/40 hover:text-white transition-colors">
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="flex flex-col gap-4">
              <div className="flex items-center gap-4">
                <div className="w-14 h-14 rounded-2xl bg-brand-500/15 border border-brand-500/20 flex items-center justify-center text-brand-400 font-bold text-xl">
                  {viewBooking.name.charAt(0)}
                </div>
                <div>
                  <p className="font-heading font-bold text-white text-lg">{viewBooking.name}</p>
                  <span className={STATUS_STYLES[viewBooking.status]}>{viewBooking.status}</span>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-3">
                {[
                  { icon: Mail, label: 'Email', val: viewBooking.email },
                  { icon: User, label: 'Service', val: viewBooking.service },
                  { icon: Calendar, label: 'Date', val: viewBooking.date },
                  { icon: Clock, label: 'Time', val: viewBooking.time },
                ].map(({ icon: Icon, label, val }) => (
                  <div key={label} className="rounded-xl border border-white/[0.06] bg-white/[0.03] p-3">
                    <p className="text-[10px] text-white/40 mb-1 flex items-center gap-1.5 uppercase tracking-wider">
                      <Icon className="w-3 h-3" /> {label}
                    </p>
                    <p className="text-sm text-white font-medium">{val}</p>
                  </div>
                ))}
              </div>
              {viewBooking.notes && (
                <div className="rounded-xl border border-white/[0.06] bg-white/[0.03] p-3">
                  <p className="text-[10px] text-white/40 mb-1 uppercase tracking-wider">Notes</p>
                  <p className="text-sm text-white/70 italic">&ldquo;{viewBooking.notes}&rdquo;</p>
                </div>
              )}
              <div className="flex gap-3 pt-2">
                <button onClick={() => openEdit(viewBooking)} className="btn-primary flex-1 justify-center py-2.5 text-sm">
                  <Edit3 className="w-4 h-4" /> Edit Booking
                </button>
                <button onClick={() => setViewBooking(null)} className="btn-secondary px-6 py-2.5 text-sm">
                  Close
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Edit Booking Modal */}
      {editBooking && editForm && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-sm">
          <div className="w-full max-w-lg rounded-2xl border border-white/[0.08] bg-[#0e0e20] p-8 shadow-[0_24px_80px_rgba(0,0,0,0.6)]">
            <div className="flex items-center justify-between mb-6">
              <h2 className="font-heading text-xl font-bold text-white">Edit Booking</h2>
              <button onClick={() => setEditBooking(null)} className="text-white/40 hover:text-white transition-colors">
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="flex flex-col gap-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="text-xs text-white/50 mb-1.5 block">Name</label>
                  <input className="form-input h-11 text-sm" value={editForm.name} onChange={e => setEditForm({ ...editForm, name: e.target.value })} />
                </div>
                <div>
                  <label className="text-xs text-white/50 mb-1.5 block">Email</label>
                  <input className="form-input h-11 text-sm" type="email" value={editForm.email} onChange={e => setEditForm({ ...editForm, email: e.target.value })} />
                </div>
                <div>
                  <label className="text-xs text-white/50 mb-1.5 block">Date</label>
                  <input className="form-input h-11 text-sm" type="date" value={editForm.date} onChange={e => setEditForm({ ...editForm, date: e.target.value })} />
                </div>
                <div>
                  <label className="text-xs text-white/50 mb-1.5 block">Time</label>
                  <input className="form-input h-11 text-sm" value={editForm.time} onChange={e => setEditForm({ ...editForm, time: e.target.value })} />
                </div>
              </div>
              <div>
                <label className="text-xs text-white/50 mb-1.5 block">Status</label>
                <select className="form-input h-11 text-sm" value={editForm.status} onChange={e => setEditForm({ ...editForm, status: e.target.value })}>
                  {['confirmed', 'pending', 'cancelled'].map(s => (
                    <option key={s} value={s} className="bg-[#0e0e20] text-white capitalize">{s}</option>
                  ))}
                </select>
              </div>
              <div>
                <label className="text-xs text-white/50 mb-1.5 block">Notes</label>
                <textarea rows={3} className="form-input resize-none text-sm" value={editForm.notes} onChange={e => setEditForm({ ...editForm, notes: e.target.value })} />
              </div>
              <div className="flex gap-3 pt-2 border-t border-white/[0.06]">
                <button onClick={saveEdit} className="btn-primary flex-1 justify-center py-3 text-sm">
                  <Save className="w-4 h-4" /> Save Changes
                </button>
                <button onClick={() => setEditBooking(null)} className="btn-secondary px-6 py-3 text-sm">Cancel</button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Quick stats */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        {[
          { label: 'Total', value: bookings.length, color: 'text-white' },
          { label: 'Confirmed', value: bookings.filter(b => b.status === 'confirmed').length, color: 'text-green-400' },
          { label: 'Pending', value: bookings.filter(b => b.status === 'pending').length, color: 'text-yellow-400' },
          { label: 'Cancelled', value: bookings.filter(b => b.status === 'cancelled').length, color: 'text-red-400' },
        ].map((s) => (
          <div key={s.label} className="glass-card p-5 text-center">
            <p className={`font-heading text-3xl font-bold ${s.color}`}>{s.value}</p>
            <p className="text-xs text-white/40 mt-1">{s.label}</p>
          </div>
        ))}
      </div>

      {/* Filters */}
      <div className="flex gap-2 flex-wrap">
        {['all', 'confirmed', 'pending', 'cancelled'].map((f) => (
          <button key={f} onClick={() => setFilter(f)} className={`filter-btn capitalize text-xs ${filter === f ? 'active' : ''}`}>{f}</button>
        ))}
      </div>

      {/* List */}
      <div className="flex flex-col gap-3">
        {filtered.map((booking) => (
          <div key={booking.id} className="glass-card p-5 flex flex-col sm:flex-row sm:items-center gap-4">
            <div className="w-10 h-10 rounded-xl bg-brand-500/15 border border-brand-500/20 flex items-center justify-center text-brand-400 font-bold text-sm shrink-0">
              {booking.name.charAt(0)}
            </div>
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-3 flex-wrap">
                <p className="font-semibold text-white">{booking.name}</p>
                <span className={STATUS_STYLES[booking.status] ?? 'badge text-[10px]'}>{booking.status}</span>
              </div>
              <div className="flex items-center gap-4 mt-1.5 flex-wrap">
                <span className="flex items-center gap-1.5 text-xs text-white/45"><Mail className="w-3 h-3" />{booking.email}</span>
                <span className="flex items-center gap-1.5 text-xs text-white/45"><Calendar className="w-3 h-3" />{booking.date}</span>
                <span className="flex items-center gap-1.5 text-xs text-white/45"><Clock className="w-3 h-3" />{booking.time}</span>
              </div>
              {booking.notes && <p className="text-xs text-white/35 mt-1.5 italic">&ldquo;{booking.notes}&rdquo;</p>}
            </div>
            <div className="flex items-center gap-2 shrink-0">
              {booking.status === 'pending' && (
                <>
                  <button onClick={() => updateStatus(booking.id, 'confirmed')} className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium text-green-400 bg-green-500/10 hover:bg-green-500/20 transition-all">
                    <CheckCircle className="w-3.5 h-3.5" /> Confirm
                  </button>
                  <button onClick={() => updateStatus(booking.id, 'cancelled')} className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium text-red-400 bg-red-500/10 hover:bg-red-500/20 transition-all">
                    <XCircle className="w-3.5 h-3.5" /> Cancel
                  </button>
                </>
              )}
              <ActionMenu items={[
                { label: 'View details', icon: <ExternalLink className="w-3.5 h-3.5" />, onClick: () => setViewBooking(booking) },
                { label: 'Edit booking', icon: <Edit3 className="w-3.5 h-3.5" />, onClick: () => openEdit(booking) },
                { label: 'Send reminder', icon: <Mail className="w-3.5 h-3.5" />, onClick: () => toast.success(`Reminder sent to ${booking.email}`) },
                {
                  label: booking.status === 'confirmed' ? 'Mark cancelled' : 'Mark confirmed',
                  icon: <CheckCircle className="w-3.5 h-3.5" />,
                  onClick: () => { updateStatus(booking.id, booking.status === 'confirmed' ? 'cancelled' : 'confirmed'); toast.success('Status updated.'); }
                },
                { label: 'Delete booking', icon: <Trash2 className="w-3.5 h-3.5" />, onClick: () => { setBookings(prev => prev.filter(b => b.id !== booking.id)); toast.success('Booking deleted.'); }, danger: true },
              ]} />
            </div>
          </div>
        ))}
        {filtered.length === 0 && <div className="py-16 text-center text-white/30 text-sm">No bookings found.</div>}
      </div>
    </div>
  );
}
