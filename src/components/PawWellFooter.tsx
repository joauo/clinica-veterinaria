import { Clock, Mail, MapPin, PawPrint, Phone } from 'lucide-react';
import { PAWWELL_DATA, type ServiceItem } from '../data/pawwellData';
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
  const quickLinks = [
    { label: 'Home', id: 'home', href: '#home' },
    { label: 'About', id: 'about', href: '#about' },
    { label: 'Services', id: 'services', href: '#services' },
    { label: 'Our Team', id: 'team', href: '#about' },
    { label: 'Blog', id: 'tips', href: '#tips' },
    { label: 'Contact', id: 'contact', href: '#contact' },
  ];

  const socialItems = [
    {
      name: 'Instagram',
      href: '#contact',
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
      href: '#contact',
      icon: (
        <svg viewBox="0 0 24 24" className="h-4 w-4 fill-current">
          <path d="M13.5 21v-7.5h2.5l.4-3h-2.9V8.6c0-.9.3-1.5 1.5-1.5h1.5V4.4c-.3 0-1.2-.1-2.2-.1-2.2 0-3.7 1.3-3.7 3.8v2.4H8v3h2.6V21h2.9Z" />
        </svg>
      ),
    },
    {
      name: 'YouTube',
      href: '#contact',
      icon: (
        <svg viewBox="0 0 24 24" className="h-4 w-4 fill-current">
          <path d="M21.6 7.2a2.7 2.7 0 0 0-1.9-1.9C18 4.8 12 4.8 12 4.8s-6 0-7.7.5A2.7 2.7 0 0 0 2.4 7.2C2 8.9 2 12 2 12s0 3.1.4 4.8a2.7 2.7 0 0 0 1.9 1.9c1.7.5 7.7.5 7.7.5s6 0 7.7-.5a2.7 2.7 0 0 0 1.9-1.9c.4-1.7.4-4.8.4-4.8s0-3.1-.4-4.8ZM10 15.2V8.8L15.5 12 10 15.2Z" />
        </svg>
      ),
    },
    {
      name: 'Pinterest',
      href: '#contact',
      icon: (
        <svg viewBox="0 0 24 24" className="h-4 w-4 fill-current">
          <path d="M12.2 2C6.8 2 4 5.8 4 9.1c0 2 1 3.8 2.6 4.5.3.1.5 0 .6-.3l.3-1.1c.1-.3 0-.4-.2-.7-.5-.6-.8-1.4-.8-2.3 0-2.9 2.2-5.4 5.7-5.4 3.1 0 4.8 1.9 4.8 4.4 0 3.3-1.5 6.1-3.6 6.1-1.2 0-2.1-1-1.8-2.2.3-1.4 1-3 1-4 0-.9-.5-1.7-1.5-1.7-1.2 0-2.2 1.3-2.2 3 0 1.1.4 1.8.4 1.8l-1.5 6.2c-.4 1.8-.1 4 0 4.2 0 .1.2.2.3.1.1-.2 1.6-2 2.1-3.8l.8-3c.4.7 1.5 1.4 2.7 1.4 3.5 0 5.9-3.2 5.9-7.5C20 5.2 16.9 2 12.2 2Z" />
        </svg>
      ),
    },
  ];

  return (
    <footer id="contact" className="border-t border-[#E7E8E3] bg-[#F8F7F3] pt-14 pb-8">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-12">
          {/* Column 1: Brand & Socials */}
          <div className="lg:col-span-3">
            <PawWellLogo />
            <p className="mt-3 text-sm font-medium text-[#4F5A55]">
              {PAWWELL_DATA.brand.tagline}
            </p>

            <div className="mt-5 flex items-center gap-2.5">
              {socialItems.map((social) => (
                <a
                  key={social.name}
                  href={social.href}
                  onClick={(e) => {
                    e.preventDefault();
                    onNavClick('contact', '#contact');
                  }}
                  aria-label={social.name}
                  className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[#E7E8E3] bg-white text-[#17201D] transition-colors hover:border-[#073F2D] hover:text-[#073F2D]"
                >
                  {social.icon}
                </a>
              ))}
            </div>
          </div>

          {/* Column 2: Quick Links */}
          <div className="lg:col-span-2">
            <h3 className="text-sm font-bold text-[#17201D]">Quick Links</h3>
            <ul className="mt-4 space-y-2.5 text-sm text-[#6F7772]">
              {quickLinks.map((link) => (
                <li key={link.label}>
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

          {/* Column 3: Our Services */}
          <div className="lg:col-span-2">
            <h3 className="text-sm font-bold text-[#17201D]">Our Services</h3>
            <ul className="mt-4 space-y-2.5 text-sm text-[#6F7772]">
              {PAWWELL_DATA.services.items.map((service) => (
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

          {/* Column 4: Contact Us */}
          <div className="lg:col-span-3">
            <h3 className="text-sm font-bold text-[#17201D]">Contact Us</h3>
            <ul className="mt-4 space-y-3 text-sm text-[#6F7772]">
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#123F35]" aria-hidden="true" />
                <span>
                  {PAWWELL_DATA.brand.addressLine1}
                  <br />
                  {PAWWELL_DATA.brand.addressLine2}
                </span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="h-4 w-4 shrink-0 text-[#123F35]" aria-hidden="true" />
                <a
                  href={PAWWELL_DATA.brand.phoneHref}
                  className="font-medium text-[#17201D] transition-colors hover:text-[#073F2D]"
                >
                  {PAWWELL_DATA.brand.phoneDisplay}
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="h-4 w-4 shrink-0 text-[#123F35]" aria-hidden="true" />
                <a
                  href={PAWWELL_DATA.brand.emailHref}
                  className="transition-colors hover:text-[#073F2D]"
                >
                  {PAWWELL_DATA.brand.email}
                </a>
              </li>
              <li className="flex items-start gap-2.5">
                <Clock className="mt-0.5 h-4 w-4 shrink-0 text-[#123F35]" aria-hidden="true" />
                <span>
                  {PAWWELL_DATA.brand.hoursLine1}
                  <br />
                  {PAWWELL_DATA.brand.hoursLine2}
                </span>
              </li>
            </ul>
          </div>

          {/* Decorative Right Element */}
          <div className="hidden items-center justify-end gap-3 lg:col-span-2 lg:flex">
            <PawPrint className="h-9 w-9 text-[#C5CBC3]" aria-hidden="true" />
            <p className="font-script-hand text-2xl leading-[0.95] font-semibold text-[#17201D] -rotate-6">
              Pets
              <br />
              Make Life
              <br />
              Better ♡
            </p>
          </div>
        </div>

        {/* Bottom Legal Bar */}
        <div className="mt-12 flex flex-col items-start justify-between gap-3 border-t border-[#E7E8E3] pt-6 text-xs text-[#6F7772] sm:flex-row sm:items-center">
          <p>{PAWWELL_DATA.brand.copyright}</p>
          <div className="flex items-center gap-5">
            <button
              type="button"
              onClick={() => onOpenLegal('privacy')}
              className="transition-colors hover:text-[#073F2D]"
            >
              Privacy Policy
            </button>
            <span aria-hidden="true" className="text-[#D4D8D1]">
              |
            </span>
            <button
              type="button"
              onClick={() => onOpenLegal('terms')}
              className="transition-colors hover:text-[#073F2D]"
            >
              Terms of Service
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
