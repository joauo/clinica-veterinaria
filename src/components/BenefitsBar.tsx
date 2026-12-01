import { useEffect, useRef, useState } from 'react';
import { Clock, Microscope, ShieldCheck, Stethoscope } from 'lucide-react';
import { CLINIC_DATA, type TrustStatItem } from '../data';
import { Reveal } from './Reveal';

const DIFFERENTIAL_ICONS = {
  clock: Clock,
  stethoscope: Stethoscope,
  microscope: Microscope,
  shield: ShieldCheck,
};

function formatStatNumber(value: number): string {
  return value.toLocaleString('pt-BR');
}

function AnimatedCounter({
  stat,
  active,
}: {
  stat: TrustStatItem;
  active: boolean;
}) {
  const [displayValue, setDisplayValue] = useState<number>(() => {
    if (
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      return stat.target;
    }
    return 0;
  });

  const hasRunRef = useRef(false);

  useEffect(() => {
    if (!active || hasRunRef.current) return;

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReduced) {
      hasRunRef.current = true;
      setDisplayValue(stat.target);
      return;
    }

    hasRunRef.current = true;
    let rafId = 0;
    const durationMs = 1800;
    const startTime = performance.now();

    const step = (now: number) => {
      const progress = Math.min(1, (now - startTime) / durationMs);
      const eased = 1 - Math.pow(1 - progress, 4);
      setDisplayValue(Math.round(stat.target * eased));
      if (progress < 1) {
        rafId = window.requestAnimationFrame(step);
      }
    };

    rafId = window.requestAnimationFrame(step);
    return () => window.cancelAnimationFrame(rafId);
  }, [active, stat.target]);

  return (
    <span className="font-serif-editorial text-2xl font-bold tracking-tight text-[#073F2D] tabular-nums sm:text-3xl">
      {stat.prefix ?? ''}
      {formatStatNumber(displayValue)}
      {stat.suffix ?? ''}
    </span>
  );
}

export function BenefitsBar() {
  const barRef = useRef<HTMLElement | null>(null);
  const [triggered, setTriggered] = useState<boolean>(() => {
    if (typeof window === 'undefined') return true;
    return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  });

  useEffect(() => {
    if (triggered) return;

    const fallbackTimer = window.setTimeout(() => setTriggered(true), 1500);
    const node = barRef.current;

    if (!node || typeof IntersectionObserver === 'undefined') {
      setTriggered(true);
      return () => window.clearTimeout(fallbackTimer);
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setTriggered(true);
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
  }, [triggered]);

  const visibleStats = CLINIC_DATA.trustBar.stats.filter(
    (item) => !item.only24h || CLINIC_DATA.plantao24h
  );

  const visibleDifferentials = CLINIC_DATA.trustBar.differentials.filter((item) => {
    if (item.only24h === true) return CLINIC_DATA.plantao24h;
    if (item.only24h === false) return !CLINIC_DATA.plantao24h;
    return true;
  });

  return (
    <section
      ref={barRef}
      aria-label="Indicadores e diferenciais da clínica"
      className="border-y border-[#E7E8E3] bg-white py-8 sm:py-9"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Contadores animados (~1,8s, roda uma vez, tabular-nums evita salto de layout) */}
        <div
          className={`grid grid-cols-1 gap-4 border-b border-[#E7E8E3] pb-7 sm:grid-cols-2 ${
            visibleStats.length >= 3 ? 'lg:grid-cols-3' : 'lg:grid-cols-2'
          }`}
        >
          {visibleStats.map((stat) => (
            <div
              key={stat.id}
              className="flex items-baseline justify-center gap-2.5 rounded-xl bg-[#F8F7F3] px-5 py-3.5 sm:justify-start"
            >
              <AnimatedCounter stat={stat} active={triggered} />
              <span className="text-base font-semibold text-[#3D4742]">
                {stat.label}
              </span>
            </div>
          ))}
        </div>

        {/* 4 diferenciais entrando em sequência */}
        <div className="mt-7 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4 lg:gap-7">
          {visibleDifferentials.map((item, idx) => {
            const Icon = DIFFERENTIAL_ICONS[item.icon];
            return (
              <Reveal key={item.id} delayMs={idx * 80}>
                <div className="flex items-start gap-3.5">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-[#E7E8E3] bg-[#F8F7F3] text-[#123F35]">
                    <Icon className="h-5 w-5" strokeWidth={1.8} aria-hidden="true" />
                  </span>
                  <div>
                    <h2 className="font-sans-ui text-base font-bold text-[#17201D]">
                      {item.title}
                    </h2>
                    <p className="mt-1 text-sm leading-relaxed text-[#3D4742] sm:text-[15px]">
                      {item.subtitle}
                    </p>
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
