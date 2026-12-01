import { useEffect, useRef, useState } from 'react';
import { Star } from 'lucide-react';
import { CLINIC_DATA } from '../data';
import { ClinicImage } from './ClinicImage';
import { Reveal } from './Reveal';

function AnimatedStars({
  rating,
  visible,
}: {
  rating: number;
  visible: boolean;
}) {
  return (
    <div
      className="flex items-center gap-1"
      aria-label={`${rating} de 5 estrelas`}
    >
      {Array.from({ length: rating }).map((_, starIdx) => (
        <Star
          key={starIdx}
          style={{ transitionDelay: `${starIdx * 80}ms` }}
          className={`h-4 w-4 fill-[#E9AE28] text-[#E9AE28] transition-[transform,opacity] duration-[400ms] ease-out motion-reduce:transition-none motion-reduce:transform-none ${
            visible ? 'scale-100 opacity-100' : 'scale-75 opacity-0'
          }`}
          aria-hidden="true"
        />
      ))}
    </div>
  );
}

export function TestimonialsSection() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const [starsVisible, setStarsVisible] = useState<boolean>(() => {
    if (typeof window === 'undefined') return true;
    return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  });

  useEffect(() => {
    if (starsVisible) return;

    const fallbackTimer = window.setTimeout(() => setStarsVisible(true), 1500);
    const node = sectionRef.current;

    if (!node || typeof IntersectionObserver === 'undefined') {
      setStarsVisible(true);
      return () => window.clearTimeout(fallbackTimer);
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setStarsVisible(true);
          observer.disconnect();
          window.clearTimeout(fallbackTimer);
        }
      },
      { threshold: 0.1 }
    );

    observer.observe(node);

    return () => {
      observer.disconnect();
      window.clearTimeout(fallbackTimer);
    };
  }, [starsVisible]);

  return (
    <section
      ref={sectionRef}
      id="depoimentos"
      className="border-t border-[#E7E8E3] bg-[#F8F7F3] py-12 sm:py-14 lg:py-16"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12 lg:gap-10">
          {/* Título editorial à esquerda */}
          <div className="lg:col-span-3">
            <Reveal delayMs={0}>
              <p className="text-xs font-bold tracking-[0.2em] uppercase text-[#B9684C]">
                {CLINIC_DATA.testimonials.eyebrow}
              </p>
            </Reveal>
            <Reveal delayMs={80}>
              <h2 className="mt-2.5 font-serif-editorial text-2xl leading-[1.12] font-bold text-[#123F35] sm:text-3xl lg:text-[2rem]">
                {CLINIC_DATA.testimonials.titleLines.map((line) => (
                  <span key={line} className="block">
                    {line}
                  </span>
                ))}
              </h2>
            </Reveal>
          </div>

          {/* Três cards de depoimentos com hover suave no card e estrelas sequenciais */}
          <div className="grid grid-cols-1 gap-6 md:grid-cols-3 lg:col-span-9">
            {CLINIC_DATA.testimonials.items.map((item, idx) => (
              <Reveal key={item.id} delayMs={idx * 80} className="h-full">
                <article className="card-hover-lift flex h-full flex-col justify-between rounded-2xl border border-[#E7E8E3] bg-white p-6 shadow-[0_4px_20px_-10px_rgba(23,32,29,0.08)]">
                  <div>
                    <AnimatedStars rating={item.rating} visible={starsVisible} />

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
