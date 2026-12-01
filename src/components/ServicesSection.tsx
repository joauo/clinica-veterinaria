import { motion, useReducedMotion } from 'motion/react';
import {
  ArrowRight,
  Stethoscope,
  Syringe,
  Cross,
  FlaskConical,
  Scissors,
} from 'lucide-react';
import { PAWWELL_DATA, type ServiceItem } from '../data/pawwellData';

interface ServicesSectionProps {
  onSelectService: (service: ServiceItem) => void;
  onViewAllServices: () => void;
}

function ToothIcon({ className = '' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d="M7 3C4.8 3 3 4.8 3 7.5C3 10.6 4.4 13.5 5.6 17.5C6.2 19.6 7.1 21 8.3 21C9.5 21 10 18.8 10.6 16.5C11 15 11.4 14.5 12 14.5C12.6 14.5 13 15 13.4 16.5C14 18.8 14.5 21 15.7 21C16.9 21 17.8 19.6 18.4 17.5C19.6 13.5 21 10.6 21 7.5C21 4.8 19.2 3 17 3C15.1 3 13.8 4 12 4C10.2 4 8.9 3 7 3Z" />
    </svg>
  );
}

function ServiceIcon({ icon }: { icon: ServiceItem['icon'] }) {
  switch (icon) {
    case 'stethoscope':
      return <Stethoscope className="h-5 w-5" strokeWidth={1.8} aria-hidden="true" />;
    case 'syringe':
      return <Syringe className="h-5 w-5" strokeWidth={1.8} aria-hidden="true" />;
    case 'cross':
      return <Cross className="h-5 w-5" strokeWidth={1.8} aria-hidden="true" />;
    case 'tooth':
      return <ToothIcon className="h-5 w-5" />;
    case 'flask':
      return <FlaskConical className="h-5 w-5" strokeWidth={1.8} aria-hidden="true" />;
    case 'scissors':
      return <Scissors className="h-5 w-5" strokeWidth={1.8} aria-hidden="true" />;
  }
}

export function ServicesSection({
  onSelectService,
  onViewAllServices,
}: ServicesSectionProps) {
  const prefersReduced = useReducedMotion();

  return (
    <section id="services" className="bg-white py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header Row */}
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="text-[11px] font-bold tracking-[0.2em] uppercase text-[#B9684C]">
              {PAWWELL_DATA.services.eyebrow}
            </p>
            <h2 className="mt-2 font-serif-editorial text-2xl font-bold tracking-tight text-[#123F35] sm:text-3xl lg:text-[2.15rem]">
              {PAWWELL_DATA.services.title}
            </h2>
          </div>

          <button
            type="button"
            onClick={onViewAllServices}
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#17201D] whitespace-nowrap shrink-0 transition-colors hover:text-[#B9684C]"
          >
            <span>{PAWWELL_DATA.services.viewAllLabel}</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        {/* Six Service Cards */}
        <div className="mt-9 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6">
          {PAWWELL_DATA.services.items.map((service, idx) => (
            <motion.article
              key={service.id}
              initial={prefersReduced ? { opacity: 0 } : { opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{
                duration: 0.45,
                delay: prefersReduced ? 0 : idx * 0.05,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="group flex flex-col overflow-hidden rounded-xl border border-[#E7E8E3] bg-white shadow-[0_6px_22px_-12px_rgba(23,32,29,0.14)] transition-all duration-200 hover:-translate-y-1 hover:border-[#073F2D]/25 hover:shadow-[0_14px_28px_-12px_rgba(7,63,45,0.18)]"
            >
              {/* Photo Header */}
              <div className="relative h-36 w-full overflow-hidden bg-[#F8F7F3] sm:h-32">
                <img
                  src={service.image}
                  alt={service.imageAlt}
                  referrerPolicy="no-referrer"
                  className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                />
              </div>

              {/* Card Body with Overlapping Circular Icon */}
              <div className="relative flex flex-1 flex-col justify-between px-4 pt-7 pb-4">
                <div className="absolute -top-5 left-4 flex h-10 w-10 items-center justify-center rounded-full border border-[#E7E8E3] bg-white text-[#123F35] shadow-sm">
                  <ServiceIcon icon={service.icon} />
                </div>

                <div>
                  <h3 className="text-[15px] leading-snug font-bold text-[#17201D]">
                    {service.title}
                  </h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-[#6F7772]">
                    {service.description}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => onSelectService(service)}
                  className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-[#17201D] transition-colors hover:text-[#B9684C]"
                >
                  <span>Learn More</span>
                  <ArrowRight
                    className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5"
                    aria-hidden="true"
                  />
                </button>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
