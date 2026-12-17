import company from '../config/company.json';

/**
 * Remove qualquer caractere que não seja dígito de um número de telefone.
 */
export function sanitizeDigits(value: string): string {
  return value.replace(/\D/g, '');
}

/**
 * Gera a URL oficial do WhatsApp (`https://wa.me/...`) usando o número
 * configurado em `src/config/company.json` e codificando a mensagem.
 */
export function buildWhatsAppUrl(message?: string): string {
  const digits = sanitizeDigits(company.contact.whatsappDigits);
  const text = (message ?? company.whatsappMessages.default).trim();
  if (!text) {
    return `https://wa.me/${digits}`;
  }
  return `https://wa.me/${digits}?text=${encodeURIComponent(text)}`;
}

/**
 * Gera um link `tel:` válido com DDI +55 quando aplicável.
 */
export function buildTelUrl(phoneDisplay?: string): string {
  const raw = sanitizeDigits(phoneDisplay ?? company.contact.phoneDisplay);
  if (!raw) {
    const wa = sanitizeDigits(company.contact.whatsappDigits);
    return `tel:+${wa}`;
  }
  const withCountry = raw.startsWith('55') && raw.length >= 12 ? raw : `55${raw}`;
  return `tel:+${withCountry}`;
}
