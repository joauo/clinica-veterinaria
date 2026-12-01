import { useState } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'motion/react';
import { Plus } from 'lucide-react';
import { PAWWELL_CLINIC } from '../data/pawwellData';

export function FaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const prefersReduced = useReducedMotion();

  const toggleIndex = (idx: number) => {
    setOpenIndex((prev) => (prev === idx ? null : idx));
  };

  return (
    <section className="border-t border-[#E7E8E3] bg-[#F8F7F3] py-16 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-14">
          <div className="lg:col-span-5">
            <p className="text-[11px] font-bold tracking-[0.2em] uppercase text-[#B9684C]">
              {PAWWELL_CLINIC.faq.eyebrow}
            </p>
            <h2
              className="mt-2 font-serif-editorial text-2xl font-bold tracking-tight text-[#123F35] sm:text-3xl"
              style={{ textWrap: 'balance' }}
            >
              {PAWWELL_CLINIC.faq.title}
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#6F7772] sm:text-base">
              {PAWWELL_CLINIC.faq.subtitle}
            </p>
          </div>

          <div className="lg:col-span-7">
            <div className="divide-y divide-[#E7E8E3] rounded-2xl border border-[#E7E8E3] bg-white px-5 sm:px-7">
              {PAWWELL_CLINIC.faq.items.map((item, idx) => {
                const isOpen = openIndex === idx;
                return (
                  <div key={item.question}>
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      onClick={() => toggleIndex(idx)}
                      className="flex min-h-[60px] w-full items-center justify-between gap-4 py-4 text-left transition-colors hover:text-[#073F2D]"
                    >
                      <span
                        className={`text-[15px] font-bold transition-colors sm:text-base ${
                          isOpen ? 'text-[#073F2D]' : 'text-[#17201D]'
                        }`}
                      >
                        {item.question}
                      </span>
                      <span
                        aria-hidden="true"
                        className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full border transition-transform duration-200 ${
                          isOpen
                            ? 'rotate-45 border-[#073F2D] bg-[#073F2D] text-white'
                            : 'border-[#E7E8E3] text-[#6F7772]'
                        }`}
                      >
                        <Plus className="h-4 w-4" />
                      </span>
                    </button>

                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.div
                          initial={
                            prefersReduced
                              ? { opacity: 0 }
                              : { opacity: 0, height: 0 }
                          }
                          animate={
                            prefersReduced
                              ? { opacity: 1 }
                              : { opacity: 1, height: 'auto' }
                          }
                          exit={
                            prefersReduced
                              ? { opacity: 0 }
                              : { opacity: 0, height: 0 }
                          }
                          transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
                          className="overflow-hidden"
                        >
                          <p className="pb-5 pr-8 text-sm leading-relaxed text-[#4F5A55]">
                            {item.answer}
                          </p>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
