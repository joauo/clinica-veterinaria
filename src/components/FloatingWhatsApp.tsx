import { MessageCircle } from 'lucide-react';
import { CLINIC_DATA, buildWhatsAppUrl } from '../data';

export function FloatingWhatsApp() {
  const whatsappHref = buildWhatsAppUrl(CLINIC_DATA.brand.whatsappDefaultMessage);

  return (
    <div className="fixed right-4 bottom-4 z-50 sm:right-6 sm:bottom-6">
      <span
        aria-hidden="true"
        className="animate-whatsapp-pulse pointer-events-none absolute inset-0 rounded-full bg-[#073F2D]"
      />
      <a
        href={whatsappHref}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`Falar com a ${CLINIC_DATA.brand.fullName} no WhatsApp`}
        title="Falar com a clínica"
        className="btn-whatsapp-hover relative inline-flex h-12 w-12 items-center justify-center gap-2 rounded-full bg-[#073F2D] text-sm font-semibold text-white shadow-[0_12px_28px_rgba(7,63,45,0.35)] ring-2 ring-white hover:bg-[#123F35] sm:w-auto sm:px-5"
      >
        <MessageCircle className="h-5 w-5 shrink-0" aria-hidden="true" />
        <span className="hidden whitespace-nowrap sm:inline">Falar com a clínica</span>
      </a>
    </div>
  );
}
