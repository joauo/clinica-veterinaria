import { Clock, Mail, MapPin, MessageCircle, Phone } from 'lucide-react';
import { CLINIC_DATA, buildTelUrl, buildWhatsAppUrl, type ServiceItem } from '../data';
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
  const whatsappHref = buildWhatsAppUrl(CLINIC_DATA.brand.whatsappDefaultMessage);
  const phoneHref = buildTelUrl(CLINIC_DATA.brand.phoneRaw);
  const currentYear = new Date().getFullYear();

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
    <footer
      id="contato"
      className="border-t border-[#E7E8E3] bg-[#F8F7F3] pt-12 pb-20 sm:pb-10"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-12">
          {/* Coluna 1: Marca e WhatsApp direto */}
          <div className="lg:col-span-4">
            <PawWellLogo />
            <p className="mt-3 max-w-sm text-sm leading-relaxed text-[#3D4742] sm:text-[15px]">
              {CLINIC_DATA.brand.tagline}
            </p>

            <div className="mt-5 flex items-center gap-2.5">
              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`WhatsApp ${CLINIC_DATA.brand.name}`}
                className="inline-flex h-10 items-center gap-2 rounded-lg bg-[#073F2D] px-4 text-sm font-semibold text-white transition-colors hover:bg-[#123F35]"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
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
                  className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-[#E7E8E3] bg-white text-[#17201D] transition-colors hover:border-[#073F2D] hover:text-[#073F2D]"
                >
                  {social.icon}
                </a>
              ))}
            </div>
          </div>

          {/* Coluna 2: Links Rápidos */}
          <div className="lg:col-span-2">
            <h3 className="font-sans-ui text-sm font-bold text-[#17201D]">
              Navegação
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-[#3D4742]">
              {CLINIC_DATA.navLinks.map((link) => (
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
          <div className="lg:col-span-3">
            <h3 className="font-sans-ui text-sm font-bold text-[#17201D]">
              Serviços
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-[#3D4742]">
              {CLINIC_DATA.services.items.map((service) => (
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

          {/* Coluna 4: Contato e Endereço */}
          <div className="lg:col-span-3">
            <h3 className="font-sans-ui text-sm font-bold text-[#17201D]">
              {CLINIC_DATA.plantao24h ? 'Contato e Plantão' : 'Contato e Endereço'}
            </h3>
            <ul className="mt-4 space-y-3 text-sm text-[#3D4742]">
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#123F35]" aria-hidden="true" />
                <span>
                  {CLINIC_DATA.brand.addressLine1}
                  <br />
                  {CLINIC_DATA.brand.addressLine2}
                </span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="h-4 w-4 shrink-0 text-[#123F35]" aria-hidden="true" />
                <a
                  href={phoneHref}
                  className="font-semibold text-[#17201D] transition-colors hover:text-[#073F2D]"
                >
                  {CLINIC_DATA.brand.phoneDisplay}
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="h-4 w-4 shrink-0 text-[#123F35]" aria-hidden="true" />
                <a
                  href={CLINIC_DATA.brand.emailHref}
                  className="transition-colors hover:text-[#073F2D]"
                >
                  {CLINIC_DATA.brand.email}
                </a>
              </li>
              <li className="flex items-start gap-2.5">
                <Clock className="mt-0.5 h-4 w-4 shrink-0 text-[#123F35]" aria-hidden="true" />
                <span>
                  {CLINIC_DATA.brand.hoursClinic}
                  <br />
                  <strong className="text-[#073F2D]">
                    {CLINIC_DATA.brand.hoursEmergency}
                  </strong>
                </span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-start justify-between gap-3 border-t border-[#E7E8E3] pt-6 text-sm text-[#55615B] sm:flex-row sm:items-center">
          <p>
            © {currentYear} {CLINIC_DATA.brand.fullName}. Todos os direitos reservados.
          </p>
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
