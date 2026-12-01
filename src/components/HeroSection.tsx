import { motion, useReducedMotion } from 'motion/react';
import { ArrowDownRight, MessageCircle } from 'lucide-react';
import { PAWWELL_CLINIC, buildWhatsAppUrl } from '../data/pawwellData';

interface HeroSectionProps {
  onViewServices: () => void;
}

export function HeroSection({ onViewServices }: HeroSectionProps) {
  const prefersReduced = useReducedMotion();
  const whatsappHref = buildWhatsAppUrl(PAWWELL_CLINIC.brand.whatsappDefaultMessage);

  return (
    <section id="inicio" className="relative overflow-hidden bg-[#F8F7F3]">
      <div className="mx-auto grid max-w-7xl grid-cols-1 items-stretch lg:grid-cols-12">
        {/* Coluna Esquerda: Mensagem Emocional e CTAs */}
        <motion.div
          initial={prefersReduced ? { opacity: 0 } : { opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          className="relative z-20 flex flex-col justify-center px-4 py-12 sm:px-6 lg:col-span-6 lg:py-20 lg:pr-6 lg:pl-8"
        >
          <p className="text-[11px] font-bold tracking-[0.2em] uppercase text-[#B9684C] sm:text-xs">
            {PAWWELL_CLINIC.hero.eyebrow}
          </p>

          <h1
            className="mt-3 text-[2.35rem] leading-[1.06] font-extrabold tracking-tight text-[#123F35] sm:text-5xl lg:text-[3.4rem]"
            style={{ textWrap: 'balance' }}
          >
            <span className="block">{PAWWELL_CLINIC.hero.titleLine1}</span>
            <span className="block text-[#B9684C]">
              {PAWWELL_CLINIC.hero.titleHighlight}
            </span>
            <span className="block">{PAWWELL_CLINIC.hero.titleLine3}</span>
          </h1>

          <p className="mt-5 max-w-lg text-[15px] leading-relaxed text-[#5C6661] sm:text-[17px]">
            {PAWWELL_CLINIC.hero.description}
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3.5">
            <a
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[48px] items-center gap-2.5 rounded-full bg-[#073F2D] px-6 py-3 text-sm font-semibold text-white whitespace-nowrap shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#123F35] sm:text-[15px]"
            >
              <MessageCircle className="h-4 w-4" aria-hidden="true" />
              <span>{PAWWELL_CLINIC.hero.primaryCta}</span>
            </a>

            <button
              type="button"
              onClick={onViewServices}
              className="inline-flex min-h-[48px] items-center gap-2 rounded-full border border-[#D4D8D1] bg-white px-6 py-3 text-sm font-semibold text-[#17201D] whitespace-nowrap transition-all duration-200 hover:-translate-y-0.5 hover:border-[#073F2D]/40 hover:text-[#073F2D] sm:text-[15px]"
            >
              <span>{PAWWELL_CLINIC.hero.secondaryCta}</span>
              <ArrowDownRight className="h-4 w-4 text-[#B9684C]" aria-hidden="true" />
            </button>
          </div>
        </motion.div>

        {/* Coluna Direita: Fotografia com degradê */}
        <motion.div
          initial={prefersReduced ? { opacity: 0 } : { opacity: 0, scale: 1.02 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="relative min-h-[340px] sm:min-h-[430px] lg:col-span-6 lg:min-h-[540px]"
        >
          <img
            src={PAWWELL_CLINIC.hero.image}
            alt={PAWWELL_CLINIC.hero.imageAlt}
            referrerPolicy="no-referrer"
            className="h-full w-full object-cover object-center lg:absolute lg:inset-0"
          />

          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 left-0 hidden w-28 bg-gradient-to-r from-[#F8F7F3] via-[#F8F7F3]/75 to-transparent lg:block"
          />

          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 top-0 h-14 bg-gradient-to-b from-[#F8F7F3] to-transparent lg:hidden"
          />

          <div
            aria-hidden="true"
            className="pointer-events-none absolute top-10 right-5 hidden rounded-xl bg-white/85 px-4 py-2.5 text-center shadow-sm backdrop-blur-xs xl:block"
          >
            <p className="font-script-hand whitespace-pre-line text-[22px] leading-[1.05] font-semibold text-[#17201D] -rotate-3">
              {PAWWELL_CLINIC.hero.scriptCallout} ♡
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
