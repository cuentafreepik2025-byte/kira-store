import Link from 'next/link';
import { products } from '@/data/products';
import ProductCard from '@/components/ProductCard';
export default function Home() {
  return (
    <>
      <section className="hero"><div><h1>Moda que se queda contigo</h1><p>Prendas esenciales de corte limpio, pensadas para el día a día.</p>
        <div className="row"><Link className="btn light" href="/catalogo?cat=Mujer">Ver mujer</Link><Link className="btn ghost" href="/catalogo?cat=Hombre">Ver hombre</Link></div></div></section>
      <section className="sec"><h2>Colecciones</h2><div className="cols">
        {[['Mujer', 'Mujer'], ['Hombre', 'Hombre'], ['Novedades', 'Novedades']].map(([t, c]) => <Link key={t} href={`/catalogo?cat=${c}`} className="col"><span>{t}</span></Link>)}</div></section>
      <section className="sec"><h2>Destacados</h2><div className="grid">{products.slice(0, 4).map((p) => <ProductCard key={p.slug} p={p} />)}</div></section>
      <section className="sec"><h2>Novedades</h2><div className="grid">{products.filter((p) => p.isNew).map((p) => <ProductCard key={p.slug} p={p} />)}</div></section>
      <section className="camp"><h2>Hecha para repetirse</h2><p>Siluetas simples que combinan entre sí.</p><Link className="btn light" href="/catalogo">Explorar catálogo</Link></section>
      <section className="ben"><div><strong>Pedido por WhatsApp</strong><p>Armas tu bolsa y nos escribes con el pedido listo.</p></div><div><strong>Disponibilidad confirmada</strong><p>Verificamos stock e importe antes de cobrar.</p></div><div><strong>Pago por QR</strong><p>Coordinamos el pago contigo después de confirmar.</p></div></section>
    </>
  );
}
