import { Building2, Clock, Home, MapPin } from 'lucide-react';
import company from '../config/company.json';
import { buildWhatsAppUrl } from '../lib/whatsapp';
import { WhatsAppIcon } from './WhatsAppIcon';

export function CoverageAndHours() {
  return (
    <section
      id="cobertura"
      className="py-section-sm md:py-section-lg bg-light-surface-container-low border-t border-light-outline-variant/60"
    >
      <div className="max-w-6xl mx-auto px-page-margin flex flex-col gap-gutter-xl">
        <div className="max-w-2xl flex flex-col gap-gutter-sm">
          <h2 className="font-headline text-headline-md md:text-headline-lg text-light-on-surface text-balance">
            Área de Cobertura e Horários
          </h2>
          <p className="font-body text-body-lg text-light-on-surface-variant text-pretty">
            Atendimento técnico móvel em {company.location.city} ({company.location.state}) —{' '}
            {company.location.serviceAreaSummary}.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-gutter-lg items-stretch">
          <article className="h-full bg-light-surface-container-lowest border border-light-outline-variant rounded-md p-gutter-lg flex flex-col justify-between gap-gutter-md">
            <div className="flex flex-col gap-gutter-sm">
              <div className="flex items-center gap-2.5">
                <div className="w-10 h-10 rounded bg-cooling-soft text-on-cooling-soft flex items-center justify-center shrink-0">
                  <Home className="w-5 h-5" aria-hidden="true" />
                </div>
                <h3 className="font-title text-title-md text-light-on-surface">
                  Regiões Residenciais
                </h3>
              </div>
              <p className="font-body text-body-md text-light-on-surface-variant">
                {company.location.address}
              </p>
              <ul className="flex flex-wrap gap-2 pt-1">
                {company.location.neighborhoods.map((neighborhood) => (
                  <li
                    key={neighborhood}
                    className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-light-surface-container-low border border-light-outline-variant/80 font-label text-label-sm text-light-on-surface"
                  >
                    <MapPin className="w-3.5 h-3.5 text-light-secondary shrink-0" aria-hidden="true" />
                    <span>{neighborhood}</span>
                  </li>
                ))}
              </ul>
            </div>

            <a
              href={buildWhatsAppUrl(company.whatsappMessages.residential)}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 min-h-[44px] px-4 py-2.5 rounded bg-light-secondary text-light-on-secondary font-label text-label-md hover:opacity-95 transition-opacity duration-state-change"
            >
              <WhatsAppIcon className="w-4 h-4 shrink-0" />
              <span>Atendimento Residencial</span>
            </a>
          </article>

          <article className="h-full bg-light-surface-container-lowest border border-light-outline-variant rounded-md p-gutter-lg flex flex-col justify-between gap-gutter-md">
            <div className="flex flex-col gap-gutter-sm">
              <div className="flex items-center gap-2.5">
                <div className="w-10 h-10 rounded bg-electric-soft text-on-electric-soft flex items-center justify-center shrink-0">
                  <Building2 className="w-5 h-5" aria-hidden="true" />
                </div>
                <h3 className="font-title text-title-md text-light-on-surface">
                  Áreas Industriais &amp; Comerciais
                </h3>
              </div>
              <p className="font-body text-body-md text-light-on-surface-variant">
                Equipes preparadas para galpões, comércios, clínicas e plantas industriais.
              </p>
              <ul className="flex flex-col gap-2 pt-1">
                {company.location.industrialAreas.map((area) => (
                  <li
                    key={area}
                    className="flex items-center gap-2 font-body text-body-md text-light-on-surface"
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-electric-amber shrink-0" aria-hidden="true" />
                    <span>{area}</span>
                  </li>
                ))}
              </ul>
            </div>

            <a
              href={buildWhatsAppUrl(company.whatsappMessages.industrial)}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 min-h-[44px] px-4 py-2.5 rounded bg-electric-amber text-on-electric-amber font-label text-label-md hover:opacity-95 transition-opacity duration-state-change"
            >
              <WhatsAppIcon className="w-4 h-4 shrink-0" />
              <span>Atendimento Industrial</span>
            </a>
          </article>

          <article className="h-full bg-brand-navy text-on-brand-navy rounded-md p-gutter-lg flex flex-col justify-between gap-gutter-md">
            <div className="flex flex-col gap-gutter-md">
              <div className="flex items-center gap-2.5">
                <div className="w-10 h-10 rounded bg-brand-navy-deep text-electric-amber flex items-center justify-center shrink-0">
                  <Clock className="w-5 h-5" aria-hidden="true" />
                </div>
                <h3 className="font-title text-title-md text-on-brand-navy">
                  Horários de Atendimento
                </h3>
              </div>

              <dl className="flex flex-col gap-3">
                {company.businessHours.schedule.map((item) => (
                  <div
                    key={item.label}
                    className="flex items-center justify-between gap-2 pb-2 border-b border-on-brand-navy/15"
                  >
                    <dt className="font-body text-body-md text-on-brand-navy/85">{item.label}</dt>
                    <dd className="font-mono text-mono-md text-on-brand-navy tabular-nums">
                      {item.hours}
                    </dd>
                  </div>
                ))}
              </dl>

              <p className="font-label text-label-md text-cooling-cyan">
                {company.businessHours.emergencyNote}
              </p>
            </div>

            <p className="font-body text-label-sm text-on-brand-navy/75">
              Agende pelo WhatsApp ou solicite retorno rápido no formulário abaixo.
            </p>
          </article>
        </div>
      </div>
    </section>
  );
}
