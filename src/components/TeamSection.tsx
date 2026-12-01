import { motion, useReducedMotion } from 'motion/react';
import { PAWWELL_CLINIC } from '../data/pawwellData';

export function TeamSection() {
  const prefersReduced = useReducedMotion();

  return (
    <section id="equipe" className="bg-white py-16 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-[11px] font-bold tracking-[0.2em] uppercase text-[#B9684C]">
            {PAWWELL_CLINIC.team.eyebrow}
          </p>
          <h2
            className="mt-2 font-serif-editorial text-2xl font-bold tracking-tight text-[#123F35] sm:text-3xl lg:text-[2.25rem]"
            style={{ textWrap: 'balance' }}
          >
            {PAWWELL_CLINIC.team.title}
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-[#6F7772] sm:text-base">
            {PAWWELL_CLINIC.team.subtitle}
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
          {PAWWELL_CLINIC.team.members.map((member, idx) => (
            <motion.article
              key={member.id}
              initial={prefersReduced ? { opacity: 0 } : { opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{
                duration: 0.5,
                delay: prefersReduced ? 0 : idx * 0.08,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="group overflow-hidden rounded-xl border border-[#E7E8E3] bg-[#F8F7F3] transition-all duration-200 hover:-translate-y-1 hover:border-[#073F2D]/30 hover:shadow-[0_14px_28px_-14px_rgba(7,63,45,0.16)]"
            >
              <div className="aspect-[4/4] w-full overflow-hidden bg-[#EFF2EC]">
                <img
                  src={member.image}
                  alt={member.imageAlt}
                  referrerPolicy="no-referrer"
                  className="h-full w-full object-cover object-top transition-transform duration-300 group-hover:scale-105"
                />
              </div>

              <div className="p-6">
                <p className="text-xs font-bold tracking-wide text-[#B9684C]">
                  {member.specialty}
                </p>
                <h3 className="mt-1.5 text-lg font-bold text-[#123F35]">
                  {member.name}
                </h3>
                <p className="mt-0.5 text-xs font-medium text-[#6F7772]">
                  {member.crmv}
                </p>
                <p className="mt-3 text-sm leading-relaxed text-[#4F5A55]">
                  {member.bio}
                </p>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
