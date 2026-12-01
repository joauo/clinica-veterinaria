import {
  Building2,
  HeartHandshake,
  MessageCircle,
  PawPrint,
  ShieldCheck,
  Users,
} from 'lucide-react';
import { CLINIC_DATA, buildWhatsAppUrl } from '../data';
import { ClinicImage } from './ClinicImage';
import { Reveal } from './Reveal';

const PILLAR_ICONS = {
  heart: HeartHandshake,
  building: Building2,
  shield: ShieldCheck,
  paw: PawPrint,
  users: Users,
};

export function WhyChooseSection() {
  const whatsappHref = buildWhatsAppUrl(CLINIC_DATA.about.whatsappMessage);

  return (
    <section id="sobre" className="bg-[#EFF2EC] py-10 sm:py-12 lg:py-14">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-12">
          {/* Coluna Esquerda: Imagem 5:4 totalmente estática sem animação de entrada */}
          <div className="lg:col-span-5">
            <ClinicImage
              src={CLINIC_DATA.about.image}
              alt={
                CLINIC_DATA.about.imageAlt ??
                'Cães acolhidos na clínica veterinária'
              }
              className="aspect-[5/4] w-full rounded-2xl border border-[#D4DDD3] shadow-sm"
            />
          </div>

          {/* Coluna Direita: História da Clínica + Diferenciais + WhatsApp com stagger */}
          <div className="lg:col-span-7">
            <Reveal delayMs={0}>
              <p className="text-xs font-bold tracking-[0.2em] uppercase text-[#B9684C]">
                {CLINIC_DATA.about.eyebrow}
              </p>
            </Reveal>

            <Reveal delayMs={80}>
              <h2 className="mt-2.5 font-serif-editorial text-2xl leading-[1.15] font-bold text-[#123F35] sm:text-3xl lg:text-[2.15rem]">
                {CLINIC_DATA.about.titleLine1}
                <br />
                {CLINIC_DATA.about.titleLine2}
              </h2>
            </Reveal>

            <Reveal delayMs={160}>
              <p className="mt-4 text-base leading-relaxed text-[#3D4742]">
                {CLINIC_DATA.about.description}
              </p>
            </Reveal>

            <div className="mt-6 grid grid-cols-1 gap-4 border-t border-[#D4DDD3] pt-6 sm:grid-cols-2">
              {CLINIC_DATA.about.pillars.map((item, idx) => {
                const Icon = PILLAR_ICONS[item.icon];
                return (
                  <Reveal key={item.title} delayMs={idx * 80}>
                    <div className="flex items-start gap-3">
                      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[#D4DDD3] bg-white text-[#123F35] shadow-2xs">
                        <Icon
                          className="h-[18px] w-[18px]"
                          strokeWidth={1.8}
                          aria-hidden="true"
                        />
                      </span>
                      <div>
                        <h3 className="font-sans-ui text-base font-bold text-[#17201D]">
                          {item.title}
                        </h3>
                        <p className="mt-0.5 text-sm leading-relaxed text-[#3D4742]">
                          {item.subtitle}
                        </p>
                      </div>
                    </div>
                  </Reveal>
                );
              })}
            </div>

            <Reveal delayMs={240}>
              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-whatsapp-hover mt-7 inline-flex min-h-[48px] items-center gap-2 rounded-full bg-[#073F2D] px-6 py-3 text-sm font-semibold text-white hover:bg-[#123F35] sm:text-[15px]"
              >
                <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>{CLINIC_DATA.about.ctaLabel}</span>
              </a>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
