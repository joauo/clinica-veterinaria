import { Clock, Microscope, ShieldCheck, Stethoscope } from 'lucide-react';
import { PAWWELL_CLINIC } from '../data/pawwellData';

const DIFFERENTIAL_ICONS = {
  clock: Clock,
  stethoscope: Stethoscope,
  microscope: Microscope,
  shield: ShieldCheck,
};

export function BenefitsBar() {
  return (
    <section
      aria-label="Diferenciais da clínica"
      className="border-y border-[#E7E8E3] bg-white py-6 sm:py-7"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4 lg:gap-8">
          {PAWWELL_CLINIC.differentials.map((item) => {
            const Icon = DIFFERENTIAL_ICONS[item.icon];
            return (
              <div key={item.title} className="flex items-start gap-3.5">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-[#E7E8E3] bg-[#F8F7F3] text-[#123F35]">
                  <Icon className="h-5 w-5" strokeWidth={1.7} aria-hidden="true" />
                </span>
                <div>
                  <h2 className="text-sm font-bold text-[#17201D]">{item.title}</h2>
                  <p className="mt-0.5 text-xs leading-relaxed text-[#6F7772]">
                    {item.subtitle}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
