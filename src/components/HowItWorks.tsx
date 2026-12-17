import { CheckCircle2, ClipboardList, MessageSquare } from 'lucide-react';

const STEPS = [
  {
    step: 'Passo 1',
    icon: MessageSquare,
    accentClass: 'text-light-secondary',
    title: 'Envie uma mensagem no WhatsApp',
    description:
      'Conte brevemente o problema ou mande uma foto ou vídeo do aparelho, tomada, câmara fria ou quadro de energia.',
  },
  {
    step: 'Passo 2',
    icon: ClipboardList,
    accentClass: 'text-light-tertiary',
    title: 'Alinhamos avaliação e orçamento claro',
    description:
      'Informamos a previsão de chegada, avaliamos o caso e passamos o valor transparente antes de executar.',
  },
  {
    step: 'Passo 3',
    icon: CheckCircle2,
    accentClass: 'text-light-primary',
    title: 'Serviço executado com testes e garantia',
    description:
      'Realizamos o serviço com segurança, testamos tudo na sua frente e entregamos com garantia.',
  },
];

export function HowItWorks() {
  return (
    <section id="como-funciona" className="py-section-sm md:py-section-lg bg-light-surface">
      <div className="max-w-6xl mx-auto px-page-margin flex flex-col gap-gutter-xl">
        <div className="max-w-2xl flex flex-col gap-gutter-sm">
          <h2 className="font-headline text-headline-md md:text-headline-lg text-light-on-surface text-balance">
            Como funciona o atendimento
          </h2>
          <p className="font-body text-body-lg text-light-on-surface-variant text-pretty">
            Processo direto, sem burocracia e pensado para resolver rápido pelo celular.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter-lg items-stretch">
          {STEPS.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.step}
                className="h-full bg-light-surface-container-lowest border border-light-outline-variant rounded-md p-gutter-lg flex flex-col gap-gutter-sm"
              >
                <div className="flex items-center justify-between">
                  <span className={`font-mono text-mono-md ${item.accentClass}`}>{item.step}</span>
                  <Icon className={`w-6 h-6 ${item.accentClass}`} aria-hidden="true" />
                </div>
                <h3 className="font-title text-title-md text-light-on-surface">{item.title}</h3>
                <p className="font-body text-body-md text-light-on-surface-variant">
                  {item.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
