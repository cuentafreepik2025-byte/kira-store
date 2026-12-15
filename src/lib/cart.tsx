'use client';
import { createContext, useContext, useEffect, useState, ReactNode } from 'react';
export type Line = { key: string; slug: string; name: string; price: number; size?: string; color: string; qty: number };
type Ctx = { lines: Line[]; open: boolean; setOpen: (b: boolean) => void; add: (l: Omit<Line, 'key'>) => void; setQty: (k: string, q: number) => void; remove: (k: string) => void; count: number; subtotal: number };
const C = createContext<Ctx | null>(null);
const KEY = 'kira-bag-v1';
export function CartProvider({ children }: { children: ReactNode }) {
  const [lines, setLines] = useState<Line[]>([]);
  const [open, setOpen] = useState(false);
  const [ready, setReady] = useState(false);
  useEffect(() => { try { setLines(JSON.parse(localStorage.getItem(KEY) || '[]')); } catch {} setReady(true); }, []);
  useEffect(() => { if (ready) localStorage.setItem(KEY, JSON.stringify(lines)); }, [lines, ready]);
  const add: Ctx['add'] = (l) => setLines((p) => {
    const key = `${l.slug}|${l.size ?? ''}|${l.color}`;
    return p.some((x) => x.key === key) ? p.map((x) => (x.key === key ? { ...x, qty: x.qty + l.qty } : x)) : [...p, { ...l, key }];
  });
  const setQty = (k: string, q: number) => setLines((p) => (q < 1 ? p.filter((x) => x.key !== k) : p.map((x) => (x.key === k ? { ...x, qty: Math.min(q, 20) } : x))));
  const remove = (k: string) => setLines((p) => p.filter((x) => x.key !== k));
  const count = lines.reduce((a, l) => a + l.qty, 0);
  const subtotal = lines.reduce((a, l) => a + l.qty * l.price, 0);
  return <C.Provider value={{ lines, open, setOpen, add, setQty, remove, count, subtotal }}>{children}</C.Provider>;
}
export const useCart = () => { const c = useContext(C); if (!c) throw new Error('CartProvider ausente'); return c; };
