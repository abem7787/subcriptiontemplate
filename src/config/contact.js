export const WHATSAPP_NUMBER = "13478155674";
export const WHATSAPP_DISPLAY = "+1 (347) 815-5674";

export const DEFAULT_WHATSAPP_MESSAGE =
  "Hello Right Angle Tech, I would like more information about your products and services.";

export function whatsappLink(message = DEFAULT_WHATSAPP_MESSAGE) {
  const base = `https://wa.me/${WHATSAPP_NUMBER}`;
  return message ? `${base}?text=${encodeURIComponent(message)}` : base;
}
