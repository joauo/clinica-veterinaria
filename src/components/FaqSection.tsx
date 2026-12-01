import { useState } from 'react';
import { Plus } from 'lucide-react';
import { CLINIC_DATA } from '../data';
import { Reveal } from './Reveal';

export function FaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const visibleItems = CLINIC_DATA.faq.items.filter(
    (item) => !item.only24h || CLINIC_DATA.plantao24h
  );

  const toggleIndex = (idx: number) => {
    setOpenIndex((prev) => (prev === idx ? null : idx));
  };

  return (
    <section className="border-t border-[#E7E8E3] bg-[#F8F7F3] py-12 sm:py-14 lg:py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-5">
            <Reveal delayMs={0}>
              <p className="text-xs font-bold tracking-[0.2em] uppercase text-[#B9684C]">
                {CLINIC_DATA.faq.eyebrow}
              </p>
            </Reveal>
            <Reveal delayMs={80}>
              <h2
                className="mt-2 font-serif-editorial text-2xl font-bold tracking-tight text-[#123F35] sm:text-3xl"
                style={{ textWrap: 'balance' }}
              >
                {CLINIC_DATA.faq.title}
              </h2>
            </Reveal>
            <Reveal delayMs={160}>
              <p className="mt-3 text-base leading-relaxed text-[#3D4742]">
                {CLINIC_DATA.faq.subtitle}
              </p>
            </Reveal>
          </div>

          <Reveal delayMs={80} className="lg:col-span-7">
            <div className="divide-y divide-[#E7E8E3] rounded-2xl border border-[#E7E8E3] bg-white px-5 sm:px-7">
              {visibleItems.map((item, idx) => {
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
                        className={`font-sans-ui text-base font-bold transition-colors ${
                          isOpen ? 'text-[#073F2D]' : 'text-[#17201D]'
                        }`}
                      >
                        {item.question}
                      </span>
                      <span
                        aria-hidden="true"
                        className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full border transition-[transform,background-color,border-color,color] duration-300 ease-out ${
                          isOpen
                            ? 'rotate-45 border-[#073F2D] bg-[#073F2D] text-white'
                            : 'rotate-0 border-[#E7E8E3] text-[#55615B]'
                        }`}
                      >
                        <Plus className="h-4 w-4" />
                      </span>
                    </button>

                    <div
                      className={`grid transition-[grid-template-rows,opacity] duration-300 ease-out ${
                        isOpen
                          ? 'grid-rows-[1fr] opacity-100'
                          : 'grid-rows-[0fr] opacity-0'
                      }`}
                    >
                      <div className="overflow-hidden">
                        <p
                          className={`pb-5 pr-6 text-base leading-relaxed text-[#3D4742] transition-transform duration-300 ease-out ${
                            isOpen ? 'translate-y-0' : '-translate-y-1'
                          }`}
                        >
                          {item.answer}
                        </p>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
