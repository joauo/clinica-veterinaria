import { useState, useEffect } from 'react';
import { ArrowRight, Menu, Phone, Search, X } from 'lucide-react';
import { PAWWELL_DATA } from '../data/pawwellData';
import { PawWellLogo } from './PawWellLogo';

interface NavbarProps {
  activeNav: string;
  onNavClick: (id: string, href: string) => void;
  onBookAppointment: () => void;
  onOpenSearch: () => void;
}

export function Navbar({
  activeNav,
  onNavClick,
  onBookAppointment,
  onOpenSearch,
}: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  return (
    <header className="sticky top-0 z-40 border-b border-[#E7E8E3] bg-white/95 backdrop-blur-sm">
      <div className="mx-auto flex h-[74px] max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        {/* Left: Brand */}
        <a
          href="#home"
          onClick={(e) => {
            e.preventDefault();
            onNavClick('home', '#home');
          }}
          className="shrink-0"
        >
          <PawWellLogo />
        </a>

        {/* Center: Navigation Links */}
        <nav aria-label="Primary navigation" className="hidden items-center gap-6 lg:flex xl:gap-7">
          {PAWWELL_DATA.navLinks.map((link) => {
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
                    ? 'text-[#B9684C] font-semibold'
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

        {/* Right: Search, Phone & Primary CTA */}
        <div className="flex items-center gap-3 sm:gap-4 shrink-0">
          <button
            type="button"
            onClick={onOpenSearch}
            aria-label="Search services and pet care tips"
            className="inline-flex h-10 w-10 items-center justify-center rounded-full text-[#17201D] transition-colors hover:bg-[#F8F7F3] hover:text-[#073F2D]"
          >
            <Search className="h-[18px] w-[18px]" strokeWidth={1.8} />
          </button>

          <a
            href={PAWWELL_DATA.brand.phoneHref}
            className="hidden items-center gap-1.5 text-[14px] font-semibold text-[#17201D] whitespace-nowrap shrink-0 transition-colors hover:text-[#073F2D] xl:inline-flex"
          >
            <Phone className="h-4 w-4 text-[#073F2D]" strokeWidth={2} aria-hidden="true" />
            <span>{PAWWELL_DATA.brand.phoneDisplay}</span>
          </a>

          <button
            type="button"
            onClick={onBookAppointment}
            className="hidden items-center gap-2 rounded-full bg-[#073F2D] px-5 py-2.5 text-[13px] font-semibold text-white whitespace-nowrap shrink-0 transition-all hover:bg-[#123F35] sm:inline-flex"
          >
            <span>Book Appointment</span>
            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-[#E7E8E3] text-[#17201D] lg:hidden"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="border-t border-[#E7E8E3] bg-white px-5 py-5 lg:hidden">
          <nav className="flex flex-col space-y-2">
            {PAWWELL_DATA.navLinks.map((link) => {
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
                  className={`rounded-lg px-3 py-2.5 text-[15px] font-medium transition-colors ${
                    isActive
                      ? 'bg-[#F8F7F3] text-[#B9684C] font-semibold'
                      : 'text-[#17201D] hover:bg-[#F8F7F3]'
                  }`}
                >
                  {link.label}
                </a>
              );
            })}
          </nav>

          <div className="mt-4 flex flex-col gap-3 border-t border-[#E7E8E3] pt-4">
            <a
              href={PAWWELL_DATA.brand.phoneHref}
              className="inline-flex items-center gap-2 px-3 py-1.5 text-sm font-semibold text-[#17201D]"
            >
              <Phone className="h-4 w-4 text-[#073F2D]" aria-hidden="true" />
              <span>{PAWWELL_DATA.brand.phoneDisplay}</span>
            </a>
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onBookAppointment();
              }}
              className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-full bg-[#073F2D] px-5 py-2.5 text-sm font-semibold text-white"
            >
              <span>Book Appointment</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
