import company from '../config/company.json';
import { buildWhatsAppUrl } from '../lib/whatsapp';
import { WhatsAppIcon } from './WhatsAppIcon';

export function FloatingWhatsApp() {
  return (
    <a
      href={buildWhatsAppUrl(company.whatsappMessages.default)}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chamar no WhatsApp"
      className="fixed bottom-5 right-5 z-50 inline-flex items-center gap-2 h-14 px-4 rounded-full bg-whatsapp text-on-whatsapp shadow-lg hover:scale-105 active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-electric-amber transition-transform duration-state-change"
    >
      <WhatsAppIcon className="w-6 h-6 shrink-0" />
      <span className="hidden sm:inline font-label text-label-md">WhatsApp</span>
    </a>
  );
}
