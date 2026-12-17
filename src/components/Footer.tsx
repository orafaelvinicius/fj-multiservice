import company from '../config/company.json';
import { buildTelUrl, buildWhatsAppUrl } from '../lib/whatsapp';

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-brand-navy-deep text-on-brand-navy-deep border-t border-on-brand-navy/10">
      <div className="max-w-6xl mx-auto px-page-margin py-section-sm">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter-xl pb-gutter-xl border-b border-on-brand-navy/15">
          <div className="flex flex-col gap-gutter-sm">
            <div className="flex items-center gap-gutter-sm">
              <img
                src="/images/logo-fj.png"
                alt={`Logo ${company.brandName}`}
                className="w-10 h-10 rounded-full object-cover shrink-0 bg-brand-navy"
              />
              <div>
                <p className="font-headline text-title-md text-on-brand-navy">{company.brandName}</p>
                <p className="font-label text-label-sm text-dark-secondary">
                  {company.legalSubtitle}
                </p>
              </div>
            </div>
            <p className="font-body text-body-md text-on-brand-navy/80 max-w-xs">
              {company.tagline}
            </p>
          </div>

          <div className="flex flex-col gap-gutter-sm">
            <h3 className="font-label text-label-lg text-on-brand-navy">Links Rápidos</h3>
            <ul className="flex flex-col gap-2">
              <li>
                <a
                  href="#servicos"
                  className="font-body text-body-md text-on-brand-navy/80 hover:text-electric-amber transition-colors duration-state-change"
                >
                  Serviços de Refrigeração e Elétrica
                </a>
              </li>
              <li>
                <a
                  href="#diferenciais"
                  className="font-body text-body-md text-on-brand-navy/80 hover:text-electric-amber transition-colors duration-state-change"
                >
                  Nossos Diferenciais
                </a>
              </li>
              <li>
                <a
                  href="#como-funciona"
                  className="font-body text-body-md text-on-brand-navy/80 hover:text-electric-amber transition-colors duration-state-change"
                >
                  Como Funciona
                </a>
              </li>
              <li>
                <a
                  href="#cobertura"
                  className="font-body text-body-md text-on-brand-navy/80 hover:text-electric-amber transition-colors duration-state-change"
                >
                  Área de Cobertura e Horários
                </a>
              </li>
              <li>
                <a
                  href="#contato"
                  className="font-body text-body-md text-on-brand-navy/80 hover:text-electric-amber transition-colors duration-state-change"
                >
                  Pedir Orçamento
                </a>
              </li>
            </ul>
          </div>

          <div className="flex flex-col gap-gutter-sm">
            <h3 className="font-label text-label-lg text-on-brand-navy">Contatos</h3>
            <ul className="flex flex-col gap-2 font-body text-body-md text-on-brand-navy/80">
              <li className="font-mono text-mono-md tabular-nums">
                <a
                  href={buildWhatsAppUrl(company.whatsappMessages.default)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-electric-amber transition-colors duration-state-change"
                >
                  WhatsApp: {company.contact.whatsappDisplay}
                </a>
              </li>
              <li className="font-mono text-mono-md tabular-nums">
                <a
                  href={buildTelUrl(company.contact.phoneDisplay)}
                  className="hover:text-electric-amber transition-colors duration-state-change"
                >
                  Telefone: {company.contact.phoneDisplay}
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${company.contact.email}`}
                  className="hover:text-electric-amber transition-colors duration-state-change"
                >
                  {company.contact.email}
                </a>
              </li>
              <li>
                <a
                  href={company.contact.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-electric-amber transition-colors duration-state-change"
                >
                  {company.contact.instagramHandle} • {company.location.serviceAreaSummary}
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-gutter-lg flex flex-col sm:flex-row items-center justify-between gap-gutter-sm text-on-brand-navy/70 font-body text-label-sm">
          <p>
            © {currentYear} {company.brandName} — {company.legalSubtitle}. Todos os direitos
            reservados.
          </p>
          <p>Atendimento residencial e industrial com garantia.</p>
        </div>
      </div>
    </footer>
  );
}
