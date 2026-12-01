import { Clock, Mail, MapPin, MessageCircle, PawPrint, Phone } from 'lucide-react';
import { PAWWELL_CLINIC, buildWhatsAppUrl, type ServiceItem } from '../data/pawwellData';
import { PawWellLogo } from './PawWellLogo';

interface PawWellFooterProps {
  onNavClick: (id: string, href: string) => void;
  onSelectService: (service: ServiceItem) => void;
  onOpenLegal: (type: 'privacy' | 'terms') => void;
}

export function PawWellFooter({
  onNavClick,
  onSelectService,
  onOpenLegal,
}: PawWellFooterProps) {
  const whatsappHref = buildWhatsAppUrl(PAWWELL_CLINIC.brand.whatsappDefaultMessage);

  const socialItems = [
    {
      name: 'Instagram',
      href: '#contato',
      icon: (
        <svg viewBox="0 0 24 24" className="h-4 w-4 fill-none stroke-current" strokeWidth="1.9">
          <rect x="3" y="3" width="18" height="18" rx="5" />
          <circle cx="12" cy="12" r="4" />
          <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
        </svg>
      ),
    },
    {
      name: 'Facebook',
      href: '#contato',
      icon: (
        <svg viewBox="0 0 24 24" className="h-4 w-4 fill-current">
          <path d="M13.5 21v-7.5h2.5l.4-3h-2.9V8.6c0-.9.3-1.5 1.5-1.5h1.5V4.4c-.3 0-1.2-.1-2.2-.1-2.2 0-3.7 1.3-3.7 3.8v2.4H8v3h2.6V21h2.9Z" />
        </svg>
      ),
    },
    {
      name: 'YouTube',
      href: '#contato',
      icon: (
        <svg viewBox="0 0 24 24" className="h-4 w-4 fill-current">
          <path d="M21.6 7.2a2.7 2.7 0 0 0-1.9-1.9C18 4.8 12 4.8 12 4.8s-6 0-7.7.5A2.7 2.7 0 0 0 2.4 7.2C2 8.9 2 12 2 12s0 3.1.4 4.8a2.7 2.7 0 0 0 1.9 1.9c1.7.5 7.7.5 7.7.5s6 0 7.7-.5a2.7 2.7 0 0 0 1.9-1.9c.4-1.7.4-4.8.4-4.8s0-3.1-.4-4.8ZM10 15.2V8.8L15.5 12 10 15.2Z" />
        </svg>
      ),
    },
  ];

  return (
    <footer id="contato" className="border-t border-[#E7E8E3] bg-[#F8F7F3] pt-14 pb-20 sm:pb-10">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-12">
          {/* Coluna 1: Marca e WhatsApp direto */}
          <div className="lg:col-span-3">
            <PawWellLogo />
            <p className="mt-3 text-sm leading-relaxed text-[#4F5A55]">
              {PAWWELL_CLINIC.brand.tagline}
            </p>

            <div className="mt-5 flex items-center gap-2.5">
              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="WhatsApp PawWell"
                className="inline-flex h-9 items-center gap-1.5 rounded-lg bg-[#073F2D] px-3 text-xs font-semibold text-white transition-colors hover:bg-[#123F35]"
              >
                <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
                <span>WhatsApp</span>
              </a>

              {socialItems.map((social) => (
                <a
                  key={social.name}
                  href={social.href}
                  onClick={(e) => {
                    e.preventDefault();
                    onNavClick('contato', '#contato');
                  }}
                  aria-label={social.name}
                  className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[#E7E8E3] bg-white text-[#17201D] transition-colors hover:border-[#073F2D] hover:text-[#073F2D]"
                >
                  {social.icon}
                </a>
              ))}
            </div>
          </div>

          {/* Coluna 2: Links Rápidos */}
          <div className="lg:col-span-2">
            <h3 className="text-sm font-bold text-[#17201D]">Navegação</h3>
            <ul className="mt-4 space-y-2.5 text-sm text-[#6F7772]">
              {PAWWELL_CLINIC.navLinks.map((link) => (
                <li key={link.id}>
                  <a
                    href={link.href}
                    onClick={(e) => {
                      e.preventDefault();
                      onNavClick(link.id, link.href);
                    }}
                    className="transition-colors hover:text-[#073F2D]"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Coluna 3: Serviços */}
          <div className="lg:col-span-2">
            <h3 className="text-sm font-bold text-[#17201D]">Serviços</h3>
            <ul className="mt-4 space-y-2.5 text-sm text-[#6F7772]">
              {PAWWELL_CLINIC.services.items.slice(0, 6).map((service) => (
                <li key={service.id}>
                  <button
                    type="button"
                    onClick={() => onSelectService(service)}
                    className="text-left transition-colors hover:text-[#073F2D]"
                  >
                    {service.title}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Coluna 4: Contato e Endereço em Belém */}
          <div className="lg:col-span-3">
            <h3 className="text-sm font-bold text-[#17201D]">Contato e Plantão</h3>
            <ul className="mt-4 space-y-3 text-sm text-[#6F7772]">
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#123F35]" aria-hidden="true" />
                <span>
                  {PAWWELL_CLINIC.brand.addressLine1}
                  <br />
                  {PAWWELL_CLINIC.brand.addressLine2}
                </span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="h-4 w-4 shrink-0 text-[#123F35]" aria-hidden="true" />
                <a
                  href={PAWWELL_CLINIC.brand.phoneHref}
                  className="font-medium text-[#17201D] transition-colors hover:text-[#073F2D]"
                >
                  {PAWWELL_CLINIC.brand.phoneDisplay}
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="h-4 w-4 shrink-0 text-[#123F35]" aria-hidden="true" />
                <a
                  href={PAWWELL_CLINIC.brand.emailHref}
                  className="transition-colors hover:text-[#073F2D]"
                >
                  {PAWWELL_CLINIC.brand.email}
                </a>
              </li>
              <li className="flex items-start gap-2.5">
                <Clock className="mt-0.5 h-4 w-4 shrink-0 text-[#123F35]" aria-hidden="true" />
                <span>
                  {PAWWELL_CLINIC.brand.hoursClinic}
                  <br />
                  <strong className="text-[#073F2D]">{PAWWELL_CLINIC.brand.hoursEmergency}</strong>
                </span>
              </li>
            </ul>
          </div>

          {/* Detalhe decorativo à direita */}
          <div className="hidden items-center justify-end gap-3 lg:col-span-2 lg:flex">
            <PawPrint className="h-9 w-9 text-[#C5CBC3]" aria-hidden="true" />
            <p className="font-script-hand text-2xl leading-[0.95] font-semibold text-[#17201D] -rotate-6">
              Amor que
              <br />
              se cuida
              <br />
              todo dia ♡
            </p>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-3 border-t border-[#E7E8E3] pt-6 text-xs text-[#6F7772] sm:flex-row sm:items-center">
          <p>{PAWWELL_CLINIC.brand.copyright}</p>
          <div className="flex items-center gap-5">
            <button
              type="button"
              onClick={() => onOpenLegal('privacy')}
              className="transition-colors hover:text-[#073F2D]"
            >
              Política de Privacidade
            </button>
            <span aria-hidden="true" className="text-[#D4D8D1]">
              |
            </span>
            <button
              type="button"
              onClick={() => onOpenLegal('terms')}
              className="transition-colors hover:text-[#073F2D]"
            >
              Termos de Uso
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
