import Link from 'next/link';
import type { Product } from '@/data/products';
import { bs } from '@/lib/whatsapp';
import ProductImage from './ProductImage';

export default function ProductCard({ p }: { p: Product }) {
  // En el catálogo priorizamos la fotografía con modelo; la foto individual
  // de la prenda queda para la primera imagen de la página de detalle.
  const coverImage = p.gallery?.[1] ?? p.image;

  return (
    <Link href={`/producto/${p.slug}`} className="card">
      <div className="frame"><ProductImage src={coverImage} alt={p.name} />
        {(p.isNew || p.oldPrice) && <span className="tag">{p.oldPrice ? 'Oferta' : 'Nuevo'}</span>}</div>
      <h3>{p.name}</h3>
      <p className="price">{bs(p.price)} {p.oldPrice && <s>{bs(p.oldPrice)}</s>}</p>
    </Link>
  );
}
