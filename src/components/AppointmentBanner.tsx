import { ArrowRight } from 'lucide-react';
import { PAWWELL_DATA } from '../data/pawwellData';

interface AppointmentBannerProps {
  onBookAppointment: () => void;
}

export function AppointmentBanner({ onBookAppointment }: AppointmentBannerProps) {
  return (
    <section className="relative overflow-hidden bg-[#073F2D] text-white">
      {/* Right-aligned sunlit corgi background image */}
      <div className="pointer-events-none absolute inset-y-0 right-0 w-full lg:w-[58%]">
        <img
          src={PAWWELL_DATA.ctaBanner.image}
          alt={PAWWELL_DATA.ctaBanner.imageAlt}
          referrerPolicy="no-referrer"
          className="h-full w-full object-cover object-center opacity-45 sm:opacity-75 lg:opacity-95"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-[#073F2D] via-[#073F2D]/85 to-transparent"
        />
      </div>

      <div className="relative z-10 mx-auto flex max-w-7xl flex-col items-start justify-between gap-6 px-4 py-12 sm:px-6 lg:flex-row lg:items-center lg:px-8 lg:py-14">
        <div className="max-w-lg">
          <p className="text-[11px] font-bold tracking-[0.2em] uppercase text-[#E9AE28]">
            {PAWWELL_DATA.ctaBanner.eyebrow}
          </p>
          <h2 className="mt-2 font-serif-editorial text-2xl font-bold tracking-tight text-white sm:text-3xl lg:text-[2.1rem]">
            {PAWWELL_DATA.ctaBanner.title}
          </h2>
          <p className="mt-2.5 text-sm leading-relaxed text-white/85">
            {PAWWELL_DATA.ctaBanner.description}
          </p>
        </div>

        <div className="flex items-center gap-8 lg:pr-44">
          <button
            type="button"
            onClick={onBookAppointment}
            className="inline-flex min-h-[46px] items-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-semibold text-[#073F2D] whitespace-nowrap shadow-md transition-all hover:-translate-y-0.5 hover:bg-[#F8F7F3]"
          >
            <span>{PAWWELL_DATA.ctaBanner.buttonLabel}</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
      </div>

      {/* Decorative handwritten phrase on right corner */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-6 bottom-5 z-10 hidden text-center xl:block"
      >
        <p className="font-script-hand text-2xl leading-[0.95] font-semibold text-white/95 drop-shadow -rotate-6">
          {PAWWELL_DATA.ctaBanner.scriptLine1}
          <br />
          {PAWWELL_DATA.ctaBanner.scriptLine2}
          <br />
          {PAWWELL_DATA.ctaBanner.scriptLine3}
          <br />
          {PAWWELL_DATA.ctaBanner.scriptLine4} ♡
        </p>
      </div>
    </section>
  );
}
