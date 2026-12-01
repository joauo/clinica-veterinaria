import { useEffect } from 'react';
import { CheckCircle2, MessageCircle, X } from 'lucide-react';
import { buildWhatsAppUrl, PAWWELL_CLINIC, type ServiceItem } from '../data/pawwellData';

interface ModalWrapperProps {
  open: boolean;
  onClose: () => void;
  titleId: string;
  children: React.ReactNode;
}

function ModalWrapper({ open, onClose, titleId, children }: ModalWrapperProps) {
  useEffect(() => {
    if (!open) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby={titleId}
      onClick={onClose}
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#17201D]/60 p-4 backdrop-blur-xs"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="relative max-h-[90vh] w-full max-w-lg overflow-y-auto rounded-2xl border border-[#E7E8E3] bg-white p-6 shadow-2xl sm:p-7"
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Fechar janela"
          className="absolute top-4 right-4 inline-flex h-9 w-9 items-center justify-center rounded-full border border-[#E7E8E3] bg-white text-[#6F7772] transition-colors hover:border-[#073F2D] hover:text-[#073F2D]"
        >
          <X className="h-4 w-4" />
        </button>
        {children}
      </div>
    </div>
  );
}

interface ServiceDetailModalProps {
  service: ServiceItem | null;
  onClose: () => void;
}

export function ServiceDetailModal({ service, onClose }: ServiceDetailModalProps) {
  return (
    <ModalWrapper open={Boolean(service)} onClose={onClose} titleId="service-detail-title">
      {service && (
        <div>
          <div className="overflow-hidden rounded-xl border border-[#E7E8E3]">
            <img
              src={service.image}
              alt={service.imageAlt}
              referrerPolicy="no-referrer"
              className="h-52 w-full object-cover"
            />
          </div>

          <p className="mt-4 text-[11px] font-bold tracking-[0.18em] uppercase text-[#B9684C]">
            PAWWELL CLÍNICA VETERINÁRIA
          </p>
          <h3
            id="service-detail-title"
            className="mt-1 font-serif-editorial text-2xl font-bold text-[#123F35]"
          >
            {service.title}
          </h3>

          <p className="mt-2.5 text-sm leading-relaxed text-[#4F5A55]">
            {service.details}
          </p>

          <div className="mt-4 flex items-start gap-2.5 rounded-xl bg-[#F8F7F3] p-4 text-xs font-medium text-[#17201D]">
            <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#073F2D]" aria-hidden="true" />
            <span>{service.highlightNote}</span>
          </div>

          <div className="mt-6 flex flex-wrap items-center justify-end gap-3">
            <button
              type="button"
              onClick={onClose}
              className="inline-flex min-h-[42px] items-center rounded-full border border-[#E7E8E3] px-4 py-2 text-xs font-semibold text-[#6F7772] hover:text-[#17201D]"
            >
              Fechar
            </button>
            <a
              href={buildWhatsAppUrl(service.whatsappMessage)}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[42px] items-center gap-2 rounded-full bg-[#073F2D] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#123F35]"
            >
              <MessageCircle className="h-4 w-4" aria-hidden="true" />
              <span>Agendar pelo WhatsApp</span>
            </a>
          </div>
        </div>
      )}
    </ModalWrapper>
  );
}

interface LegalModalProps {
  mode: 'privacy' | 'terms' | null;
  onClose: () => void;
}

export function LegalModal({ mode, onClose }: LegalModalProps) {
  return (
    <ModalWrapper open={Boolean(mode)} onClose={onClose} titleId="legal-modal-title">
      {mode === 'privacy' && (
        <div>
          <h3
            id="legal-modal-title"
            className="font-serif-editorial text-2xl font-bold text-[#123F35]"
          >
            Política de Privacidade
          </h3>
          <p className="mt-3 text-sm leading-relaxed text-[#4F5A55]">
            A PawWell Clínica Veterinária respeita a privacidade de seus clientes e tutores. As informações enviadas voluntariamente pelo WhatsApp são utilizadas exclusivamente para agendamento, atendimento clínico e acompanhamento dos pets.
          </p>
        </div>
      )}

      {mode === 'terms' && (
        <div>
          <h3
            id="legal-modal-title"
            className="font-serif-editorial text-2xl font-bold text-[#123F35]"
          >
            Termos de Uso
          </h3>
          <p className="mt-3 text-sm leading-relaxed text-[#4F5A55]">
            Este site tem caráter informativo e demonstrativo. Orientações clínicas definitivas e diagnósticos são realizados presencialmente pela equipe veterinária. Para emergências em Belém, entre em contato imediato pelo telefone {PAWWELL_CLINIC.brand.phoneDisplay}.
          </p>
        </div>
      )}
    </ModalWrapper>
  );
}
