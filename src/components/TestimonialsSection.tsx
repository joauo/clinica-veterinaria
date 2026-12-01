import { motion, useReducedMotion } from 'motion/react';
import { Star } from 'lucide-react';
import { PAWWELL_DATA } from '../data/pawwellData';

export function TestimonialsSection() {
  const prefersReduced = useReducedMotion();

  return (
    <section className="bg-[#F8F7F3] py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12 lg:gap-10">
          {/* Left Editorial Title Column */}
          <div className="lg:col-span-3">
            <p className="text-[11px] font-bold tracking-[0.2em] uppercase text-[#B9684C]">
              {PAWWELL_DATA.testimonials.eyebrow}
            </p>
            <h2 className="mt-2.5 font-serif-editorial text-2xl leading-[1.12] font-bold text-[#123F35] sm:text-3xl lg:text-[2rem]">
              {PAWWELL_DATA.testimonials.titleLines.map((line) => (
                <span key={line} className="block">
                  {line}
                </span>
              ))}
            </h2>
          </div>

          {/* Right Three Testimonial Cards */}
          <div className="grid grid-cols-1 gap-5 md:grid-cols-3 lg:col-span-9">
            {PAWWELL_DATA.testimonials.items.map((item, idx) => (
              <motion.article
                key={item.id}
                initial={prefersReduced ? { opacity: 0 } : { opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.45,
                  delay: prefersReduced ? 0 : idx * 0.08,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="flex flex-col justify-between rounded-xl border border-[#E7E8E3] bg-white p-6 shadow-[0_4px_20px_-10px_rgba(23,32,29,0.08)]"
              >
                <p className="text-[14px] leading-relaxed text-[#4F5A55]">
                  {item.quote}
                </p>

                <div className="mt-6 flex items-center justify-between gap-2 pt-2">
                  <div className="flex items-center gap-2.5 min-w-0">
                    <img
                      src={item.avatar}
                      alt={`${item.name} portrait`}
                      referrerPolicy="no-referrer"
                      className="h-9 w-9 shrink-0 rounded-full object-cover border border-[#E7E8E3]"
                    />
                    <span className="truncate text-[13px] font-bold text-[#17201D]">
                      {item.name}
                    </span>
                  </div>

                  <div
                    className="flex items-center gap-0.5 shrink-0"
                    aria-label={`${item.rating} out of 5 stars`}
                  >
                    {Array.from({ length: item.rating }).map((_, starIdx) => (
                      <Star
                        key={starIdx}
                        className="h-3.5 w-3.5 fill-[#E9AE28] text-[#E9AE28]"
                        aria-hidden="true"
                      />
                    ))}
                  </div>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
