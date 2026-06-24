'use client';

import { useState, useEffect } from 'react';
import { Mail, Trash2, Eye, EyeOff, Loader2, Inbox, RefreshCw } from 'lucide-react';
import toast from 'react-hot-toast';

interface Message {
  id: string;
  name: string;
  email: string;
  subject: string;
  message: string;
  read: boolean;
  createdAt: string;
}

export default function AdminMessagesPage() {
  const [messages, setMessages] = useState<Message[]>([]);
  const [loading, setLoading] = useState(true);
  const [selected, setSelected] = useState<Message | null>(null);

  const load = async () => {
    setLoading(true);
    try {
      const res = await fetch('/api/contact');
      const data = await res.json();
      setMessages(Array.isArray(data) ? data : []);
    } catch {
      toast.error('Failed to load messages');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { load(); }, []);

  const markRead = async (msg: Message) => {
    if (msg.read) return;
    await fetch(`/api/contact/${msg.id}`, { method: 'PATCH' });
    setMessages((prev) => prev.map((m) => m.id === msg.id ? { ...m, read: true } : m));
    if (selected?.id === msg.id) setSelected({ ...msg, read: true });
  };

  const deleteMsg = async (id: string) => {
    if (!confirm('Delete this message?')) return;
    await fetch(`/api/contact/${id}`, { method: 'DELETE' });
    setMessages((prev) => prev.filter((m) => m.id !== id));
    if (selected?.id === id) setSelected(null);
    toast.success('Message deleted');
  };

  const openMsg = (msg: Message) => {
    setSelected(msg);
    markRead(msg);
  };

  const unread = messages.filter((m) => !m.read).length;

  return (
    <div className="flex flex-col gap-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="font-heading text-2xl font-bold text-white flex items-center gap-2">
            <Mail className="w-5 h-5 text-brand-400" /> Messages
            {unread > 0 && (
              <span className="ml-1 px-2 py-0.5 rounded-full bg-brand-500 text-white text-xs font-bold">{unread}</span>
            )}
          </h1>
          <p className="text-sm text-white/45 mt-1">Customer inquiries from the contact form.</p>
        </div>
        <button onClick={load} className="btn-secondary py-2 px-4 text-sm flex items-center gap-2">
          <RefreshCw className="w-3.5 h-3.5" /> Refresh
        </button>
      </div>

      {loading ? (
        <div className="flex items-center justify-center py-32">
          <Loader2 className="w-6 h-6 text-brand-400 animate-spin" />
        </div>
      ) : messages.length === 0 ? (
        <div className="glass-card p-16 flex flex-col items-center gap-3">
          <Inbox className="w-10 h-10 text-white/20" />
          <p className="text-white/40 text-sm">No messages yet</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-[380px_1fr] gap-6 items-start">
          {/* Message list */}
          <div className="glass-card overflow-hidden">
            {messages.map((msg, i) => (
              <button
                key={msg.id}
                onClick={() => openMsg(msg)}
                className={`w-full text-left px-5 py-4 transition-all duration-150 border-b border-white/[0.05] last:border-0 flex gap-3 items-start ${
                  selected?.id === msg.id ? 'bg-brand-500/10' : 'hover:bg-white/[0.03]'
                }`}
              >
                {/* Unread dot */}
                <div className={`w-2 h-2 rounded-full mt-2 shrink-0 ${msg.read ? 'bg-transparent' : 'bg-brand-400'}`} />
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between gap-2">
                    <p className={`text-sm truncate ${msg.read ? 'text-white/70' : 'text-white font-semibold'}`}>{msg.name}</p>
                    <span className="text-[10px] text-white/30 shrink-0">
                      {new Date(msg.createdAt).toLocaleDateString()}
                    </span>
                  </div>
                  <p className={`text-xs truncate mt-0.5 ${msg.read ? 'text-white/40' : 'text-white/70'}`}>{msg.subject}</p>
                  <p className="text-xs text-white/30 truncate mt-0.5">{msg.message}</p>
                </div>
              </button>
            ))}
          </div>

          {/* Detail view */}
          {selected ? (
            <div className="glass-card p-7 flex flex-col gap-5">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <h2 className="font-heading text-lg font-bold text-white">{selected.subject}</h2>
                  <p className="text-sm text-white/50 mt-1">
                    From <span className="text-white/80">{selected.name}</span>{' '}
                    &lt;<a href={`mailto:${selected.email}`} className="text-brand-400 hover:underline">{selected.email}</a>&gt;
                  </p>
                  <p className="text-xs text-white/30 mt-1">
                    {new Date(selected.createdAt).toLocaleString()}
                  </p>
                </div>
                <div className="flex items-center gap-2 shrink-0">
                  <a
                    href={`mailto:${selected.email}?subject=Re: ${encodeURIComponent(selected.subject)}`}
                    className="btn-primary py-2 px-4 text-xs"
                  >
                    Reply via Email
                  </a>
                  <button
                    onClick={() => deleteMsg(selected.id)}
                    className="w-9 h-9 rounded-xl bg-red-500/10 border border-red-500/20 flex items-center justify-center text-red-400 hover:bg-red-500/20 transition-all"
                    title="Delete"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>

              <div className="section-divider" />

              <p className="text-sm text-white/75 leading-relaxed whitespace-pre-wrap">{selected.message}</p>
            </div>
          ) : (
            <div className="glass-card p-16 flex flex-col items-center gap-3">
              <Mail className="w-10 h-10 text-white/20" />
              <p className="text-white/40 text-sm">Select a message to read</p>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
