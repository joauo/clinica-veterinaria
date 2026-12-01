import { MessageCircle } from 'lucide-react';
import { PAWWELL_CLINIC, buildWhatsAppUrl } from '../data/pawwellData';

export function FloatingWhatsApp() {
  const whatsappHref = buildWhatsAppUrl(PAWWELL_CLINIC.brand.whatsappDefaultMessage);

  return (
    <a
      href={whatsappHref}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Falar com a PawWell no WhatsApp"
      title="Falar com a PawWell no WhatsApp"
      className="fixed right-4 bottom-4 z-50 inline-flex h-12 items-center gap-2 rounded-full bg-[#073F2D] px-4 text-sm font-semibold text-white shadow-[0_12px_28px_rgba(7,63,45,0.35)] ring-2 ring-white transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#123F35] sm:right-6 sm:bottom-6 sm:px-5"
    >
      <MessageCircle className="h-5 w-5 shrink-0" aria-hidden="true" />
      <span className="whitespace-nowrap">WhatsApp 24h</span>
    </a>
  );
}
