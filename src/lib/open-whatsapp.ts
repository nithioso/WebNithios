/**
 * Abre WhatsApp con un texto escrito por el visitante SIN ponerlo en el href de un enlace: la «Medición mejorada» de GA4 registra
 * por su cuenta cada clic en enlaces externos con la URL completa (`link_url`), y así nombre, empresa y mensaje llegarían a Google.
 * Llamar dentro del gesto del usuario. Si el navegador bloquea la pestaña nueva, abre en la misma. Lo vigila `verify:analytics`.
 */
export function openWhatsApp(url: string): void {
  const win = window.open(url, '_blank');
  if (win) win.opener = null;
  else window.location.href = url;
}
