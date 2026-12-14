/**
 * Constrói o link oficial de WhatsApp com o sufixo dinâmico da palavra-chave contextual.
 */
export const WHATSAPP_PHONE = "5562982658713";
export const WHATSAPP_DISPLAY = "+55 62 98265-8713";

export const CHECKOUT_URL =
  "https://cliente.connectword.online/assinar?codigo=PROMO35-M4Z8Q3&ref=gabriel&site=iptvsemestral";

export function whatsappUrl(keyword: string = "IPTV Semestral"): string {
  const message = `Olá! Gostaria de saber mais sobre o ${keyword}`;
  return `https://api.whatsapp.com/send?phone=${WHATSAPP_PHONE}&text=${encodeURIComponent(message)}`;
}
