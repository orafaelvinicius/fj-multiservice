import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import company from '../config/company.json';
import { buildWhatsAppUrl } from '../lib/whatsapp';
import { WhatsAppIcon } from './WhatsAppIcon';

const NAV_LINKS = [
  { href: '#servicos', label: 'Serviços' },
  { href: '#diferenciais', label: 'Diferenciais' },
  { href: '#como-funciona', label: 'Como Funciona' },
  { href: '#cobertura', label: 'Cobertura' },
  { href: '#contato', label: 'Contato' },
];

export function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 bg-brand-navy text-on-brand-navy border-b border-on-brand-navy/10 shadow-sm">
      <div className="max-w-6xl mx-auto px-page-margin h-16 flex items-center justify-between gap-gutter-sm">
        <a
          href="#inicio"
          className="flex items-center gap-gutter-sm min-w-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-electric-amber rounded"
        >
          <img
            src="/images/logo-fj.png"
            alt={`Logo ${company.brandName}`}
            className="w-10 h-10 rounded-full object-cover shrink-0 bg-brand-navy-deep"
          />
          <div className="flex flex-col leading-none min-w-0">
            <span className="font-headline text-title-md text-on-brand-navy truncate">
              {company.brandName}
            </span>
            <span className="font-label text-label-sm text-dark-secondary truncate">
              {company.legalSubtitle}
            </span>
          </div>
        </a>

        <nav aria-label="Navegação principal" className="hidden md:flex items-center gap-gutter-lg">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="font-label text-label-md text-on-brand-navy/90 hover:text-electric-amber transition-colors duration-state-change"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-gutter-sm shrink-0">
          <a
            href={buildWhatsAppUrl(company.whatsappMessages.default)}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-1.5 min-h-[40px] px-2.5 sm:px-3.5 py-2 rounded bg-electric-amber text-on-electric-amber font-label text-label-md shadow-sm hover:opacity-95 active:scale-[0.99] transition-transform duration-state-change"
          >
            <WhatsAppIcon className="w-4 h-4 shrink-0" />
            <span className="sm:hidden">Orçamento</span>
            <span className="hidden sm:inline">Pedir Orçamento</span>
          </a>

          <button
            type="button"
            aria-label={menuOpen ? 'Fechar menu de navegação' : 'Abrir menu de navegação'}
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            onClick={() => setMenuOpen((prev) => !prev)}
            className="md:hidden inline-flex items-center justify-center w-10 h-10 rounded bg-brand-navy-deep text-on-brand-navy-deep hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-electric-amber transition-opacity duration-state-change"
          >
            {menuOpen ? <X className="w-5 h-5" aria-hidden="true" /> : <Menu className="w-5 h-5" aria-hidden="true" />}
          </button>
        </div>
      </div>

      {menuOpen && (
        <nav
          id="mobile-menu"
          aria-label="Menu móvel"
          className="md:hidden bg-brand-navy-deep border-t border-on-brand-navy/10 px-page-margin py-gutter-md flex flex-col gap-gutter-sm"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setMenuOpen(false)}
              className="py-2 font-label text-label-lg text-on-brand-navy hover:text-electric-amber transition-colors duration-state-change"
            >
              {link.label}
            </a>
          ))}
        </nav>
      )}
    </header>
  );
}
