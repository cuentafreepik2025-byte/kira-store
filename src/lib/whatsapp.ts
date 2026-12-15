import type { Line } from './cart';

export const WHATSAPP_NUMBER = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || '';
export const bs = (n: number) => `Bs ${n.toLocaleString('es-BO')}`;

export function buildMessage(lines: Line[], subtotal: number) {
  const items = lines.map((line, index) => {
    const total = line.price * line.qty;
    return [
      `${index + 1}. *${line.name}*`,
      line.size ? `   Talla: ${line.size}` : null,
      `   Color: ${line.color}`,
      `   Cantidad: ${line.qty}`,
      `   Precio unitario: ${bs(line.price)}`,
      `   Importe: *${bs(total)}*`,
    ].filter(Boolean).join('\n');
  }).join('\n\n');

  return [
    'Hola, KIRA STORE. Quiero realizar este pedido:',
    '',
    '*RESUMEN DEL PEDIDO*',
    '',
    items,
    '',
    `*TOTAL DEL PEDIDO: ${bs(subtotal)}*`,
    '',
    'Por favor, confirmen disponibilidad y el importe final. Luego coordinamos el pago por QR y la entrega.',
  ].join('\n');
}

export const whatsappUrl = (lines: Line[], subtotal: number) =>
  WHATSAPP_NUMBER
    ? `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(buildMessage(lines, subtotal))}`
    : '';
