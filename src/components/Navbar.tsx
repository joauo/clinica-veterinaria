import { useState, useEffect } from 'react';
import { Menu, MessageCircle, X } from 'lucide-react';
import { CLINIC_DATA, buildWhatsAppUrl } from '../data';
import { PawWellLogo } from './PawWellLogo';

interface NavbarProps {
  activeNav: string;
  onNavClick: (id: string, href: string) => void;
}

export function Navbar({ activeNav, onNavClick }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const whatsappHref = buildWhatsAppUrl(CLINIC_DATA.brand.whatsappDefaultMessage);

  return (
    <header className="sticky top-0 z-40 border-b border-[#E7E8E3] bg-white/95 backdrop-blur-sm">
      <div className="mx-auto flex h-[74px] max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        <a
          href="#inicio"
          onClick={(e) => {
            e.preventDefault();
            onNavClick('inicio', '#inicio');
          }}
          className="shrink-0"
        >
          <PawWellLogo />
        </a>

        <nav
          aria-label="Navegação principal"
          className="hidden items-center gap-5 lg:flex xl:gap-6"
        >
          {CLINIC_DATA.navLinks.map((link) => {
            const isActive = activeNav === link.id;
            return (
              <a
                key={link.id}
                href={link.href}
                onClick={(e) => {
                  e.preventDefault();
                  onNavClick(link.id, link.href);
                }}
                className={`relative py-2 text-[14px] font-medium whitespace-nowrap shrink-0 transition-colors ${
                  isActive
                    ? 'font-semibold text-[#B9684C]'
                    : 'text-[#17201D] hover:text-[#B9684C]'
                }`}
              >
                {link.label}
                {isActive && (
                  <span className="absolute right-0 bottom-0 left-0 h-[2px] rounded-full bg-[#B9684C]" />
                )}
              </a>
            );
          })}
        </nav>

        <div className="flex shrink-0 items-center gap-3">
          <a
            href={whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden shrink-0 items-center gap-2 rounded-full bg-[#073F2D] px-5 py-2.5 text-[13px] font-semibold text-white whitespace-nowrap shadow-xs transition-all hover:bg-[#123F35] sm:inline-flex"
          >
            <MessageCircle className="h-4 w-4" aria-hidden="true" />
            <span>Agendar no WhatsApp</span>
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Fechar menu' : 'Abrir menu'}
            aria-expanded={mobileOpen}
            className="inline-flex h-11 w-11 items-center justify-center rounded-lg border border-[#E7E8E3] text-[#17201D] lg:hidden"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="border-t border-[#E7E8E3] bg-white px-5 py-5 lg:hidden">
          <nav className="flex flex-col space-y-1.5">
            {CLINIC_DATA.navLinks.map((link) => {
              const isActive = activeNav === link.id;
              return (
                <a
                  key={link.id}
                  href={link.href}
                  onClick={(e) => {
                    e.preventDefault();
                    setMobileOpen(false);
                    onNavClick(link.id, link.href);
                  }}
                  className={`rounded-lg px-3 py-2.5 text-base font-medium transition-colors ${
                    isActive
                      ? 'bg-[#F8F7F3] font-semibold text-[#B9684C]'
                      : 'text-[#17201D] hover:bg-[#F8F7F3]'
                  }`}
                >
                  {link.label}
                </a>
              );
            })}
          </nav>

          <div className="mt-4 border-t border-[#E7E8E3] pt-4">
            <a
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[46px] w-full items-center justify-center gap-2 rounded-full bg-[#073F2D] px-5 py-3 text-sm font-semibold text-white"
            >
              <MessageCircle className="h-4 w-4" aria-hidden="true" />
              <span>Agendar no WhatsApp</span>
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
