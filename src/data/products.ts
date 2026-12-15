// DATOS DE DEMOSTRACIÓN: nombres, precios, tallas y fotos son provisionales.
export type Product = {
  slug: string; name: string; category: 'Mujer' | 'Hombre'; price: number; oldPrice?: number;
  isNew?: boolean; description: string; sizes: string[]; colors: string[]; image?: string; gallery?: string[];
};
export const products: Product[] = [
  { slug: 'blazer-estructurado', name: 'Blazer estructurado', category: 'Mujer', price: 420, isNew: true, description: 'Corte recto con hombros definidos. Producto de demostración.', sizes: ['S', 'M', 'L'], colors: ['Negro', 'Carbón'] },
  { slug: 'jean-recto-alto', name: 'Jean recto tiro alto', category: 'Mujer', price: 290, oldPrice: 340, description: 'Denim rígido de pierna recta. Producto de demostración.', sizes: ['36', '38', '40', '42'], colors: ['Negro', 'Gris'] },
  { slug: 'camisa-oversize', name: 'Camisa oversize', category: 'Mujer', price: 210, isNew: true, description: 'Algodón liviano de caída amplia. Producto de demostración.', sizes: ['S', 'M', 'L'], colors: ['Blanco', 'Negro'] },
  { slug: 'camisa-lino', name: 'Camisa de lino', category: 'Hombre', price: 240, description: 'Lino lavado, cuello clásico. Producto de demostración.', sizes: ['M', 'L', 'XL'], colors: ['Marfil', 'Negro'] },
  { slug: 'pantalon-sastre', name: 'Pantalón sastre', category: 'Hombre', price: 360, oldPrice: 420, description: 'Línea limpia y pinzas suaves. Producto de demostración.', sizes: ['30', '32', '34', '36'], colors: ['Carbón', 'Negro'] },
  { slug: 'polera-esencial', name: 'Polera esencial', category: 'Hombre', price: 120, isNew: true, description: 'Algodón peinado de peso medio. Producto de demostración.', sizes: ['S', 'M', 'L', 'XL'], colors: ['Negro', 'Blanco', 'Gris'] },
];
