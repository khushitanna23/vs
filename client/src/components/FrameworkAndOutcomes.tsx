import { Bot, Compass, Layers, Lightbulb, Users } from 'lucide-react';
import {
  FOUR_STEP_FRAMEWORK,
  INSTITUTIONAL_PILLARS,
  LEARNING_OUTCOMES,
  VEDANCO_BRAND,
} from '../data/vedancoData';
import { Reveal } from './Reveal';

const PILLAR_ICONS = [Layers, Lightbulb, Users, Compass];

export function FrameworkAndOutcomes() {
  return (
    <>
      {/* Section 2 (ABC Step-by-Step Timeline Style): AI Practical Training Introduction */}
      <section className="relative border-b border-white/10 bg-[#05080b] py-16 sm:py-24">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="text-center">
              <span className="inline-block rounded-full border border-[#01e022]/30 bg-[#0d1412] px-4 py-1 text-xs font-bold uppercase tracking-widest text-[#51ff25]">
                {VEDANCO_BRAND.name} · Practical Framework
              </span>
              <h2 className="mt-5 text-2xl font-bold leading-snug text-white sm:text-4xl">
                You Already Know People Are Building High-Value Careers &amp; Systems Using AI
              </h2>
              <p className="mt-2 font-serif text-3xl font-bold italic text-[#51ff25] sm:text-4xl">
                &ldquo;Why Can&apos;t You?&rdquo;
              </p>
              <p className="mx-auto mt-4 max-w-2xl text-sm leading-relaxed text-cream-200/80 sm:text-base">
                We don&apos;t just focus on education; we focus on building skills, careers and
                brighter futures. Follow a structured 4-step practical framework inside AI Practical
                Training:
              </p>
            </div>
          </Reveal>

          {/* Vertical Glowing Neon Timeline (exact ABC visual style) */}
          <div className="relative mt-14">
            <div
              aria-hidden="true"
              className="absolute left-5 top-6 bottom-6 w-1 rounded-full bg-gradient-to-b from-[#01e022] via-[#00e5ff] to-[#004e1c] sm:left-6"
            />
            <div className="space-y-6">
              {FOUR_STEP_FRAMEWORK.map((item, idx) => (
                <Reveal key={item.step} delayMs={idx * 80}>
                  <div className="relative flex items-start gap-6 sm:gap-8">
                    {/* Pulsing Neon Green Circle Node */}
                    <div className="animate-pulse-node relative z-10 mt-6 flex h-10 w-10 shrink-0 items-center justify-center rounded-full border-2 border-[#51ff25] bg-[#07180e] sm:h-12 sm:w-12">
                      <span className="h-3.5 w-3.5 rounded-full bg-[#01e022]" />
                    </div>

                    {/* Timeline Card with left pointer triangle */}
                    <div className="abc-dark-card relative flex-1 rounded-2xl p-5 sm:p-7">
                      <span
                        aria-hidden="true"
                        className="absolute -left-2 top-8 hidden h-4 w-4 rotate-45 border-b border-l border-white/10 bg-[#121418] sm:block"
                      />
                      <span className="text-xs font-bold uppercase tracking-widest text-[#51ff25]">
                        {item.step}
                      </span>
                      <h3 className="mt-1.5 text-lg font-bold text-white sm:text-2xl">
                        {item.title}
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-cream-200/80 sm:text-base">
                        {item.description}
                      </p>
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Section 5 (ABC Robot Icon List Style): What You Will Learn & Course Benefits */}
      <section className="relative border-b border-white/10 abc-dual-bg py-16 sm:py-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="text-center max-w-3xl mx-auto">
              <h2 className="text-3xl font-extrabold text-white sm:text-4xl lg:text-[2.6rem]">
                What You&apos;ll Learn Inside{' '}
                <span className="abc-grad-text">AI Practical Training</span>
              </h2>
              <p className="mt-3 text-sm text-cream-200/80 sm:text-base">
                Practical capabilities across all 10 structured modules — built step-by-step in 2
                Months Live Online.
              </p>
            </div>
          </Reveal>

          {/* ABC Robot Icon Stack */}
          <div className="mx-auto mt-10 max-w-3xl space-y-3.5">
            {LEARNING_OUTCOMES.map((outcome, idx) => (
              <Reveal key={outcome} delayMs={idx * 55}>
                <div className="abc-dark-card flex items-center gap-4 rounded-2xl px-5 py-4 sm:px-6 sm:py-5">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#01e022]/15 text-[#01e022] shadow-[0_0_18px_rgba(1,224,34,0.2)]">
                    <Bot className="h-6 w-6" />
                  </div>
                  <p className="text-sm font-medium leading-relaxed text-cream-50 sm:text-base">
                    {outcome}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>

          {/* 4 Institutional Pillars from vedancoschool.com */}
          <div className="mt-16 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {INSTITUTIONAL_PILLARS.map((pillar, idx) => {
              const Icon = PILLAR_ICONS[idx % PILLAR_ICONS.length];
              return (
                <Reveal key={pillar.title} delayMs={idx * 70}>
                  <div className="abc-emerald-card h-full rounded-2xl p-6">
                    <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#01e022]/15 text-[#51ff25]">
                      <Icon className="h-5 w-5" />
                    </div>
                    <h3 className="mt-4 font-serif text-xl font-bold text-white">{pillar.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-cream-200/80">
                      {pillar.description}
                    </p>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}
