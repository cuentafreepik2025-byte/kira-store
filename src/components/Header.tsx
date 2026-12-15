'use client';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useState } from 'react';
import { Menu, Search, ShoppingBag, X, Minus, Plus } from 'lucide-react';
import { useCart } from '@/lib/cart';
import { bs, whatsappUrl } from '@/lib/whatsapp';
const nav = [['Mujer', '/catalogo?cat=Mujer'], ['Hombre', '/catalogo?cat=Hombre'], ['Novedades', '/catalogo?cat=Novedades'], ['Colecciones', '/catalogo'], ['Ofertas', '/catalogo?cat=Ofertas']];
export default function Header() {
  const { count, open, setOpen, lines, setQty, remove, subtotal } = useCart();
  const [menu, setMenu] = useState(false);
  const [q, setQ] = useState('');
  const r = useRouter();
  const url = whatsappUrl(lines, subtotal);
  return (
    <>
      <header className="hdr">
        <button className="ico mob" aria-label="Menú" onClick={() => setMenu(!menu)}>{menu ? <X size={20} /> : <Menu size={20} />}</button>
        <Link href="/" className="logo" aria-label="KIRA STORE, inicio"><img src="/assets/kira-logo.png" alt="KIRA STORE" /></Link>
        <nav className={menu ? 'nav show' : 'nav'}>{nav.map(([t, h]) => <Link key={t} href={h} onClick={() => setMenu(false)}>{t}</Link>)}</nav>
        <form className="search" onSubmit={(e) => { e.preventDefault(); r.push(`/catalogo?q=${encodeURIComponent(q)}`); setMenu(false); }}>
          <Search size={16} /><input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Buscar" aria-label="Buscar productos" />
        </form>
        <button className="ico bag" aria-label={`Bolsa, ${count} productos`} onClick={() => setOpen(true)}><ShoppingBag size={20} />{count > 0 && <b>{count}</b>}</button>
      </header>
      <div className={open ? 'veil on' : 'veil'} onClick={() => setOpen(false)} />
      <aside className={open ? 'drawer on' : 'drawer'} aria-hidden={!open}>
        <div className="dh"><h2>Tu bolsa</h2><button className="ico" aria-label="Cerrar" onClick={() => setOpen(false)}><X size={20} /></button></div>
        {lines.length === 0 ? <div className="empty"><p>Tu bolsa está vacía.</p><Link href="/catalogo" className="btn" onClick={() => setOpen(false)}>Ver catálogo</Link></div> : (
          <>
            <ul className="lines">{lines.map((l) => (
              <li key={l.key}><div><strong>{l.name}</strong><small>{l.size ? `Talla ${l.size} · ` : ''}{l.color}</small><span>{bs(l.price)}</span></div>
                <div className="qty"><button aria-label="Menos" onClick={() => setQty(l.key, l.qty - 1)}><Minus size={14} /></button><em>{l.qty}</em><button aria-label="Más" onClick={() => setQty(l.key, l.qty + 1)}><Plus size={14} /></button></div>
                <button className="rm" onClick={() => remove(l.key)}>Quitar</button></li>))}</ul>
            <div className="foot"><p className="sub"><span>Subtotal</span><strong>{bs(subtotal)}</strong></p>
              <small>El importe final y la disponibilidad se confirman por WhatsApp. El pago se coordina después mediante QR.</small>
              {url ? <a className="btn full" href={url} target="_blank" rel="noopener noreferrer">Finalizar pedido por WhatsApp</a> : <button className="btn full" disabled>WhatsApp pendiente de configurar</button>}
              <button className="lnk" onClick={() => setOpen(false)}>Continuar comprando</button></div>
          </>)}
      </aside>
    </>
  );
}
