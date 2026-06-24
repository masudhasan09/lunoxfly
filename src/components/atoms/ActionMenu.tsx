'use client';

import { useState, useRef, useEffect } from 'react';
import { createPortal } from 'react-dom';
import { MoreHorizontal } from 'lucide-react';

export interface ActionMenuItem {
  label: string;
  icon: React.ReactNode;
  onClick: () => void;
  danger?: boolean;
}

interface ActionMenuProps {
  items: ActionMenuItem[];
}

const MENU_WIDTH = 192;

export default function ActionMenu({ items }: ActionMenuProps) {
  const [open, setOpen] = useState(false);
  const [pos, setPos] = useState<{ top: number; left: number } | null>(null);
  const btnRef = useRef<HTMLButtonElement>(null);
  const [mounted, setMounted] = useState(false);

  useEffect(() => { setMounted(true); }, []);

  const openMenu = () => {
    if (!btnRef.current) return;
    const rect = btnRef.current.getBoundingClientRect();
    const menuHeight = items.length * 44 + 12;

    // Align right edge of dropdown to right edge of button
    let left = rect.right - MENU_WIDTH;
    if (left < 8) left = 8;
    if (left + MENU_WIDTH > window.innerWidth - 8) left = window.innerWidth - MENU_WIDTH - 8;

    // Position below by default; flip above if near viewport bottom
    let top = rect.bottom + 6;
    if (top + menuHeight > window.innerHeight - 8) {
      top = rect.top - menuHeight - 6;
    }

    setPos({ top, left });
    setOpen(true);
  };

  const closeMenu = () => {
    setOpen(false);
    setPos(null);
  };

  // Close on scroll or resize
  useEffect(() => {
    if (!open) return;
    const close = () => closeMenu();
    window.addEventListener('scroll', close, true);
    window.addEventListener('resize', close);
    return () => {
      window.removeEventListener('scroll', close, true);
      window.removeEventListener('resize', close);
    };
  }, [open]);

  const dropdown =
    open && pos ? (
      <>
        {/* Invisible full-screen backdrop catches outside clicks */}
        <div
          style={{ position: 'fixed', inset: 0, zIndex: 9998 }}
          onClick={closeMenu}
        />
        {/* Dropdown — rendered in <body> portal, bypasses all backdrop-filter/transform ancestors */}
        <div
          style={{
            position: 'fixed',
            top: pos.top,
            left: pos.left,
            width: MENU_WIDTH,
            zIndex: 9999,
            borderRadius: 12,
            border: '1px solid rgba(255,255,255,0.10)',
            background: '#0e0e20',
            boxShadow: '0 16px 48px rgba(0,0,0,0.7)',
            padding: '6px',
            overflow: 'hidden',
          }}
        >
          {items.map((item, i) => (
            <button
              key={i}
              onClick={() => { item.onClick(); closeMenu(); }}
              style={{
                width: '100%',
                display: 'flex',
                alignItems: 'center',
                gap: 10,
                padding: '10px 12px',
                borderRadius: 8,
                fontSize: 14,
                textAlign: 'left',
                background: 'transparent',
                border: 'none',
                cursor: 'pointer',
                color: item.danger ? '#f87171' : 'rgba(255,255,255,0.80)',
                transition: 'background 0.15s, color 0.15s',
              }}
              onMouseEnter={e => {
                (e.currentTarget as HTMLButtonElement).style.background = item.danger
                  ? 'rgba(239,68,68,0.12)'
                  : 'rgba(255,255,255,0.07)';
                if (!item.danger) (e.currentTarget as HTMLButtonElement).style.color = '#fff';
              }}
              onMouseLeave={e => {
                (e.currentTarget as HTMLButtonElement).style.background = 'transparent';
                (e.currentTarget as HTMLButtonElement).style.color = item.danger ? '#f87171' : 'rgba(255,255,255,0.80)';
              }}
            >
              <span style={{ width: 16, height: 16, display: 'flex', alignItems: 'center', justifyContent: 'center', opacity: 0.7, flexShrink: 0 }}>
                {item.icon}
              </span>
              {item.label}
            </button>
          ))}
        </div>
      </>
    ) : null;

  return (
    <>
      <button
        ref={btnRef}
        onClick={() => (open ? closeMenu() : openMenu())}
        className="p-2 rounded-lg text-white/40 hover:text-white hover:bg-white/[0.06] transition-all"
        aria-label="More actions"
      >
        <MoreHorizontal className="w-4 h-4" />
      </button>

      {/* Portal renders dropdown OUTSIDE the component tree — escapes backdrop-filter containment */}
      {mounted && createPortal(dropdown, document.body)}
    </>
  );
}
