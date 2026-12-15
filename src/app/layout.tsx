import type { Metadata } from 'next';
import Link from 'next/link';
import './globals.css';
import { CartProvider } from '@/lib/cart';
import Header from '@/components/Header';
export const metadata: Metadata = { title: 'KIRA STORE', description: 'Moda contemporánea en Bolivia. Pedidos por WhatsApp.' };
export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es"><head>
      <link rel="preconnect" href="https://fonts.googleapis.com" /><link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
      <link href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@400;500;600&family=Montserrat:wght@400;500;600&display=swap" rel="stylesheet" />
    </head><body><CartProvider><Header /><main>{children}</main>
      <footer className="ftr"><img src="/assets/kira-logo-light.png" alt="KIRA STORE" />
        <div><Link href="/catalogo?cat=Mujer">Mujer</Link><Link href="/catalogo?cat=Hombre">Hombre</Link><Link href="/catalogo?cat=Ofertas">Ofertas</Link></div>
        <p>Pedidos por WhatsApp · Bolivia · Precios en bolivianos (Bs)</p></footer>
    </CartProvider></body></html>
  );
}
