import { Star } from 'lucide-react';
import { CLINIC_DATA } from '../data';
import { ClinicImage } from './ClinicImage';
import { Reveal } from './Reveal';

export function TestimonialsSection() {
  return (
    <section
      id="depoimentos"
      className="border-t border-[#E7E8E3] bg-[#F8F7F3] py-12 sm:py-14 lg:py-16"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12 lg:gap-10">
          {/* Título editorial à esquerda */}
          <div className="lg:col-span-3">
            <p className="text-xs font-bold tracking-[0.2em] uppercase text-[#B9684C]">
              {CLINIC_DATA.testimonials.eyebrow}
            </p>
            <h2 className="mt-2.5 font-serif-editorial text-2xl leading-[1.12] font-bold text-[#123F35] sm:text-3xl lg:text-[2rem]">
              {CLINIC_DATA.testimonials.titleLines.map((line) => (
                <span key={line} className="block">
                  {line}
                </span>
              ))}
            </h2>
          </div>

          {/* Três cards de depoimentos sem truncamento e com melhor hierarquia */}
          <div className="grid grid-cols-1 gap-6 md:grid-cols-3 lg:col-span-9">
            {CLINIC_DATA.testimonials.items.map((item, idx) => (
              <Reveal key={item.id} delayMs={idx * 55} className="h-full">
                <article className="flex h-full flex-col justify-between rounded-2xl border border-[#E7E8E3] bg-white p-6 shadow-[0_4px_20px_-10px_rgba(23,32,29,0.08)]">
                  <div>
                    <div
                      className="flex items-center gap-1"
                      aria-label={`${item.rating} de 5 estrelas`}
                    >
                      {Array.from({ length: item.rating }).map((_, starIdx) => (
                        <Star
                          key={starIdx}
                          className="h-4 w-4 fill-[#E9AE28] text-[#E9AE28]"
                          aria-hidden="true"
                        />
                      ))}
                    </div>

                    <p className="mt-4 text-base leading-relaxed text-[#17201D] sm:text-[17px]">
                      {item.quote}
                    </p>
                  </div>

                  <div className="mt-6 flex items-center gap-3.5 border-t border-[#E7E8E3] pt-4">
                    <ClinicImage
                      src={item.avatar}
                      alt={`Foto de ${item.name}`}
                      className="h-12 w-12 shrink-0 rounded-full border border-[#E7E8E3]"
                      fallbackLabel=""
                    />
                    <div className="min-w-0">
                      <p className="text-sm font-bold leading-snug text-[#17201D]">
                        {item.name}
                      </p>
                      <p className="mt-0.5 text-sm font-semibold leading-snug text-[#B9684C]">
                        {item.petInfo}
                      </p>
                    </div>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
