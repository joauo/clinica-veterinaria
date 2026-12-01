import { motion, useReducedMotion } from 'motion/react';
import {
  ArrowRight,
  PawPrint,
  Building2,
  HeartHandshake,
  ShieldCheck,
  Users,
} from 'lucide-react';
import { PAWWELL_DATA, type WhyChooseItem } from '../data/pawwellData';

interface WhyChooseSectionProps {
  onOurStoryClick: () => void;
}

const HIGHLIGHT_ICONS = {
  paw: PawPrint,
  clinic: Building2,
  heart: HeartHandshake,
  shield: ShieldCheck,
  users: Users,
};

export function WhyChooseSection({ onOurStoryClick }: WhyChooseSectionProps) {
  const prefersReduced = useReducedMotion();

  return (
    <section id="about" className="bg-[#EFF2EC]">
      <div className="mx-auto grid max-w-[1600px] grid-cols-1 lg:grid-cols-12">
        {/* Left Column: Reception Photography with Handwritten Overlay */}
        <motion.div
          initial={prefersReduced ? { opacity: 0 } : { opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6 }}
          className="relative min-h-[320px] sm:min-h-[420px] lg:col-span-6 lg:min-h-[490px]"
        >
          <img
            src={PAWWELL_DATA.whyChoose.image}
            alt={PAWWELL_DATA.whyChoose.imageAlt}
            referrerPolicy="no-referrer"
            className="h-full w-full object-cover"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#17201D]/60 via-[#17201D]/15 to-transparent"
          />

          <div
            aria-hidden="true"
            className="pointer-events-none absolute bottom-16 left-6 sm:bottom-24 sm:left-10"
          >
            <p className="font-script-hand text-3xl leading-[0.95] font-semibold text-white/95 drop-shadow-sm sm:text-4xl -rotate-6">
              {PAWWELL_DATA.whyChoose.scriptQuoteLine1}
              <br />
              {PAWWELL_DATA.whyChoose.scriptQuoteLine2}
              <br />
              {PAWWELL_DATA.whyChoose.scriptQuoteLine3}
              <br />
              {PAWWELL_DATA.whyChoose.scriptQuoteLine4}
              <br />
              {PAWWELL_DATA.whyChoose.scriptQuoteLine5} ♡
            </p>
          </div>
        </motion.div>

        {/* Right Column: Institutional Story & 5 Differentiators */}
        <motion.div
          initial={prefersReduced ? { opacity: 0 } : { opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="flex items-center px-5 py-12 sm:px-8 lg:col-span-6 lg:px-10 lg:py-16 xl:px-14"
        >
          <div className="grid w-full grid-cols-1 gap-8 md:grid-cols-12 md:items-center">
            {/* Editorial Text Column */}
            <div className="md:col-span-6">
              <p className="text-[11px] font-bold tracking-[0.2em] uppercase text-[#B9684C]">
                {PAWWELL_DATA.whyChoose.eyebrow}
              </p>

              <h2 className="mt-2.5 font-serif-editorial text-2xl leading-[1.15] font-bold text-[#123F35] sm:text-3xl">
                {PAWWELL_DATA.whyChoose.titleLine1}
                <br />
                {PAWWELL_DATA.whyChoose.titleLine2}
              </h2>

              <p className="mt-4 text-sm leading-relaxed text-[#4F5A55]">
                {PAWWELL_DATA.whyChoose.description}
              </p>

              <button
                type="button"
                onClick={onOurStoryClick}
                className="mt-6 inline-flex min-h-[44px] items-center gap-2 rounded-full bg-[#073F2D] px-5 py-2.5 text-sm font-semibold text-white transition-all hover:-translate-y-0.5 hover:bg-[#123F35]"
              >
                <span>{PAWWELL_DATA.whyChoose.ctaLabel}</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            {/* Five Differentiators List */}
            <div className="space-y-4 md:col-span-6">
              {PAWWELL_DATA.whyChoose.highlights.map((item: WhyChooseItem) => {
                const Icon = HIGHLIGHT_ICONS[item.icon];
                return (
                  <div key={item.title} className="flex items-start gap-3.5">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[#D4DDD3] bg-white text-[#123F35] shadow-2xs">
                      <Icon className="h-[18px] w-[18px]" strokeWidth={1.7} aria-hidden="true" />
                    </span>
                    <div>
                      <h3 className="text-sm font-bold text-[#17201D]">
                        {item.title}
                      </h3>
                      <p className="mt-0.5 text-xs text-[#6F7772]">
                        {item.subtitle}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
