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
    <section
      id="inicio"
      className="relative flex min-h-[540px] items-center overflow-hidden bg-[#17201D] sm:min-h-[600px] lg:min-h-[640px]"
    >
      {/* Imagem de fundo em tela cheia */}
      <motion.div
        initial={prefersReduced ? { opacity: 1 } : { opacity: 0.92, scale: 1.03 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
        className="absolute inset-0"
      >
        <img
          src={PAWWELL_CLINIC.hero.image}
          alt={PAWWELL_CLINIC.hero.imageAlt}
          referrerPolicy="no-referrer"
          className="h-full w-full object-cover object-[68%_22%] sm:object-[64%_22%]"
        />

        {/* Overlay escura sutil e neutra: deixa a foto visível mantendo contraste no texto */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-black/25"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-black/65 via-black/30 to-transparent"
        />
      </motion.div>

      {/* Conteúdo principal sobre a imagem */}
      <div className="relative z-10 mx-auto w-full max-w-7xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8 lg:py-24">
        <motion.div
          initial={prefersReduced ? { opacity: 0 } : { opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          className="max-w-2xl"
        >
          <p className="text-[11px] font-bold tracking-[0.22em] uppercase text-[#E9AE28] sm:text-xs">
            {PAWWELL_CLINIC.hero.eyebrow}
          </p>

          <h1
            className="mt-3.5 text-[2.35rem] leading-[1.06] font-extrabold tracking-tight text-white drop-shadow-xs sm:text-5xl lg:text-[3.65rem]"
            style={{ textWrap: 'balance' }}
          >
            <span className="block">{PAWWELL_CLINIC.hero.titleLine1}</span>
            <span className="block text-[#F4C7A9]">
              {PAWWELL_CLINIC.hero.titleHighlight}
            </span>
            <span className="block">{PAWWELL_CLINIC.hero.titleLine3}</span>
          </h1>

          <p className="mt-5 max-w-xl text-[15px] leading-relaxed text-[#F8F7F3]/90 sm:text-lg">
            {PAWWELL_CLINIC.hero.description}
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3.5 sm:gap-4">
            <a
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[50px] items-center gap-2.5 rounded-full bg-white px-7 py-3.5 text-sm font-bold text-[#073F2D] whitespace-nowrap shadow-lg transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#F8F7F3] sm:text-[15px]"
            >
              <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>{PAWWELL_CLINIC.hero.primaryCta}</span>
            </a>

            <button
              type="button"
              onClick={onViewServices}
              className="inline-flex min-h-[50px] items-center gap-2 rounded-full border border-white/55 bg-black/30 px-6 py-3.5 text-sm font-semibold text-white whitespace-nowrap backdrop-blur-xs transition-all duration-200 hover:-translate-y-0.5 hover:border-white hover:bg-black/45 sm:text-[15px]"
            >
              <span>{PAWWELL_CLINIC.hero.secondaryCta}</span>
              <ArrowDownRight className="h-4 w-4 text-[#E9AE28]" aria-hidden="true" />
            </button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
