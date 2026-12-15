'use client';
import { useState } from 'react';
import { Check } from 'lucide-react';
import type { Product } from '@/data/products';
import { useCart } from '@/lib/cart';
export default function Buy({ p }: { p: Product }) {
  const { add, setOpen } = useCart();
  const [size, setSize] = useState('');
  const [color, setColor] = useState(p.colors[0]);
  const [qty, setQty] = useState(1);
  const [err, setErr] = useState(false);
  const [done, setDone] = useState(false);
  const go = () => {
    if (!size) { setErr(true); return; }
    add({ slug: p.slug, name: p.name, price: p.price, size, color, qty });
    setErr(false); setDone(true); setOpen(true); setTimeout(() => setDone(false), 1800);
  };
  return (
    <div className="buy">
      <p className="lbl">Color: {color}</p>
      <div className="opts">{p.colors.map((c) => <button key={c} className={c === color ? 'on' : ''} onClick={() => setColor(c)}>{c}</button>)}</div>
      <p className="lbl">Talla</p>
      <div className="opts">{p.sizes.map((s) => <button key={s} className={s === size ? 'on' : ''} onClick={() => { setSize(s); setErr(false); }}>{s}</button>)}</div>
      {err && <p className="err" role="alert">Elige una talla para continuar.</p>}
      <p className="lbl">Cantidad</p>
      <div className="qty big"><button aria-label="Menos" onClick={() => setQty(Math.max(1, qty - 1))}>−</button><em>{qty}</em><button aria-label="Más" onClick={() => setQty(Math.min(20, qty + 1))}>+</button></div>
      <button className="btn full" onClick={go}>{done ? <><Check size={16} /> Agregado</> : 'Agregar a la bolsa'}</button>
      <p className="note">La disponibilidad se confirma manualmente por WhatsApp antes de coordinar el pago y la entrega.</p>
    </div>
  );
}
