import { motion, useReducedMotion } from 'motion/react';
import {
  ArrowRight,
  Play,
  PawPrint,
  HeartPulse,
  Syringe,
  ShieldCheck,
} from 'lucide-react';
import { PAWWELL_DATA } from '../data/pawwellData';

interface HeroSectionProps {
  onBookAppointment: () => void;
  onWatchVideo: () => void;
}

const BENEFIT_ICONS = {
  paw: PawPrint,
  heart: HeartPulse,
  syringe: Syringe,
  home: ShieldCheck,
};

export function HeroSection({ onBookAppointment, onWatchVideo }: HeroSectionProps) {
  const prefersReduced = useReducedMotion();

  return (
    <section
      id="home"
      className="relative overflow-hidden bg-[#F8F7F3]"
    >
      <div className="mx-auto grid max-w-7xl grid-cols-1 items-stretch lg:grid-cols-12">
        {/* Left Content Column (approx 45%) */}
        <motion.div
          initial={prefersReduced ? { opacity: 0 } : { opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          className="relative z-20 flex flex-col justify-center px-4 py-12 sm:px-6 lg:col-span-6 lg:py-16 lg:pr-4 lg:pl-8"
        >
          <p className="text-[11px] font-bold tracking-[0.2em] uppercase text-[#B9684C] sm:text-xs">
            {PAWWELL_DATA.hero.eyebrow}
          </p>

          <h1
            className="mt-3 text-[2.35rem] leading-[1.06] font-extrabold tracking-tight text-[#123F35] sm:text-5xl lg:text-[3.35rem]"
            style={{ textWrap: 'balance' }}
          >
            <span className="block">{PAWWELL_DATA.hero.titleLine1}</span>
            <span className="block text-[#B9684C]">
              {PAWWELL_DATA.hero.titleHighlight}
            </span>
            <span className="block">{PAWWELL_DATA.hero.titleLine3}</span>
          </h1>

          <p className="mt-4 max-w-md text-[15px] leading-relaxed text-[#6F7772] sm:text-base">
            {PAWWELL_DATA.hero.description}
          </p>

          {/* CTA Buttons */}
          <div className="mt-7 flex flex-wrap items-center gap-3.5">
            <button
              type="button"
              onClick={onBookAppointment}
              className="inline-flex min-h-[46px] items-center gap-2.5 rounded-full bg-[#073F2D] px-6 py-3 text-sm font-semibold text-white whitespace-nowrap shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#123F35]"
            >
              <span>{PAWWELL_DATA.hero.primaryCta}</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>

            <button
              type="button"
              onClick={onWatchVideo}
              className="inline-flex min-h-[46px] items-center gap-2.5 rounded-full border border-[#D8DCD5] bg-white px-5 py-2.5 text-sm font-semibold text-[#17201D] whitespace-nowrap transition-all duration-200 hover:-translate-y-0.5 hover:border-[#073F2D]/40 hover:text-[#073F2D]"
            >
              <span className="flex h-7 w-7 items-center justify-center rounded-full border border-[#17201D]/25 text-[#17201D]">
                <Play className="h-3 w-3 fill-current ml-0.5" aria-hidden="true" />
              </span>
              <span>{PAWWELL_DATA.hero.secondaryCta}</span>
            </button>
          </div>

          {/* Four Benefit Highlights */}
          <div className="mt-10 grid grid-cols-2 gap-x-4 gap-y-5 border-t border-[#E7E8E3] pt-7 sm:grid-cols-4">
            {PAWWELL_DATA.hero.benefits.map((item) => {
              const Icon = BENEFIT_ICONS[item.icon];
              return (
                <div key={item.label} className="flex flex-col items-start gap-2">
                  <Icon
                    className="h-6 w-6 text-[#123F35]"
                    strokeWidth={1.6}
                    aria-hidden="true"
                  />
                  <span className="whitespace-pre-line text-xs leading-snug font-semibold text-[#17201D]">
                    {item.label}
                  </span>
                </div>
              );
            })}
          </div>
        </motion.div>

        {/* Right Photography Column (approx 55%) */}
        <motion.div
          initial={prefersReduced ? { opacity: 0 } : { opacity: 0, scale: 1.02 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="relative min-h-[340px] sm:min-h-[420px] lg:col-span-6 lg:min-h-[540px]"
        >
          <img
            src={PAWWELL_DATA.hero.image}
            alt={PAWWELL_DATA.hero.imageAlt}
            referrerPolicy="no-referrer"
            className="h-full w-full object-cover object-center lg:absolute lg:inset-0"
          />

          {/* Warm gradient blend on left edge */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 left-0 hidden w-28 bg-gradient-to-r from-[#F8F7F3] via-[#F8F7F3]/75 to-transparent lg:block"
          />

          {/* Subtle bottom warm gradient on mobile */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 top-0 h-16 bg-gradient-to-b from-[#F8F7F3] to-transparent lg:hidden"
          />

          {/* Subtle paw decorations & handwritten phrase on right edge */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute top-10 right-5 hidden rounded-xl bg-white/80 px-3.5 py-2 text-center shadow-sm backdrop-blur-xs xl:block"
          >
            <p className="font-script-hand text-[22px] leading-[1.05] font-semibold text-[#17201D] -rotate-3">
              {PAWWELL_DATA.hero.scriptCalloutLine1} ♡
              <br />
              {PAWWELL_DATA.hero.scriptCalloutLine2}
              <br />
              {PAWWELL_DATA.hero.scriptCalloutLine3}
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
