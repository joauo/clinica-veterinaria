import { ArrowDownRight, MessageCircle } from 'lucide-react';
import { CLINIC_DATA, buildWhatsAppUrl } from '../data';
import { ClinicImage } from './ClinicImage';

interface HeroSectionProps {
  onViewServices: () => void;
}

export function HeroSection({ onViewServices }: HeroSectionProps) {
  const whatsappHref = buildWhatsAppUrl(CLINIC_DATA.brand.whatsappDefaultMessage);

  return (
    <section
      id="inicio"
      className="relative flex min-h-[520px] items-center overflow-hidden bg-[#17201D] sm:min-h-[580px] lg:min-h-[620px]"
    >
      {/* Imagem de fundo em tela cheia configurável em src/data.ts */}
      <div className="absolute inset-0">
        <ClinicImage
          src={CLINIC_DATA.hero.image}
          alt={CLINIC_DATA.hero.imageAlt}
          lazy={false}
          className="h-full w-full"
          imgClassName="object-[70%_22%] sm:object-[64%_22%]"
          fallbackLabel="Sua imagem aqui"
        />

        {/* Gradiente escuro mais forte à esquerda para máxima legibilidade sem cobrir a foto à direita */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-[#0B1410]/90 via-[#0B1410]/65 to-[#0B1410]/15"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-[#0B1410]/55 via-transparent to-transparent sm:hidden"
        />
      </div>

      {/* Conteúdo principal sobre a imagem */}
      <div className="relative z-10 mx-auto w-full max-w-7xl px-4 py-14 sm:px-6 sm:py-16 lg:px-8 lg:py-20">
        <div className="max-w-2xl">
          <p className="text-xs font-bold tracking-[0.2em] uppercase text-[#E9AE28]">
            {CLINIC_DATA.hero.eyebrow}
          </p>

          <h1
            className="mt-3.5 font-serif-editorial text-[2.2rem] leading-[1.08] font-bold tracking-tight text-white sm:text-5xl lg:text-[3.4rem]"
            style={{ textWrap: 'balance' }}
          >
            <span className="block">{CLINIC_DATA.hero.headline}</span>
            <span className="mt-1 block text-[#F4C7A9]">
              {CLINIC_DATA.hero.headlineAccent}
            </span>
          </h1>

          <p className="mt-5 max-w-xl text-base leading-relaxed text-[#F8F7F3] sm:text-lg">
            {CLINIC_DATA.hero.description}
          </p>

          <div className="mt-8 flex flex-col items-stretch gap-3.5 sm:flex-row sm:flex-wrap sm:items-center sm:gap-4">
            <a
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[50px] items-center justify-center gap-2.5 rounded-full bg-white px-7 py-3.5 text-[15px] font-bold text-[#073F2D] whitespace-nowrap shadow-lg transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#F8F7F3]"
            >
              <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>{CLINIC_DATA.hero.primaryCta}</span>
            </a>

            <button
              type="button"
              onClick={onViewServices}
              className="inline-flex min-h-[50px] items-center justify-center gap-2 rounded-full border border-white/60 bg-black/35 px-6 py-3.5 text-[15px] font-semibold text-white whitespace-nowrap backdrop-blur-xs transition-all duration-200 hover:-translate-y-0.5 hover:border-white hover:bg-black/50"
            >
              <span>{CLINIC_DATA.hero.secondaryCta}</span>
              <ArrowDownRight className="h-4 w-4 text-[#E9AE28]" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
