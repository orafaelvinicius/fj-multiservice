import { BadgeCheck, FileText, Phone, ShieldCheck, Zap } from 'lucide-react';
import company from '../config/company.json';
import { buildTelUrl, buildWhatsAppUrl } from '../lib/whatsapp';
import { WhatsAppIcon } from './WhatsAppIcon';

export function Hero() {
  return (
    <section id="inicio" className="relative bg-brand-navy text-on-brand-navy overflow-hidden">
      <img
        src="/images/hero-bg.png"
        alt=""
        aria-hidden="true"
        className="absolute inset-0 w-full h-full object-cover opacity-25"
      />
      <div
        className="absolute inset-0 bg-gradient-to-b from-brand-navy/95 via-brand-navy/90 to-brand-navy-deep/95"
        aria-hidden="true"
      />

      <div className="relative max-w-6xl mx-auto px-page-margin py-section-sm md:py-section-lg">
        <div className="max-w-2xl flex flex-col gap-gutter-lg">
          <div className="inline-flex self-start items-center gap-2 px-3 py-1.5 rounded-full bg-brand-navy-deep border border-cooling-cyan/40">
            <BadgeCheck className="w-4 h-4 text-cooling-cyan shrink-0" aria-hidden="true" />
            <span className="font-label text-label-sm text-on-brand-navy">
              Atendimento Residencial e Industrial
            </span>
          </div>

          <h1 className="font-headline text-display-lg-mobile md:text-display-lg text-on-brand-navy text-balance">
            Soluções seguras e ágeis em Refrigeração e Elétrica
          </h1>

          <p className="font-body text-body-lg text-on-brand-navy/90 text-pretty max-w-prose">
            Resolvemos emergências, manutenções e instalações para sua casa, comércio ou indústria com
            serviço técnico confiável, orçamento transparente antes da execução e garantia real.
          </p>

          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-gutter-md pt-1">
            <a
              href={buildWhatsAppUrl(company.whatsappMessages.default)}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-gutter-sm min-h-[52px] px-gutter-lg py-3.5 rounded bg-electric-amber text-on-electric-amber font-label text-label-lg shadow-md hover:opacity-95 active:scale-[0.99] transition-transform duration-state-change"
            >
              <WhatsAppIcon className="w-5 h-5 shrink-0" />
              <span>Chamar no WhatsApp</span>
            </a>

            <a
              href={buildTelUrl(company.contact.whatsappDisplay)}
              className="inline-flex items-center justify-center gap-gutter-sm min-h-[52px] px-gutter-lg py-3.5 rounded border border-on-brand-navy/30 bg-brand-navy-deep/80 text-on-brand-navy font-label text-label-lg hover:bg-brand-navy-deep transition-colors duration-state-change"
            >
              <Phone className="w-5 h-5 shrink-0" aria-hidden="true" />
              <span>Ligar Agora</span>
            </a>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-gutter-md pt-gutter-md border-t border-on-brand-navy/15">
            <div className="flex items-center gap-2.5">
              <Zap className="w-5 h-5 text-electric-amber shrink-0" aria-hidden="true" />
              <span className="font-label text-label-md text-on-brand-navy">Atendimento Ágil</span>
            </div>
            <div className="flex items-center gap-2.5">
              <FileText className="w-5 h-5 text-cooling-cyan shrink-0" aria-hidden="true" />
              <span className="font-label text-label-md text-on-brand-navy">Orçamento Claro</span>
            </div>
            <div className="flex items-center gap-2.5">
              <ShieldCheck className="w-5 h-5 text-electric-amber shrink-0" aria-hidden="true" />
              <span className="font-label text-label-md text-on-brand-navy">Serviço com Garantia</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
