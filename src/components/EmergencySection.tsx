import { Check, MessageCircle, Phone, Siren } from 'lucide-react';
import { CLINIC_DATA, buildTelUrl, buildWhatsAppUrl } from '../data';
import { ClinicImage } from './ClinicImage';
import { Reveal } from './Reveal';

export function EmergencySection() {
  if (!CLINIC_DATA.plantao24h) {
    return null;
  }

  const whatsappEmergencyHref = buildWhatsAppUrl(
    CLINIC_DATA.emergencyBanner.whatsappMessage
  );
  const phoneHref = buildTelUrl(CLINIC_DATA.brand.phoneRaw);

  return (
    <section
      aria-label="Atendimento de Emergência 24 horas"
      className="bg-[#073F2D] py-12 text-white sm:py-14 lg:py-16"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-10">
          {/* Texto de urgência e botão grande de WhatsApp */}
          <Reveal className="lg:col-span-7">
            <div className="inline-flex w-fit items-center gap-2 text-xs font-bold tracking-[0.18em] uppercase text-[#E9AE28]">
              <Siren className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>{CLINIC_DATA.emergencyBanner.badge}</span>
            </div>

            <h2
              className="mt-3 font-serif-editorial text-2xl leading-tight font-bold text-white sm:text-3xl lg:text-[2.25rem]"
              style={{ textWrap: 'balance' }}
            >
              {CLINIC_DATA.emergencyBanner.headline}
            </h2>

            <p className="mt-4 max-w-2xl text-base leading-relaxed text-white/90">
              {CLINIC_DATA.emergencyBanner.description}
            </p>

            <ul className="mt-5 space-y-2.5 text-base text-white/95">
              {CLINIC_DATA.emergencyBanner.bullets.map((bullet) => (
                <li key={bullet} className="flex items-start gap-2.5">
                  <Check
                    className="mt-1 h-4 w-4 shrink-0 text-[#E9AE28]"
                    aria-hidden="true"
                  />
                  <span>{bullet}</span>
                </li>
              ))}
            </ul>

            <div className="mt-7 flex flex-col items-stretch gap-3.5 sm:flex-row sm:flex-wrap sm:items-center sm:gap-4">
              <a
                href={whatsappEmergencyHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[50px] items-center justify-center gap-2.5 rounded-full bg-[#B9684C] px-7 py-3.5 text-[15px] font-bold text-white shadow-md transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#a65a40]"
              >
                <MessageCircle className="h-5 w-5 shrink-0" aria-hidden="true" />
                <span>{CLINIC_DATA.emergencyBanner.ctaLabel}</span>
              </a>

              <a
                href={phoneHref}
                className="inline-flex min-h-[50px] items-center justify-center gap-2 rounded-full border border-white/35 bg-white/10 px-6 py-3.5 text-[15px] font-semibold text-white transition-colors hover:bg-white/20"
              >
                <Phone className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>{CLINIC_DATA.emergencyBanner.secondaryPhoneLabel}</span>
              </a>
            </div>
          </Reveal>

          {/* Foto de pronto-atendimento padronizada à direita */}
          <Reveal delayMs={80} className="lg:col-span-5">
            <ClinicImage
              src={CLINIC_DATA.emergencyBanner.image}
              alt={CLINIC_DATA.emergencyBanner.imageAlt}
              className="aspect-[4/3] w-full rounded-2xl border border-white/15 shadow-xl"
            />
          </Reveal>
        </div>
      </div>
    </section>
  );
}
