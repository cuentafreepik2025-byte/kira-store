import type { Line } from './cart';
export const WHATSAPP_NUMBER = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || '';
export const bs = (n: number) => `Bs ${n.toLocaleString('es-BO')}`;
export function buildMessage(lines: Line[], subtotal: number) {
  const items = lines.map((l, i) => [`${i + 1}. ${l.name}`, l.size ? `   Talla: ${l.size}` : null, `   Color: ${l.color}`, `   Cantidad: ${l.qty}`, `   Precio: ${bs(l.price)}`].filter(Boolean).join('\n')).join('\n\n');
  return `Hola, KIRA STORE. Quiero realizar el siguiente pedido:\n\nPRODUCTOS:\n\n${items}\n\nSUBTOTAL: ${bs(subtotal)}\n\nQuisiera confirmar disponibilidad y coordinar el pago y la entrega.`;
}
export const whatsappUrl = (lines: Line[], subtotal: number) =>
  WHATSAPP_NUMBER ? `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(buildMessage(lines, subtotal))}` : '';
