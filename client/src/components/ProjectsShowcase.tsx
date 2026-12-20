import { ArrowRight, CheckCircle2 } from 'lucide-react';
import { CAPABILITY_SHOWCASES } from '../data/vedancoData';
import { Reveal } from './Reveal';

export function ProjectsShowcase() {
  return (
    <section
      id="projects"
      className="relative border-b border-[#FEFAEE]/10 bg-gradient-to-b from-[#0b1c0c] via-[#132c13] to-[#071209] py-16 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="text-center max-w-3xl mx-auto">
            <span className="inline-block rounded-full border border-[#FEFAEE]/25 bg-[#264A24] px-4 py-1 text-xs font-bold uppercase tracking-widest text-[#FEFAEE]">
              10+ Practical Projects Showcase
            </span>
            <h2 className="mt-4 text-3xl font-extrabold text-[#FEFAEE] sm:text-4xl lg:text-[2.75rem]">
              After This Program, You&apos;ll Be Able To{' '}
              <span className="abc-grad-text">Build &amp; Deliver</span>
            </h2>
            <p className="mt-3 text-sm text-[#FEFAEE]/80 sm:text-base">
              Three core practical AI pillars — combining real engineering builds, voice &amp;
              workflow automation, and client-ready freelancing &amp; agency growth.
            </p>
          </div>
        </Reveal>

        {/* Exactly 3 Visual Image Cards matching aibusinesschallenge.in */}
        <div className="mt-12 grid gap-6 lg:grid-cols-3">
          {CAPABILITY_SHOWCASES.map((card, idx) => (
            <Reveal key={card.id} delayMs={idx * 90}>
              <article className="abc-emerald-card flex h-full flex-col overflow-hidden rounded-3xl">
                {/* Top Generated Illustration */}
                <div className="relative aspect-[16/10] w-full overflow-hidden border-b border-[#FEFAEE]/15 bg-[#071209]">
                  <img
                    src={card.imageUrl}
                    alt={card.imageAlt}
                    className="h-full w-full object-cover transition-transform duration-500 hover:scale-105"
                  />
                  <span className="absolute left-3.5 top-3.5 rounded-full border border-[#FEFAEE]/30 bg-[#071209]/85 px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-[#c7e8c2] backdrop-blur-md">
                    {card.badge}
                  </span>
                </div>

                {/* Card Content Below Image */}
                <div className="flex flex-1 flex-col justify-between p-6">
                  <div>
                    <h3 className="text-xl font-extrabold uppercase tracking-tight text-[#FEFAEE]">
                      {card.title}
                    </h3>
                    <p className="mt-1 text-xs font-semibold text-[#9ed498] sm:text-sm">
                      {card.subtitle}
                    </p>
                    <p className="mt-3 text-sm leading-relaxed text-[#FEFAEE]/85">
                      {card.description}
                    </p>

                    <ul className="mt-4 space-y-2 border-t border-[#FEFAEE]/12 pt-4 text-xs sm:text-sm text-[#FEFAEE]">
                      {card.outcomes.map((outcome) => (
                        <li key={outcome} className="flex items-start gap-2">
                          <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#9ed498]" />
                          <span>{outcome}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-5 flex flex-wrap gap-1.5">
                    {card.modulesCovered.map((mod) => (
                      <span
                        key={mod}
                        className="rounded-md border border-[#FEFAEE]/15 bg-[#071209]/65 px-2 py-1 text-[11px] font-semibold text-[#c7e8c2]"
                      >
                        {mod}
                      </span>
                    ))}
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>

        <Reveal delayMs={150}>
          <div className="mx-auto mt-10 max-w-xl">
            <div className="abc-cta-shell rounded-2xl p-1.5">
              <a
                href="#admissions"
                className="abc-cta-btn flex w-full items-center justify-center gap-2 rounded-xl px-6 py-4 text-sm font-extrabold uppercase tracking-wide text-[#FEFAEE] sm:text-base"
              >
                Register for Free
                <ArrowRight className="h-5 w-5" />
              </a>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
