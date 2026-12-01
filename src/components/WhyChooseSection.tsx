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
    <section id="sobre" className="bg-[#EFF2EC] py-12 sm:py-14 lg:py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-12">
          {/* Coluna Esquerda: Foto limpa sem overlay bege e sem texto cursivo */}
          <Reveal className="lg:col-span-6">
            <ClinicImage
              src={CLINIC_DATA.about.image}
              alt={CLINIC_DATA.about.imageAlt}
              className="aspect-[4/3] w-full rounded-2xl border border-[#D4DDD3] shadow-sm"
            />
          </Reveal>

          {/* Coluna Direita: História da Clínica + Pilares */}
          <Reveal delayMs={70} className="lg:col-span-6">
            <div>
              <p className="text-xs font-bold tracking-[0.2em] uppercase text-[#B9684C]">
                {CLINIC_DATA.about.eyebrow}
              </p>

              <h2 className="mt-2.5 font-serif-editorial text-2xl leading-[1.15] font-bold text-[#123F35] sm:text-3xl lg:text-[2.15rem]">
                {CLINIC_DATA.about.titleLine1}
                <br />
                {CLINIC_DATA.about.titleLine2}
              </h2>

              <p className="mt-4 text-base leading-relaxed text-[#3D4742]">
                {CLINIC_DATA.about.description}
              </p>

              <div className="mt-6 space-y-4 border-t border-[#D4DDD3] pt-6">
                {CLINIC_DATA.about.pillars.map((item) => {
                  const Icon = PILLAR_ICONS[item.icon];
                  return (
                    <div key={item.title} className="flex items-start gap-3.5">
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
                        <p className="mt-0.5 text-sm leading-relaxed text-[#3D4742] sm:text-[15px]">
                          {item.subtitle}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>

              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-7 inline-flex min-h-[48px] items-center gap-2 rounded-full bg-[#073F2D] px-6 py-3 text-sm font-semibold text-white transition-all hover:-translate-y-0.5 hover:bg-[#123F35] sm:text-[15px]"
              >
                <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>{CLINIC_DATA.about.ctaLabel}</span>
              </a>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
