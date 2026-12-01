import { motion, useReducedMotion } from 'motion/react';
import { Check, MessageCircle, Phone, Siren } from 'lucide-react';
import { PAWWELL_CLINIC, buildWhatsAppUrl } from '../data/pawwellData';

export function EmergencySection() {
  const prefersReduced = useReducedMotion();
  const whatsappEmergencyHref = buildWhatsAppUrl(
    PAWWELL_CLINIC.emergencyBanner.whatsappMessage
  );

  return (
    <section
      aria-label="Atendimento de Emergência 24 horas"
      className="relative overflow-hidden bg-[#073F2D] text-white"
    >
      <div className="mx-auto grid max-w-7xl grid-cols-1 items-stretch lg:grid-cols-12">
        {/* Texto de urgência e botão grande de WhatsApp */}
        <motion.div
          initial={prefersReduced ? { opacity: 0 } : { opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          className="relative z-10 flex flex-col justify-center px-4 py-14 sm:px-6 lg:col-span-7 lg:py-16 lg:pr-10 lg:pl-8"
        >
          <div className="inline-flex w-fit items-center gap-2 text-xs font-bold tracking-[0.18em] uppercase text-[#E9AE28]">
            <Siren className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>{PAWWELL_CLINIC.emergencyBanner.badge}</span>
          </div>

          <h2
            className="mt-3 font-serif-editorial text-2xl leading-tight font-bold text-white sm:text-3xl lg:text-[2.35rem]"
            style={{ textWrap: 'balance' }}
          >
            {PAWWELL_CLINIC.emergencyBanner.headline}
          </h2>

          <p className="mt-4 max-w-2xl text-sm leading-relaxed text-white/85 sm:text-base">
            {PAWWELL_CLINIC.emergencyBanner.description}
          </p>

          <ul className="mt-6 space-y-2.5 text-sm text-white/90">
            {PAWWELL_CLINIC.emergencyBanner.bullets.map((bullet) => (
              <li key={bullet} className="flex items-start gap-2.5">
                <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#E9AE28]" aria-hidden="true" />
                <span>{bullet}</span>
              </li>
            ))}
          </ul>

          <div className="mt-8 flex flex-wrap items-center gap-4">
            <a
              href={whatsappEmergencyHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[52px] items-center gap-2.5 rounded-full bg-[#B9684C] px-7 py-3.5 text-sm font-bold text-white shadow-md transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#a65a40] sm:text-base"
            >
              <MessageCircle className="h-5 w-5" aria-hidden="true" />
              <span>{PAWWELL_CLINIC.emergencyBanner.ctaLabel}</span>
            </a>

            <a
              href={PAWWELL_CLINIC.brand.phoneHref}
              className="inline-flex min-h-[52px] items-center gap-2 rounded-full border border-white/30 bg-white/10 px-6 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-white/20"
            >
              <Phone className="h-4 w-4" aria-hidden="true" />
              <span>{PAWWELL_CLINIC.emergencyBanner.secondaryPhoneLabel}</span>
            </a>
          </div>
        </motion.div>

        {/* Foto de pronto-atendimento à direita */}
        <div className="relative min-h-[280px] lg:col-span-5 lg:min-h-[420px]">
          <img
            src={PAWWELL_CLINIC.emergencyBanner.image}
            alt={PAWWELL_CLINIC.emergencyBanner.imageAlt}
            referrerPolicy="no-referrer"
            className="h-full w-full object-cover"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#073F2D] via-[#073F2D]/25 to-transparent lg:w-32"
          />
        </div>
      </div>
    </section>
  );
}
