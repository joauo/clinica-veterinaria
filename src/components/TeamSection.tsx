import { UserRound } from 'lucide-react';
import { CLINIC_DATA } from '../data';
import { Reveal } from './Reveal';

export function TeamSection() {
  return (
    <section id="equipe" className="bg-white py-12 sm:py-14 lg:py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <Reveal delayMs={0}>
            <p className="text-xs font-bold tracking-[0.2em] uppercase text-[#B9684C]">
              {CLINIC_DATA.team.eyebrow}
            </p>
          </Reveal>
          <Reveal delayMs={80}>
            <h2
              className="mt-2 font-serif-editorial text-2xl font-bold tracking-tight text-[#123F35] sm:text-3xl lg:text-[2.2rem]"
              style={{ textWrap: 'balance' }}
            >
              {CLINIC_DATA.team.title}
            </h2>
          </Reveal>
          <Reveal delayMs={160}>
            <p className="mt-3 text-base leading-relaxed text-[#3D4742]">
              {CLINIC_DATA.team.subtitle}
            </p>
          </Reveal>
        </div>

        <div className="mt-9 grid grid-cols-1 gap-6 md:grid-cols-3">
          {CLINIC_DATA.team.members.map((member, idx) => (
            <Reveal key={member.id} delayMs={idx * 80} className="h-full">
              <article className="card-hover-lift flex h-full flex-col overflow-hidden rounded-2xl border border-[#E7E8E3] bg-[#F8F7F3]">
                {/* Bloco neutro substituindo retratos humanos (sem movimento interno) */}
                <div className="flex aspect-[4/3] w-full flex-col items-center justify-center gap-2.5 border-b border-[#E7E8E3] bg-[#EFF2EC] px-6 text-center">
                  <span className="flex h-14 w-14 items-center justify-center rounded-full border border-[#D4DDD3] bg-white text-[#123F35] shadow-2xs">
                    <UserRound className="h-7 w-7" strokeWidth={1.6} aria-hidden="true" />
                  </span>
                  <span className="text-sm font-semibold text-[#55615B]">
                    Foto do profissional
                  </span>
                </div>

                <div className="flex flex-1 flex-col p-6">
                  <h3 className="font-serif-editorial text-xl font-bold text-[#123F35]">
                    {member.name}
                  </h3>
                  <p className="mt-1 text-sm font-bold text-[#B9684C]">
                    {member.specialty}
                  </p>
                  <p className="mt-0.5 text-xs font-semibold tracking-wide uppercase text-[#55615B]">
                    {member.crmv}
                  </p>
                  <p className="mt-3 text-base leading-relaxed text-[#3D4742]">
                    {member.bio}
                  </p>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
