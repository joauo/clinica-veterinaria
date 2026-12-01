import { MessageCircle } from 'lucide-react';
import { CLINIC_DATA, buildWhatsAppUrl } from '../data';
import { ClinicImage } from './ClinicImage';
import { Reveal } from './Reveal';

export function AppointmentBanner() {
  const whatsappHref = buildWhatsAppUrl(CLINIC_DATA.brand.whatsappDefaultMessage);

  return (
    <section className="relative overflow-hidden bg-[#073F2D] text-white">
      {/* Imagem de fundo totalmente estática sem animação de entrada ou hover */}
      <div className="pointer-events-none absolute inset-y-0 right-0 w-full lg:w-[56%]">
        <ClinicImage
          src={CLINIC_DATA.ctaBanner.image}
          alt={CLINIC_DATA.ctaBanner.imageAlt}
          className="h-full w-full bg-[#073F2D]"
          imgClassName="opacity-45 sm:opacity-75 lg:opacity-95"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-[#073F2D] via-[#073F2D]/85 to-transparent"
        />
      </div>

      <div className="relative z-10 mx-auto flex max-w-7xl flex-col items-start justify-between gap-6 px-4 py-12 sm:px-6 sm:py-14 lg:flex-row lg:items-center lg:px-8 lg:py-16">
        <div className="max-w-lg">
          <Reveal delayMs={0}>
            <p className="text-xs font-bold tracking-[0.2em] uppercase text-[#E9AE28]">
              {CLINIC_DATA.ctaBanner.eyebrow}
            </p>
          </Reveal>
          <Reveal delayMs={80}>
            <h2
              className="mt-2 font-serif-editorial text-2xl font-bold tracking-tight text-white sm:text-3xl lg:text-[2.2rem]"
              style={{ textWrap: 'balance' }}
            >
              {CLINIC_DATA.ctaBanner.title}
            </h2>
          </Reveal>
          <Reveal delayMs={160}>
            <p className="mt-3 text-base leading-relaxed text-white/90">
              {CLINIC_DATA.ctaBanner.description}
            </p>
          </Reveal>
        </div>

        <Reveal delayMs={160} className="shrink-0">
          <a
            href={whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-whatsapp-hover inline-flex min-h-[50px] items-center gap-2.5 rounded-full bg-white px-7 py-3.5 text-[15px] font-bold text-[#073F2D] whitespace-nowrap shadow-md hover:bg-[#EAE8E1]"
          >
            <MessageCircle className="h-5 w-5 shrink-0" aria-hidden="true" />
            <span>{CLINIC_DATA.ctaBanner.buttonLabel}</span>
          </a>
        </Reveal>
      </div>
    </section>
  );
}
