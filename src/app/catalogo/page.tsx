'use client';
import { Suspense, useMemo, useState } from 'react';
import { useSearchParams } from 'next/navigation';
import { products } from '@/data/products';
import ProductCard from '@/components/ProductCard';
const cats = ['Todo', 'Mujer', 'Hombre', 'Novedades', 'Ofertas'];
function Catalog() {
  const sp = useSearchParams();
  const [cat, setCat] = useState(sp.get('cat') && cats.includes(sp.get('cat')!) ? sp.get('cat')! : 'Todo');
  const [sort, setSort] = useState('rel');
  const q = (sp.get('q') || '').toLowerCase().trim();
  const list = useMemo(() => {
    let l = products.filter((p) => (cat === 'Todo' || p.category === cat || (cat === 'Novedades' && p.isNew) || (cat === 'Ofertas' && p.oldPrice)) && (!q || `${p.name} ${p.category}`.toLowerCase().includes(q)));
    if (sort === 'asc') l = [...l].sort((a, b) => a.price - b.price);
    if (sort === 'desc') l = [...l].sort((a, b) => b.price - a.price);
    return l;
  }, [cat, sort, q]);
  return (
    <section className="sec"><h1 className="ttl">Catálogo</h1>
      <div className="bar"><div className="opts">{cats.map((c) => <button key={c} className={c === cat ? 'on' : ''} onClick={() => setCat(c)}>{c}</button>)}</div>
        <select value={sort} onChange={(e) => setSort(e.target.value)} aria-label="Ordenar"><option value="rel">Destacados</option><option value="asc">Menor precio</option><option value="desc">Mayor precio</option></select></div>
      {q && <p className="note">Resultados para “{q}”</p>}
      {list.length ? <div className="grid">{list.map((p) => <ProductCard key={p.slug} p={p} />)}</div> : <p className="note">No encontramos productos. Prueba con otra búsqueda o categoría.</p>}
    </section>
  );
}
export default function Page() { return <Suspense fallback={null}><Catalog /></Suspense>; }
