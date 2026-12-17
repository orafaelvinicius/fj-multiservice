import { Clock, ClipboardCheck, Shield, Sparkles } from 'lucide-react';

const DIFFERENTIALS = [
  {
    icon: Shield,
    title: 'Segurança e Normas',
    description:
      'Execução alinhada às normas técnicas de elétrica e refrigeração, protegendo seu patrimônio, família e equipe.',
    badgeClass: 'bg-light-primary-container text-light-on-primary-container',
  },
  {
    icon: ClipboardCheck,
    title: 'Diagnóstico Transparente',
    description:
      'Explicamos a causa real do problema e apresentamos o orçamento completo antes de iniciar qualquer trabalho.',
    badgeClass: 'bg-cooling-soft text-on-cooling-soft',
  },
  {
    icon: Sparkles,
    title: 'Limpeza e Organização',
    description:
      'Cuidado com móveis, paredes, pisos e equipamentos durante o atendimento, deixando o ambiente limpo ao finalizar.',
    badgeClass: 'bg-electric-soft text-on-electric-soft',
  },
  {
    icon: Clock,
    title: 'Atendimento Pontual',
    description:
      'Respeitamos o horário combinado e agilizamos chamados de urgência para você ou sua operação não pararem.',
    badgeClass: 'bg-light-primary-container text-light-on-primary-container',
  },
];

export function Differentials() {
  return (
    <section
      id="diferenciais"
      className="py-section-sm md:py-section-lg bg-light-surface-container-low border-y border-light-outline-variant/60"
    >
      <div className="max-w-6xl mx-auto px-page-margin flex flex-col gap-gutter-xl">
        <div className="max-w-2xl flex flex-col gap-gutter-sm">
          <h2 className="font-headline text-headline-md md:text-headline-lg text-light-on-surface text-balance">
            Por que chamar a FJ Multiservice?
          </h2>
          <p className="font-body text-body-lg text-light-on-surface-variant text-pretty">
            Compromisso técnico do primeiro contato até a entrega final do serviço.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-gutter-md items-stretch">
          {DIFFERENTIALS.map((item) => {
            const Icon = item.icon;
            return (
              <article
                key={item.title}
                className="h-full bg-light-surface-container-lowest border border-light-outline-variant rounded-md p-gutter-lg shadow-sm flex flex-col gap-gutter-sm"
              >
                <div
                  className={`w-11 h-11 rounded flex items-center justify-center shrink-0 ${item.badgeClass}`}
                >
                  <Icon className="w-6 h-6" aria-hidden="true" />
                </div>
                <h3 className="font-title text-title-md text-light-on-surface">{item.title}</h3>
                <p className="font-body text-body-md text-light-on-surface-variant">
                  {item.description}
                </p>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
