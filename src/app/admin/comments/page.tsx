'use client';

import { useState } from 'react';
import { Check, X, Trash2, MessageSquare } from 'lucide-react';
import Image from 'next/image';
import toast from 'react-hot-toast';

const MOCK_COMMENTS = [
  { id: '1', postTitle: '10 Color Grading Techniques', author: 'Jordan M.', email: 'jordan@email.com', avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=60&q=80', content: 'This is exactly the guide I needed. Clear, actionable, and beautifully written. Thank you!', date: '2026-05-12', status: 'approved' },
  { id: '2', postTitle: 'Best Video Editing Software', author: 'Alex K.', email: 'alex.k@email.com', avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=60&q=80', content: 'Great comparison! Would love to see DaVinci Resolve vs Premiere Pro speed test included.', date: '2026-05-11', status: 'pending' },
  { id: '3', postTitle: '10 Color Grading Techniques', author: 'Priya S.', email: 'priya@email.com', avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=60&q=80', content: "Incredible depth here. I've been struggling with color consistency for months and this finally clicked for me.", date: '2026-05-11', status: 'approved' },
  { id: '4', postTitle: 'Social Media Video Strategy', author: 'Spam Bot', email: 'spam@bad.com', avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=60&q=80', content: 'Buy cheap watches at www.spam-link.com !!!', date: '2026-05-10', status: 'pending' },
];

export default function AdminCommentsPage() {
  const [comments, setComments] = useState(MOCK_COMMENTS);
  const [filter, setFilter] = useState('all');

  const filtered = filter === 'all' ? comments : comments.filter((c) => c.status === filter);
  const approve = (id: string) => { setComments((p) => p.map((c) => c.id === id ? { ...c, status: 'approved' } : c)); toast.success('Comment approved.'); };
  const reject = (id: string) => { setComments((p) => p.map((c) => c.id === id ? { ...c, status: 'rejected' } : c)); toast.success('Comment rejected.'); };
  const remove = (id: string) => { setComments((p) => p.filter((c) => c.id !== id)); toast.success('Comment deleted.'); };

  return (
    <div className="flex flex-col gap-6">
      <div>
        <h1 className="font-heading text-2xl font-bold text-white flex items-center gap-2">
          <MessageSquare className="w-6 h-6 text-brand-400" /> Comments Moderation
        </h1>
        <p className="text-sm text-white/45 mt-1">
          {comments.filter(c => c.status === 'pending').length} pending · {comments.filter(c => c.status === 'approved').length} approved
        </p>
      </div>

      <div className="flex gap-2">
        {['all', 'pending', 'approved', 'rejected'].map((f) => (
          <button key={f} onClick={() => setFilter(f)} className={`filter-btn capitalize text-xs ${filter === f ? 'active' : ''}`}>{f}</button>
        ))}
      </div>

      <div className="flex flex-col gap-3">
        {filtered.map((c) => (
          <div key={c.id} className={`glass-card p-5 ${c.status === 'pending' ? 'border-yellow-500/20' : c.status === 'rejected' ? 'opacity-50' : ''}`}>
            <div className="flex items-start gap-4">
              <Image src={c.avatar} alt={c.author} width={40} height={40} className="rounded-full object-cover w-10 h-10 shrink-0" />
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-3 flex-wrap mb-1">
                  <span className="font-semibold text-white text-sm">{c.author}</span>
                  <span className="text-xs text-white/35">{c.email}</span>
                  <span className={c.status === 'approved' ? 'status-published text-[10px]' : c.status === 'pending' ? 'status-pending text-[10px]' : 'badge text-[10px] text-red-400 bg-red-500/15 border-red-500/20'}>{c.status}</span>
                </div>
                <p className="text-xs text-white/40 mb-2">On: <span className="text-brand-400">{c.postTitle}</span> · {c.date}</p>
                <p className="text-sm text-white/65 leading-relaxed">{c.content}</p>
              </div>
              <div className="flex items-center gap-1 shrink-0">
                {c.status === 'pending' && (
                  <>
                    <button onClick={() => approve(c.id)} title="Approve" className="p-2 rounded-lg text-green-400/60 hover:text-green-400 hover:bg-green-500/10 transition-all"><Check className="w-4 h-4" /></button>
                    <button onClick={() => reject(c.id)} title="Reject" className="p-2 rounded-lg text-red-400/60 hover:text-red-400 hover:bg-red-500/10 transition-all"><X className="w-4 h-4" /></button>
                  </>
                )}
                <button onClick={() => remove(c.id)} title="Delete" className="p-2 rounded-lg text-white/20 hover:text-red-400 hover:bg-red-500/10 transition-all"><Trash2 className="w-4 h-4" /></button>
              </div>
            </div>
          </div>
        ))}
        {filtered.length === 0 && <div className="py-16 text-center text-white/30 text-sm">No comments in this category.</div>}
      </div>
    </div>
  );
}
