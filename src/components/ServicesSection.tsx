import {
  Cross,
  FlaskConical,
  MessageCircle,
  Scissors,
  Stethoscope,
  Syringe,
} from 'lucide-react';
import { CLINIC_DATA, buildWhatsAppUrl, type ServiceItem } from '../data';
import { ClinicImage } from './ClinicImage';
import { Reveal } from './Reveal';

interface ServicesSectionProps {
  onSelectService: (service: ServiceItem) => void;
}

function ToothIcon({ className = '' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d="M7 3C4.8 3 3 4.8 3 7.5C3 10.6 4.4 13.5 5.6 17.5C6.2 19.6 7.1 21 8.3 21C9.5 21 10 18.8 10.6 16.5C11 15 11.4 14.5 12 14.5C12.6 14.5 13 15 13.4 16.5C14 18.8 14.5 21 15.7 21C16.9 21 17.8 19.6 18.4 17.5C19.6 13.5 21 10.6 21 7.5C21 4.8 19.2 3 17 3C15.1 3 13.8 4 12 4C10.2 4 8.9 3 7 3Z" />
    </svg>
  );
}

function ServiceIcon({ icon }: { icon: ServiceItem['icon'] }) {
  switch (icon) {
    case 'stethoscope':
      return <Stethoscope className="h-5 w-5" strokeWidth={1.8} aria-hidden="true" />;
    case 'syringe':
      return <Syringe className="h-5 w-5" strokeWidth={1.8} aria-hidden="true" />;
    case 'cross':
      return <Cross className="h-5 w-5" strokeWidth={1.8} aria-hidden="true" />;
    case 'tooth':
      return <ToothIcon className="h-5 w-5" />;
    case 'flask':
      return <FlaskConical className="h-5 w-5" strokeWidth={1.8} aria-hidden="true" />;
    case 'scissors':
      return <Scissors className="h-5 w-5" strokeWidth={1.8} aria-hidden="true" />;
  }
}

export function ServicesSection({ onSelectService }: ServicesSectionProps) {
  return (
    <section id="servicos" className="bg-white py-10 sm:py-12 lg:py-14">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <Reveal delayMs={0}>
            <p className="text-xs font-bold tracking-[0.2em] uppercase text-[#B9684C]">
              {CLINIC_DATA.services.eyebrow}
            </p>
          </Reveal>
          <Reveal delayMs={80}>
            <h2
              className="mt-2 font-serif-editorial text-2xl font-bold tracking-tight text-[#123F35] sm:text-3xl lg:text-[2.2rem]"
              style={{ textWrap: 'balance' }}
            >
              {CLINIC_DATA.services.title}
            </h2>
          </Reveal>
          <Reveal delayMs={160}>
            <p className="mt-3 text-base leading-relaxed text-[#3D4742]">
              {CLINIC_DATA.services.subtitle}
            </p>
          </Reveal>
        </div>

        {/* Grade equilibrada: card entra em sequência; foto fica totalmente parada; ícone e card animam no hover desktop */}
        <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {CLINIC_DATA.services.items.map((service, idx) => (
            <Reveal key={service.id} delayMs={idx * 80} className="h-full">
              <article className="card-hover-lift group flex h-full flex-col overflow-hidden rounded-2xl border border-[#E7E8E3] bg-white shadow-[0_6px_22px_-12px_rgba(23,32,29,0.1)]">
                <ClinicImage
                  src={service.image}
                  alt={service.imageAlt ?? service.title}
                  className="aspect-[4/3] w-full"
                />

                <div className="relative flex flex-1 flex-col justify-between px-6 pt-8 pb-6">
                  <div className="service-icon-hover absolute -top-5 left-6 flex h-11 w-11 items-center justify-center rounded-full border border-[#E7E8E3] bg-white text-[#123F35] shadow-sm">
                    <ServiceIcon icon={service.icon} />
                  </div>

                  <div>
                    <h3 className="font-sans-ui text-lg leading-snug font-bold text-[#17201D]">
                      {service.title}
                    </h3>
                    <p className="mt-2 text-base leading-relaxed text-[#3D4742]">
                      {service.description}
                    </p>
                  </div>

                  <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-[#E7E8E3]/80 pt-4">
                    <a
                      href={buildWhatsAppUrl(service.whatsappMessage)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-whatsapp-hover inline-flex min-h-[42px] items-center gap-2 rounded-full bg-[#073F2D] px-4 py-2 text-sm font-semibold text-white hover:bg-[#123F35]"
                    >
                      <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
                      <span>Agendar no WhatsApp</span>
                    </a>

                    <button
                      type="button"
                      onClick={() => onSelectService(service)}
                      className="inline-flex min-h-[40px] items-center text-sm font-semibold text-[#55615B] underline-offset-4 transition-colors hover:text-[#B9684C] hover:underline"
                    >
                      Detalhes
                    </button>
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
