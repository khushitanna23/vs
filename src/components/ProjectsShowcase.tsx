import { ArrowRight, CheckCircle2 } from 'lucide-react';
import { CAPABILITY_SHOWCASES } from '../data/vedancoData';
import { CapabilityVisual } from './AIVisuals';
import { Reveal } from './Reveal';

export function ProjectsShowcase() {
  return (
    <section
      id="projects"
      className="relative border-b border-white/10 bg-gradient-to-b from-[#07110d] via-[#091c14] to-[#05080b] py-16 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="text-center max-w-3xl mx-auto">
            <span className="inline-block rounded-full border border-[#01e022]/30 bg-[#0d1412] px-4 py-1 text-xs font-bold uppercase tracking-widest text-[#51ff25]">
              10+ Practical Projects Showcase
            </span>
            <h2 className="mt-4 text-3xl font-extrabold text-white sm:text-4xl lg:text-[2.75rem]">
              After This Program, You&apos;ll Be Able To{' '}
              <span className="abc-grad-text">Build &amp; Deliver</span>
            </h2>
            <p className="mt-3 text-sm text-cream-200/80 sm:text-base">
              Every core capability from the official VEDANCO curriculum — from AI Web, App &amp;
              SaaS Development to AI Call Agents, Automation, AI Marketing, Personal Branding,
              Freelancing, AI Agency Building, and Sales.
            </p>
          </div>
        </Reveal>

        {/* 2x2 Deep Emerald Glow Cards (matching ABC's capability cards) */}
        <div className="mt-12 grid gap-6 lg:grid-cols-2">
          {CAPABILITY_SHOWCASES.map((card, idx) => (
            <Reveal key={card.id} delayMs={idx * 80}>
              <div className="abc-emerald-card flex h-full flex-col justify-between rounded-3xl p-6 sm:p-7">
                <div>
                  <span className="inline-block rounded-full border border-emerald-400/30 bg-black/50 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-[#51ff25]">
                    {card.badge}
                  </span>

                  <h3 className="mt-4 text-2xl font-extrabold uppercase tracking-tight text-white">
                    {card.title}
                  </h3>
                  <p className="mt-1 text-sm font-semibold text-cyan-300">{card.subtitle}</p>
                  <p className="mt-3 text-sm leading-relaxed text-cream-200/85">
                    {card.description}
                  </p>

                  <div className="mt-4 flex flex-wrap gap-2">
                    {card.modulesCovered.map((mod) => (
                      <span
                        key={mod}
                        className="rounded-lg border border-white/15 bg-black/40 px-2.5 py-1 text-xs font-semibold text-cream-100"
                      >
                        {mod}
                      </span>
                    ))}
                  </div>

                  <ul className="mt-5 space-y-2 text-sm text-cream-50">
                    {card.outcomes.map((outcome) => (
                      <li key={outcome} className="flex items-start gap-2.5">
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#01e022]" />
                        <span>{outcome}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-6">
                  <CapabilityVisual type={card.visualType} />
                </div>
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal delayMs={150}>
          <div className="mx-auto mt-10 max-w-xl">
            <div className="abc-cta-shell rounded-2xl p-1.5">
              <a
                href="#admissions"
                className="abc-cta-btn flex w-full items-center justify-center gap-2 rounded-xl px-6 py-4 text-sm font-extrabold uppercase tracking-wide text-white sm:text-base"
              >
                Register Now
                <ArrowRight className="h-5 w-5" />
              </a>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
