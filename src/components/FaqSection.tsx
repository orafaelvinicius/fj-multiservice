import { useState } from 'react';
import { ChevronDown, Star } from 'lucide-react';

const TESTIMONIALS = [
  {
    name: 'Mariana Costa',
    meta: 'Residencial • Elétrica',
    quote:
      '"O disjuntor do chuveiro estava desarmando toda noite. Chamei pelo WhatsApp, vieram no mesmo dia, trocaram o cabo aquecido e deixaram o quadro todo identificado."',
  },
  {
    name: 'Ricardo Almeida',
    meta: 'Comercial • Refrigeração',
    quote:
      '"Nosso balcão refrigerado parou de gelar no sábado cedo. A FJ Multiservice atendeu rápido, trocou o componente com defeito e salvou o estoque da padaria."',
  },
  {
    name: 'Dra. Fernanda Oliveira',
    meta: 'Consultório • Climatização',
    quote:
      '"Fizeram a higienização de três aparelhos split aqui do consultório. Trabalho muito limpo, pontual e sem nenhuma surpresa no valor combinado."',
  },
];

const FAQS = [
  {
    id: 'faq-urgencia',
    question: 'Vocês atendem chamados de urgência?',
    answer:
      'Sim. Casos urgentes como falta de energia, curto-circuito ou falha em refrigeração comercial e industrial têm prioridade no WhatsApp para envio rápido de um técnico.',
  },
  {
    id: 'faq-orcamento',
    question: 'Como faço para pedir um orçamento?',
    answer:
      'Basta clicar no botão de WhatsApp ou preencher o formulário abaixo. Se puder, envie uma foto do local ou equipamento para adiantarmos a estimativa.',
  },
  {
    id: 'faq-segmentos',
    question: 'Vocês atendem residências, comércios e indústrias?',
    answer:
      'Sim! Atendemos casas, apartamentos, condomínios, lojas, escritórios, clínicas, restaurantes, galpões e indústrias com emissão de nota fiscal quando necessário.',
  },
  {
    id: 'faq-pagamento',
    question: 'Quais são as formas de pagamento?',
    answer:
      'Aceitamos Pix, cartão de débito, cartão de crédito (com opção de parcelamento) e transferência ou faturamento empresarial após a conclusão e teste do serviço.',
  },
];

export function FaqSection() {
  const [openId, setOpenId] = useState<string>(FAQS[0].id);

  return (
    <section
      id="faq"
      className="py-section-sm md:py-section-lg bg-light-surface-container-low border-t border-light-outline-variant/60"
    >
      <div className="max-w-6xl mx-auto px-page-margin flex flex-col gap-section-sm">
        <div className="flex flex-col gap-gutter-lg">
          <div className="max-w-2xl flex flex-col gap-gutter-xs">
            <h2 className="font-headline text-headline-md md:text-headline-lg text-light-on-surface text-balance">
              Quem já chamou, recomenda
            </h2>
            <p className="font-body text-body-md text-light-on-surface-variant">
              Avaliações de clientes residenciais, comerciais e corporativos atendidos pela equipe.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter-md items-stretch">
            {TESTIMONIALS.map((item) => (
              <article
                key={item.name}
                className="h-full bg-light-surface-container-lowest border border-light-outline-variant rounded-md p-gutter-lg flex flex-col justify-between gap-gutter-md"
              >
                <div className="flex flex-col gap-gutter-sm">
                  <div className="flex items-center gap-0.5 text-electric-amber" aria-label="5 de 5 estrelas">
                    {Array.from({ length: 5 }).map((_, index) => (
                      <Star
                        key={index}
                        className="w-[18px] h-[18px] fill-electric-amber text-electric-amber"
                        aria-hidden="true"
                      />
                    ))}
                  </div>
                  <p className="font-body text-body-md text-light-on-surface text-pretty">
                    {item.quote}
                  </p>
                </div>
                <div className="pt-gutter-sm border-t border-light-outline-variant/60">
                  <p className="font-label text-label-md text-light-on-surface">{item.name}</p>
                  <p className="font-body text-label-sm text-light-on-surface-variant">{item.meta}</p>
                </div>
              </article>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-lg items-start">
          <div className="lg:col-span-4 flex flex-col gap-gutter-xs">
            <h2 className="font-headline text-headline-md text-light-on-surface">
              Dúvidas Frequentes
            </h2>
            <p className="font-body text-body-md text-light-on-surface-variant">
              Respostas rápidas antes de chamar nossa equipe.
            </p>
          </div>

          <div className="lg:col-span-8 flex flex-col gap-gutter-sm">
            {FAQS.map((faq) => {
              const isOpen = openId === faq.id;
              const panelId = `${faq.id}-panel`;
              const buttonId = `${faq.id}-button`;

              return (
                <div
                  key={faq.id}
                  className="bg-light-surface-container-lowest border border-light-outline-variant rounded-md overflow-hidden"
                >
                  <h3>
                    <button
                      id={buttonId}
                      type="button"
                      aria-expanded={isOpen}
                      aria-controls={panelId}
                      onClick={() => setOpenId(isOpen ? '' : faq.id)}
                      className="w-full flex items-center justify-between gap-gutter-md p-gutter-md text-left hover:bg-light-surface-container-low focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-brand-navy transition-colors duration-state-change"
                    >
                      <span className="font-title text-title-md text-light-on-surface">
                        {faq.question}
                      </span>
                      <ChevronDown
                        className={`w-5 h-5 text-light-on-surface-variant shrink-0 transition-transform duration-state-change ${
                          isOpen ? 'rotate-180' : ''
                        }`}
                        aria-hidden="true"
                      />
                    </button>
                  </h3>

                  {isOpen && (
                    <div
                      id={panelId}
                      role="region"
                      aria-labelledby={buttonId}
                      className="px-gutter-md pb-gutter-md pt-2 border-t border-light-outline-variant/60"
                    >
                      <p className="font-body text-body-md text-light-on-surface-variant">
                        {faq.answer}
                      </p>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
