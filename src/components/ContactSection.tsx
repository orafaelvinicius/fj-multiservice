import { type FormEvent, useEffect, useState } from 'react';
import { Check, CheckCircle2, Clock, Copy, MapPin, Phone, Send } from 'lucide-react';
import company from '../config/company.json';
import { buildTelUrl, buildWhatsAppUrl, sanitizeDigits } from '../lib/whatsapp';
import { WhatsAppIcon } from './WhatsAppIcon';

interface ContactSectionProps {
  selectedService: 'Refrigeração' | 'Elétrica';
}

export function ContactSection({ selectedService }: ContactSectionProps) {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [segment, setSegment] = useState<'Residencial' | 'Industrial'>('Residencial');
  const [service, setService] = useState<'Refrigeração' | 'Elétrica'>(selectedService);
  const [details, setDetails] = useState('');
  const [error, setError] = useState('');
  const [submittedMessage, setSubmittedMessage] = useState('');
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    setService(selectedService);
  }, [selectedService]);

  const buildFormattedMessage = () => {
    const cleanName = name.trim();
    const cleanPhone = phone.trim();
    const cleanDetails = details.trim();
    return (
      `Olá! Meu nome é ${cleanName} (${cleanPhone}). ` +
      `Preciso de orçamento para atendimento ${segment} em ${service}.` +
      (cleanDetails ? ` Detalhes: ${cleanDetails}` : '')
    );
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setCopied(false);

    if (!name.trim() || sanitizeDigits(phone).length < 8) {
      setError('Por favor, informe seu nome e um telefone/WhatsApp válido para retornarmos.');
      setSubmittedMessage('');
      return;
    }

    setError('');
    const formatted = buildFormattedMessage();
    setSubmittedMessage(formatted);

    const waUrl = buildWhatsAppUrl(formatted);
    window.open(waUrl, '_blank', 'noopener,noreferrer');
  };

  const handleCopyMessage = async () => {
    const msg = submittedMessage || buildFormattedMessage();
    if (!msg) return;

    try {
      await navigator.clipboard.writeText(msg);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 3000);
    } catch {
      // Fallback silencioso caso o navegador bloqueie clipboard sem foco
    }
  };

  return (
    <section id="contato" className="py-section-sm md:py-section-lg bg-light-surface">
      <div className="max-w-6xl mx-auto px-page-margin">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-gutter-xl items-start">
          {/* Coluna Esquerda: Canais Diretos */}
          <div className="flex flex-col gap-gutter-lg">
            <div className="flex flex-col gap-gutter-sm">
              <h2 className="font-headline text-headline-md md:text-headline-lg text-light-on-surface text-balance">
                Fale direto com um técnico agora
              </h2>
              <p className="font-body text-body-lg text-light-on-surface-variant text-pretty">
                Escolha o canal mais prático para você. Respondemos rápido pelo WhatsApp para tirar
                dúvidas e agendar sua visita residencial ou industrial.
              </p>
            </div>

            <div className="flex flex-col gap-gutter-md">
              <a
                href={buildWhatsAppUrl(company.whatsappMessages.default)}
                target="_blank"
                rel="noopener noreferrer"
                className="bg-light-surface-container-lowest border border-light-outline-variant rounded-md p-gutter-md flex items-center gap-gutter-md hover:border-whatsapp transition-colors duration-state-change"
              >
                <div className="w-11 h-11 rounded bg-whatsapp text-on-whatsapp flex items-center justify-center shrink-0">
                  <WhatsAppIcon className="w-5 h-5" />
                </div>
                <div className="min-w-0">
                  <h3 className="font-title text-title-md text-light-on-surface">WhatsApp Rápido</h3>
                  <p className="font-mono text-mono-md text-light-on-surface-variant tabular-nums">
                    {company.contact.whatsappDisplay}
                  </p>
                </div>
              </a>

              <a
                href={buildTelUrl(company.contact.phoneDisplay)}
                className="bg-light-surface-container-lowest border border-light-outline-variant rounded-md p-gutter-md flex items-center gap-gutter-md hover:border-brand-navy transition-colors duration-state-change"
              >
                <div className="w-11 h-11 rounded bg-electric-soft text-on-electric-soft flex items-center justify-center shrink-0">
                  <Phone className="w-5 h-5" aria-hidden="true" />
                </div>
                <div className="min-w-0">
                  <h3 className="font-title text-title-md text-light-on-surface">Ligação Direta</h3>
                  <p className="font-mono text-mono-md text-light-on-surface-variant tabular-nums">
                    {company.contact.phoneDisplay}
                  </p>
                </div>
              </a>

              <div className="bg-light-surface-container-low border border-light-outline-variant rounded-md p-gutter-md grid grid-cols-1 sm:grid-cols-2 gap-gutter-md">
                <div className="flex items-start gap-2.5">
                  <Clock className="w-5 h-5 text-light-primary shrink-0 mt-0.5" aria-hidden="true" />
                  <div>
                    <p className="font-label text-label-md text-light-on-surface">
                      Horário de Atendimento
                    </p>
                    <p className="font-body text-body-md text-light-on-surface-variant">
                      {company.businessHours.schedule
                        .map((item) => `${item.label}: ${item.hours}`)
                        .join(' • ')}
                    </p>
                    <p className="font-body text-label-sm text-light-on-surface-variant mt-1">
                      {company.businessHours.emergencyNote}
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-2.5">
                  <MapPin className="w-5 h-5 text-light-primary shrink-0 mt-0.5" aria-hidden="true" />
                  <div>
                    <p className="font-label text-label-md text-light-on-surface">Região Atendida</p>
                    <p className="font-body text-body-md text-light-on-surface-variant">
                      {company.location.serviceAreaSummary}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Coluna Direita: Formulário Rápido */}
          <div className="bg-light-surface-container-lowest border border-light-outline-variant rounded-lg p-gutter-lg md:p-gutter-xl shadow-sm">
            <div className="mb-gutter-lg">
              <h3 className="font-headline text-headline-sm text-light-on-surface mb-1">
                Peça seu orçamento rápido
              </h3>
              <p className="font-body text-body-md text-light-on-surface-variant">
                Preencha em menos de 1 minuto e envie direto para o nosso WhatsApp.
              </p>
            </div>

            <form onSubmit={handleSubmit} className="flex flex-col gap-gutter-md" noValidate>
              <label className="flex flex-col gap-1.5">
                <span className="font-label text-label-md text-light-on-surface">Nome</span>
                <input
                  id="form-name"
                  name="name"
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Ex.: Carlos Eduardo"
                  className="w-full min-h-12 px-3.5 py-2.5 rounded border border-light-outline-variant bg-light-surface-container-lowest text-light-on-surface font-body text-body-md placeholder:text-light-on-surface-variant/70 focus:border-brand-navy focus:ring-2 focus:ring-brand-navy/20 focus:outline-none transition-colors duration-state-change"
                />
              </label>

              <label className="flex flex-col gap-1.5">
                <span className="font-label text-label-md text-light-on-surface">
                  Telefone / WhatsApp
                </span>
                <div className="relative flex items-center">
                  <Phone
                    aria-hidden="true"
                    className="w-5 h-5 text-light-on-surface-variant absolute left-3.5 pointer-events-none"
                  />
                  <input
                    id="form-phone"
                    name="phone"
                    type="tel"
                    required
                    inputMode="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder={company.contact.whatsappDisplay}
                    className="w-full min-h-12 pl-10 pr-3.5 py-2.5 rounded border border-light-outline-variant bg-light-surface-container-lowest text-light-on-surface font-body text-body-md placeholder:text-light-on-surface-variant/70 focus:border-brand-navy focus:ring-2 focus:ring-brand-navy/20 focus:outline-none transition-colors duration-state-change"
                  />
                </div>
              </label>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md">
                <label className="flex flex-col gap-1.5">
                  <span className="font-label text-label-md text-light-on-surface">Segmento</span>
                  <select
                    id="form-segment"
                    name="segment"
                    value={segment}
                    onChange={(e) => setSegment(e.target.value as 'Residencial' | 'Industrial')}
                    className="w-full min-h-12 px-3.5 py-2.5 rounded border border-light-outline-variant bg-light-surface-container-lowest text-light-on-surface font-body text-body-md focus:border-brand-navy focus:ring-2 focus:ring-brand-navy/20 focus:outline-none transition-colors duration-state-change"
                  >
                    <option value="Residencial">Residencial</option>
                    <option value="Industrial">Industrial / Comercial</option>
                  </select>
                </label>

                <label className="flex flex-col gap-1.5">
                  <span className="font-label text-label-md text-light-on-surface">
                    Tipo de Serviço
                  </span>
                  <select
                    id="form-service"
                    name="service"
                    value={service}
                    onChange={(e) => setService(e.target.value as 'Refrigeração' | 'Elétrica')}
                    className="w-full min-h-12 px-3.5 py-2.5 rounded border border-light-outline-variant bg-light-surface-container-lowest text-light-on-surface font-body text-body-md focus:border-brand-navy focus:ring-2 focus:ring-brand-navy/20 focus:outline-none transition-colors duration-state-change"
                  >
                    <option value="Refrigeração">Refrigeração &amp; Climatização</option>
                    <option value="Elétrica">Elétrica Residencial &amp; Industrial</option>
                  </select>
                </label>
              </div>

              <label className="flex flex-col gap-1.5">
                <span className="font-label text-label-md text-light-on-surface">
                  Descrição breve do problema
                </span>
                <textarea
                  id="form-details"
                  name="details"
                  rows={3}
                  value={details}
                  onChange={(e) => setDetails(e.target.value)}
                  placeholder="Ex.: Meu ar-condicionado split não está gelando / Preciso revisar o quadro elétrico."
                  className="w-full px-3.5 py-2.5 rounded border border-light-outline-variant bg-light-surface-container-lowest text-light-on-surface font-body text-body-md placeholder:text-light-on-surface-variant/70 focus:border-brand-navy focus:ring-2 focus:ring-brand-navy/20 focus:outline-none transition-colors duration-state-change"
                />
              </label>

              {error && (
                <p role="alert" className="font-label text-label-sm text-error">
                  {error}
                </p>
              )}

              <button
                type="submit"
                className="inline-flex w-full items-center justify-center gap-gutter-sm min-h-12 px-gutter-lg py-3 rounded bg-electric-amber text-on-electric-amber font-label text-label-lg shadow-sm hover:opacity-95 active:scale-[0.99] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-navy focus-visible:ring-offset-2 transition-transform duration-state-change"
              >
                <Send className="w-5 h-5 shrink-0" aria-hidden="true" />
                <span>Solicitar atendimento no WhatsApp</span>
              </button>
            </form>

            {submittedMessage && (
              <div className="mt-gutter-md p-gutter-md rounded-md bg-cooling-soft text-on-cooling-soft border border-cooling-cyan/40 flex flex-col gap-gutter-sm">
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-5 h-5 text-success shrink-0" aria-hidden="true" />
                  <span className="font-title text-title-md">Solicitação pronta para envio!</span>
                </div>
                <p className="font-body text-body-md">
                  Se o WhatsApp não abriu automaticamente, clique no botão abaixo ou copie a mensagem
                  para enviar manualmente.
                </p>
                <div className="flex flex-wrap items-center gap-2">
                  <a
                    href={buildWhatsAppUrl(submittedMessage)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-4 py-2 rounded bg-whatsapp text-on-whatsapp font-label text-label-md hover:opacity-95"
                  >
                    <WhatsAppIcon className="w-4 h-4 shrink-0" />
                    <span>Abrir no WhatsApp agora</span>
                  </a>
                  <button
                    type="button"
                    onClick={handleCopyMessage}
                    className="inline-flex items-center gap-2 px-4 py-2 rounded border border-on-cooling-soft/30 bg-light-surface-container-lowest text-on-cooling-soft font-label text-label-md hover:bg-light-surface-container-low"
                  >
                    {copied ? (
                      <>
                        <Check className="w-4 h-4 text-success shrink-0" aria-hidden="true" />
                        <span>Mensagem copiada!</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-4 h-4 shrink-0" aria-hidden="true" />
                        <span>Copiar mensagem</span>
                      </>
                    )}
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
