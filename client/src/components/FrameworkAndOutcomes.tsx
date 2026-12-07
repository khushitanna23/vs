import { Bot, Compass, Layers, Lightbulb, Sparkles, Users } from 'lucide-react';
import {
  FIVE_STEP_FRAMEWORK,
  INSTITUTIONAL_PILLARS,
  LEARNING_OUTCOMES,
  VEDANCO_BRAND,
} from '../data/vedancoData';
import { Reveal } from './Reveal';

const PILLAR_ICONS = [Layers, Lightbulb, Users, Compass];

export function TimelineSection() {
  return (
    <section className="relative border-b border-[#FEFAEE]/10 bg-[#071209] py-16 sm:py-24">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="text-center">
            <span className="inline-block rounded-full border border-[#FEFAEE]/25 bg-[#132913] px-4 py-1 text-xs font-bold uppercase tracking-widest text-[#c7e8c2]">
              {VEDANCO_BRAND.name} · 5-Step Framework
            </span>
            <h2 className="mt-5 text-2xl font-bold leading-snug text-[#FEFAEE] sm:text-4xl">
              You Already Know People Are Building Profitable Freelance Careers &amp; AI Services
            </h2>
            <p className="mt-2 font-serif text-3xl font-bold italic text-[#9ed498] sm:text-4xl">
              &ldquo;Why Can&apos;t You?&rdquo;
            </p>
            <p className="mx-auto mt-4 max-w-2xl text-sm leading-relaxed text-[#FEFAEE]/80 sm:text-base">
              {VEDANCO_BRAND.tagline} Follow our structured 5-step practical framework inside AI
              Practical Training:
            </p>
          </div>
        </Reveal>

        {/* 5-Step Vertical Glowing Timeline with Step 5 Highlighted */}
        <div className="relative mt-14">
          <div
            aria-hidden="true"
            className="absolute left-5 top-6 bottom-6 w-1 rounded-full bg-gradient-to-b from-[#9ed498] via-[#264A24] to-[#FEFAEE] sm:left-6"
          />
          <div className="space-y-6">
            {FIVE_STEP_FRAMEWORK.map((item, idx) => {
              const isHighlighted = Boolean(item.highlighted);
              return (
                <Reveal key={item.step} delayMs={idx * 75}>
                  <div className="relative flex items-start gap-5 sm:gap-8">
                    {/* Timeline Node */}
                    <div
                      className={`animate-pulse-node relative z-10 mt-6 flex h-10 w-10 shrink-0 items-center justify-center rounded-full border-2 sm:h-12 sm:w-12 ${
                        isHighlighted
                          ? 'border-[#FEFAEE] bg-[#FEFAEE] text-[#193C24] shadow-[0_0_28px_rgba(254,250,238,0.65)]'
                          : 'border-[#FEFAEE] bg-[#264A24] text-[#FEFAEE]'
                      }`}
                    >
                      <span
                        className={`h-3.5 w-3.5 rounded-full ${
                          isHighlighted ? 'bg-[#193C24]' : 'bg-[#FEFAEE]'
                        }`}
                      />
                    </div>

                    {/* Step Card — Step 5 receives special highlight styling */}
                    {isHighlighted ? (
                      <div className="relative flex-1 rounded-2xl border-2 border-[#FEFAEE] bg-gradient-to-br from-[#264A24] via-[#1c3d1b] to-[#112612] p-6 sm:p-7 shadow-[0_18px_50px_-10px_rgba(158,212,152,0.4)]">
                        <span
                          aria-hidden="true"
                          className="absolute -left-2.5 top-8 hidden h-4 w-4 rotate-45 border-b-2 border-l-2 border-[#FEFAEE] bg-[#244722] sm:block"
                        />
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <span className="inline-flex items-center gap-1.5 rounded-full bg-[#FEFAEE] px-3 py-1 text-xs font-extrabold uppercase tracking-widest text-[#193C24]">
                            <Sparkles className="h-3.5 w-3.5" />
                            {item.step} · Key Outcome
                          </span>
                          <span className="text-xs font-bold uppercase tracking-wider text-[#c7e8c2]">
                            Modules 08–10 + 1 Year Mentorship
                          </span>
                        </div>
                        <h3 className="mt-3 text-xl font-extrabold text-[#FEFAEE] sm:text-2xl">
                          {item.title}
                        </h3>
                        <p className="mt-2 text-sm leading-relaxed text-[#FEFAEE]/95 sm:text-base">
                          {item.description}
                        </p>
                      </div>
                    ) : (
                      <div className="abc-dark-card relative flex-1 rounded-2xl p-5 sm:p-7">
                        <span
                          aria-hidden="true"
                          className="absolute -left-2 top-8 hidden h-4 w-4 rotate-45 border-b border-l border-[#FEFAEE]/14 bg-[#112511] sm:block"
                        />
                        <span className="text-xs font-bold uppercase tracking-widest text-[#9ed498]">
                          {item.step}
                        </span>
                        <h3 className="mt-1.5 text-lg font-bold text-[#FEFAEE] sm:text-2xl">
                          {item.title}
                        </h3>
                        <p className="mt-2 text-sm leading-relaxed text-[#FEFAEE]/80 sm:text-base">
                          {item.description}
                        </p>
                      </div>
                    )}
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

export function LearningOutcomesSection() {
  return (
    <section className="relative border-b border-[#FEFAEE]/10 abc-dual-bg py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="text-center max-w-3xl mx-auto">
            <h2 className="text-3xl font-extrabold text-[#FEFAEE] sm:text-4xl lg:text-[2.6rem]">
              What You&apos;ll Learn Inside{' '}
              <span className="abc-grad-text">AI Practical Training</span>
            </h2>
            <p className="mt-3 text-sm text-[#FEFAEE]/80 sm:text-base">
              Practical skills designed to help you build real AI deliverables, start freelancing,
              and acquire clients across 2 Months Live Online + 1 Year Mentorship.
            </p>
          </div>
        </Reveal>

        {/* Small crisp robot icons placed directly ahead of each point */}
        <div className="mx-auto mt-10 max-w-3xl space-y-3">
          {LEARNING_OUTCOMES.map((outcome, idx) => (
            <Reveal key={outcome} delayMs={idx * 50}>
              <div className="abc-dark-card flex items-center gap-3.5 rounded-2xl px-4 py-3.5 sm:px-5 sm:py-4">
                <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#264A24] text-[#9ed498] border border-[#9ed498]/35">
                  <Bot className="h-4 w-4" />
                </div>
                <p className="text-sm font-medium leading-relaxed text-[#FEFAEE] sm:text-base">
                  {outcome}
                </p>
              </div>
            </Reveal>
          ))}
        </div>

        {/* 4 Institutional Pillars */}
        <div className="mt-16 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {INSTITUTIONAL_PILLARS.map((pillar, idx) => {
            const Icon = PILLAR_ICONS[idx % PILLAR_ICONS.length];
            return (
              <Reveal key={pillar.title} delayMs={idx * 70}>
                <div className="abc-emerald-card h-full rounded-2xl p-6">
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#FEFAEE] text-[#264A24]">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="mt-4 font-serif text-xl font-bold text-[#FEFAEE]">
                    {pillar.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#FEFAEE]/80">
                    {pillar.description}
                  </p>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
