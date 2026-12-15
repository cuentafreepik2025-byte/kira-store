import { notFound } from 'next/navigation';
import { products } from '@/data/products';
import { bs } from '@/lib/whatsapp';
import ProductImage from '@/components/ProductImage';
import Buy from '@/components/Buy';
export const generateStaticParams = () => products.map((p) => ({ slug: p.slug }));
export default function Page({ params }: { params: { slug: string } }) {
  const p = products.find((x) => x.slug === params.slug);
  if (!p) notFound();
  const imgs = p.gallery?.length ? p.gallery : [p.image, undefined];
  return (
    <section className="pdp"><div className="gal">{imgs.map((s, i) => <div className="frame" key={i}><ProductImage src={s} alt={`${p.name}, foto ${i + 1}`} /></div>)}</div>
      <div className="info"><h1>{p.name}</h1><p className="price big">{bs(p.price)} {p.oldPrice && <s>{bs(p.oldPrice)}</s>}</p>
        <p>{p.description}</p><Buy p={p} />
        <details><summary>Compra y entrega</summary><p>Confirmamos disponibilidad e importe final por WhatsApp. El pago se coordina por QR y la entrega se acuerda contigo.</p></details></div></section>
  );
}
