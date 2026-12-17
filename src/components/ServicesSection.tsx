import { useState } from 'react';
import { CheckCircle2, Snowflake, Zap } from 'lucide-react';
import {
  SERVICE_PILLARS,
  SERVICES,
  type SegmentFilter,
} from '../data/services';

interface ServicesSectionProps {
  onSelectService: (service: 'Refrigeração' | 'Elétrica') => void;
}

const FILTERS: { id: SegmentFilter; label: string }[] = [
  { id: 'todos', label: 'Todos' },
  { id: 'residencial', label: 'Residencial' },
  { id: 'industrial', label: 'Industrial' },
];

export function ServicesSection({ onSelectService }: ServicesSectionProps) {
  const [activeFilter, setActiveFilter] = useState<SegmentFilter>('todos');

  return (
    <section id="servicos" className="py-section-sm md:py-section-lg bg-light-surface">
      <div className="max-w-6xl mx-auto px-page-margin flex flex-col gap-gutter-xl">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-gutter-md">
          <div className="max-w-2xl flex flex-col gap-gutter-sm">
            <h2 className="font-headline text-headline-md md:text-headline-lg text-light-on-surface text-balance">
              Nossos Serviços Especializados
            </h2>
            <p className="font-body text-body-lg text-light-on-surface-variant text-pretty">
              Duas frentes técnicas completas para atender residências, comércios e plantas industriais
              com rapidez, peças de qualidade e acabamento limpo.
            </p>
          </div>

          <div
            role="group"
            aria-label="Filtrar serviços por segmento"
            className="inline-flex self-start md:self-auto p-1 rounded-md bg-light-surface-container-low border border-light-outline-variant"
          >
            {FILTERS.map((filter) => {
              const isSelected = activeFilter === filter.id;
              return (
                <button
                  key={filter.id}
                  type="button"
                  aria-pressed={isSelected}
                  onClick={() => setActiveFilter(filter.id)}
                  className={`px-3.5 py-2 rounded-sm font-label text-label-md transition-colors duration-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-navy ${
                    isSelected
                      ? 'bg-brand-navy text-on-brand-navy shadow-sm'
                      : 'text-light-on-surface-variant hover:text-light-on-surface'
                  }`}
                >
                  {filter.label}
                </button>
              );
            })}
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-gutter-lg items-stretch">
          {SERVICE_PILLARS.map((pillar) => {
            const isCooling = pillar.category === 'refrigeracao';
            const items = SERVICES.filter(
              (item) =>
                item.category === pillar.category &&
                (activeFilter === 'todos' || item.segment === activeFilter)
            );

            return (
              <article
                key={pillar.category}
                className="h-full bg-light-surface-container-lowest border border-light-outline-variant rounded-lg overflow-hidden shadow-sm flex flex-col justify-between"
              >
                <div>
                  <div
                    className={`relative h-52 w-full overflow-hidden ${
                      isCooling ? 'bg-cooling-soft' : 'bg-electric-soft'
                    }`}
                  >
                    <img
                      src={pillar.image}
                      alt={pillar.imageAlt}
                      className="w-full h-full object-cover"
                    />
                  </div>

                  <header className="p-gutter-lg pb-gutter-md flex flex-col gap-gutter-sm">
                    <span
                      className={`inline-flex self-start items-center gap-1.5 px-3 py-1 rounded-full font-label text-label-sm ${
                        isCooling
                          ? 'bg-cooling-soft text-on-cooling-soft'
                          : 'bg-electric-soft text-on-electric-soft'
                      }`}
                    >
                      {isCooling ? (
                        <Snowflake className="w-4 h-4 shrink-0" aria-hidden="true" />
                      ) : (
                        <Zap className="w-4 h-4 shrink-0" aria-hidden="true" />
                      )}
                      {pillar.badge}
                    </span>

                    <h3 className="font-headline text-headline-sm text-light-on-surface">
                      {pillar.title}
                    </h3>

                    <p className="font-body text-body-md text-light-on-surface-variant">
                      {pillar.description}
                    </p>
                  </header>

                  <div className="px-gutter-lg pb-gutter-lg">
                    <ul className="flex flex-col gap-2.5">
                      {items.map((item) => (
                        <li key={item.id} className="flex items-start gap-2.5">
                          <CheckCircle2
                            className={`w-[18px] h-[18px] shrink-0 mt-0.5 ${
                              isCooling ? 'text-light-secondary' : 'text-light-tertiary'
                            }`}
                            aria-hidden="true"
                          />
                          <span className="font-body text-body-md text-light-on-surface">
                            {item.title}
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <footer className="p-gutter-lg pt-0">
                  <a
                    href="#contato"
                    onClick={() => onSelectService(pillar.selectValue)}
                    className={`inline-flex w-full items-center justify-center gap-gutter-sm min-h-[48px] px-gutter-md py-3 rounded font-label text-label-lg hover:opacity-95 transition-opacity duration-state-change ${
                      isCooling
                        ? 'bg-light-secondary text-light-on-secondary'
                        : 'bg-electric-amber text-on-electric-amber'
                    }`}
                  >
                    {isCooling ? (
                      <Snowflake className="w-5 h-5 shrink-0" aria-hidden="true" />
                    ) : (
                      <Zap className="w-5 h-5 shrink-0" aria-hidden="true" />
                    )}
                    <span>{pillar.ctaLabel}</span>
                  </a>
                </footer>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
