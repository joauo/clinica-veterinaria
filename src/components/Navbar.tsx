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
  const [isScrolled, setIsScrolled] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  useEffect(() => {
    const updateScroll = () => {
      const scrollTop = window.scrollY;
      setIsScrolled(scrollTop > 20);

      const docHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      const ratio = docHeight > 0 ? Math.min(1, Math.max(0, scrollTop / docHeight)) : 0;
      setScrollProgress(ratio);
    };

    updateScroll();
    window.addEventListener('scroll', updateScroll, { passive: true });
    window.addEventListener('resize', updateScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', updateScroll);
      window.removeEventListener('resize', updateScroll);
    };
  }, []);

  const whatsappHref = buildWhatsAppUrl(CLINIC_DATA.brand.whatsappDefaultMessage);

  return (
    <>
      {/* Espaçador fixo para evitar qualquer salto de layout quando a barra reduz ao rolar */}
      <div className="h-[74px]" aria-hidden="true" />

      <header
        className={`fixed top-0 right-0 left-0 z-40 border-b border-[#E7E8E3] bg-white/95 backdrop-blur-sm transition-shadow duration-300 ${
          isScrolled ? 'shadow-[0_8px_24px_-12px_rgba(23,32,29,0.18)]' : 'shadow-none'
        }`}
      >
        {/* Barra fina de progresso de leitura laranja no topo usando apenas transform: scaleX */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-0 right-0 left-0 h-[3px] overflow-hidden bg-transparent"
        >
          <div
            className="h-full w-full origin-left bg-[#B9684C]"
            style={{ transform: `scaleX(${scrollProgress})` }}
          />
        </div>

        <div
          className={`mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 transition-[height] duration-300 sm:px-6 lg:px-8 ${
            isScrolled ? 'h-[64px]' : 'h-[74px]'
          }`}
        >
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
                  <span
                    className={`absolute right-0 bottom-0 left-0 h-[2px] origin-center rounded-full bg-[#B9684C] transition-[transform,opacity] duration-200 ${
                      isActive ? 'scale-x-100 opacity-100' : 'scale-x-0 opacity-0'
                    }`}
                  />
                </a>
              );
            })}
          </nav>

          <div className="flex shrink-0 items-center gap-3">
            <a
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-whatsapp-hover hidden shrink-0 items-center gap-2 rounded-full bg-[#073F2D] px-5 py-2.5 text-[13px] font-semibold text-white whitespace-nowrap shadow-xs hover:bg-[#123F35] sm:inline-flex"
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
                className="btn-whatsapp-hover inline-flex min-h-[46px] w-full items-center justify-center gap-2 rounded-full bg-[#073F2D] px-5 py-3 text-sm font-semibold text-white hover:bg-[#123F35]"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                <span>Agendar no WhatsApp</span>
              </a>
            </div>
          </div>
        )}
      </header>
    </>
  );
}
