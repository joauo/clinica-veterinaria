import { MessageCircle } from 'lucide-react';
import { PAWWELL_CLINIC, buildWhatsAppUrl } from '../data/pawwellData';

export function AppointmentBanner() {
  const whatsappHref = buildWhatsAppUrl(PAWWELL_CLINIC.brand.whatsappDefaultMessage);

  return (
    <section className="relative overflow-hidden bg-[#073F2D] text-white">
      <div className="pointer-events-none absolute inset-y-0 right-0 w-full lg:w-[58%]">
        <img
          src={PAWWELL_CLINIC.ctaBanner.image}
          alt={PAWWELL_CLINIC.ctaBanner.imageAlt}
          referrerPolicy="no-referrer"
          className="h-full w-full object-cover object-center opacity-45 sm:opacity-75 lg:opacity-95"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-[#073F2D] via-[#073F2D]/85 to-transparent"
        />
      </div>

      <div className="relative z-10 mx-auto flex max-w-7xl flex-col items-start justify-between gap-6 px-4 py-14 sm:px-6 lg:flex-row lg:items-center lg:px-8 lg:py-16">
        <div className="max-w-lg">
          <p className="text-[11px] font-bold tracking-[0.2em] uppercase text-[#E9AE28]">
            {PAWWELL_CLINIC.ctaBanner.eyebrow}
          </p>
          <h2
            className="mt-2 font-serif-editorial text-2xl font-bold tracking-tight text-white sm:text-3xl lg:text-[2.2rem]"
            style={{ textWrap: 'balance' }}
          >
            {PAWWELL_CLINIC.ctaBanner.title}
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-white/85 sm:text-base">
            {PAWWELL_CLINIC.ctaBanner.description}
          </p>
        </div>

        <div className="flex items-center gap-8 lg:pr-44">
          <a
            href={whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[50px] items-center gap-2.5 rounded-full bg-white px-7 py-3.5 text-sm font-bold text-[#073F2D] whitespace-nowrap shadow-md transition-all hover:-translate-y-0.5 hover:bg-[#F8F7F3] sm:text-base"
          >
            <MessageCircle className="h-5 w-5" aria-hidden="true" />
            <span>{PAWWELL_CLINIC.ctaBanner.buttonLabel}</span>
          </a>
        </div>
      </div>

      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-6 bottom-6 z-10 hidden text-center xl:block"
      >
        <p className="font-script-hand whitespace-pre-line text-2xl leading-[0.95] font-semibold text-white/95 drop-shadow -rotate-6">
          {PAWWELL_CLINIC.ctaBanner.scriptCallout} ♡
        </p>
      </div>
    </section>
  );
}
