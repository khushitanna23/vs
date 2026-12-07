import { useState } from 'react';
import { CalendarClock, CheckCircle2, Compass, GraduationCap, ShieldCheck } from 'lucide-react';
import {
  CURRICULUM_MODULES,
  LONG_TERM_DISCIPLINES,
  ROADMAP_PHASES,
  VEDANCO_BRAND,
  type ModuleItem,
} from '../data/vedancoData';
import { Reveal } from './Reveal';

type TrackFilter = 'All' | ModuleItem['track'];

const TRACK_FILTERS: TrackFilter[] = [
  'All',
  'Engineering & Product',
  'Automation & Agents',
  'Growth & Venture',
];

export function CurriculumAndMentorship() {
  const [activeTrack, setActiveTrack] = useState<TrackFilter>('All');

  const filteredModules =
    activeTrack === 'All'
      ? CURRICULUM_MODULES
      : CURRICULUM_MODULES.filter((m) => m.track === activeTrack);

  return (
    <>
      {/* Section 13: Complete 10-Module Curriculum & Learning Roadmap */}
      <section
        id="curriculum"
        className="relative border-t border-[#FEFAEE]/12 bg-gradient-to-b from-[#071209] via-[#102410] to-[#071209] py-16 sm:py-24"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="text-center max-w-3xl mx-auto">
              <span className="inline-block rounded-full border border-[#FEFAEE]/25 bg-[#264A24] px-4 py-1 text-xs font-bold uppercase tracking-widest text-[#FEFAEE]">
                Complete 10-Module Curriculum
              </span>
              <h2 className="mt-4 text-3xl font-extrabold text-[#FEFAEE] sm:text-4xl lg:text-[2.65rem]">
                What You Will Build &amp; Master in{' '}
                <span className="abc-grad-text">2 Months</span>
              </h2>
              <p className="mt-3 text-sm text-[#FEFAEE]/80 sm:text-base">
                10 Structured Curriculum Modules across Engineering &amp; Product, Automation &amp;
                Agents, and Growth &amp; Venture — delivered Live Online with 10+ Practical Projects.
              </p>
            </div>
          </Reveal>

          {/* Interactive Track Filter Tabs */}
          <div
            role="tablist"
            aria-label="Filter curriculum modules by track"
            className="mt-9 flex flex-wrap items-center justify-center gap-2.5"
          >
            {TRACK_FILTERS.map((track) => {
              const selected = activeTrack === track;
              return (
                <button
                  key={track}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  onClick={() => setActiveTrack(track)}
                  className={`rounded-full px-4 py-2 text-xs sm:text-sm font-bold transition cursor-pointer ${
                    selected
                      ? 'bg-[#FEFAEE] text-[#264A24] shadow-[0_0_20px_rgba(254,250,238,0.28)]'
                      : 'border border-[#FEFAEE]/20 bg-[#132913] text-[#FEFAEE]/85 hover:border-[#FEFAEE]/55 hover:text-[#FEFAEE]'
                  }`}
                >
                  {track === 'All' ? 'All 10 Modules' : track}
                </button>
              );
            })}
          </div>

          {/* Module Cards Grid */}
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {filteredModules.map((mod) => (
              <article
                key={mod.number}
                className="abc-dark-card flex flex-col justify-between rounded-2xl p-6"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono text-lg font-extrabold text-[#9ed498]">
                      {mod.number}
                    </span>
                    <span className="rounded-full border border-[#FEFAEE]/15 bg-[#264A24]/70 px-2.5 py-0.5 text-[11px] font-medium text-[#FEFAEE]">
                      {mod.track}
                    </span>
                  </div>
                  <h3 className="mt-3 font-serif text-xl font-bold text-[#FEFAEE]">{mod.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#FEFAEE]/80">{mod.summary}</p>
                </div>

                <ul className="mt-4 space-y-1.5 border-t border-[#FEFAEE]/12 pt-3.5 text-xs text-[#FEFAEE]/90">
                  {mod.deliverables.map((del) => (
                    <li key={del} className="flex items-center gap-2">
                      <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-[#9ed498]" />
                      <span>{del}</span>
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>

          {/* 3-Phase Learning Roadmap */}
          <Reveal>
            <div className="mt-16">
              <h3 className="text-center text-2xl font-extrabold text-[#FEFAEE] sm:text-3xl">
                Your Learning Roadmap: Training to{' '}
                <span className="abc-grad-text">1-Year Mentorship</span>
              </h3>
              <div className="mt-8 grid gap-6 lg:grid-cols-3">
                {ROADMAP_PHASES.map((phase) => (
                  <div key={phase.phase} className="abc-emerald-card rounded-3xl p-6">
                    <div className="flex items-center justify-between gap-2">
                      <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#c7e8c2]">
                        <CalendarClock className="h-3.5 w-3.5" />
                        {phase.phase}
                      </span>
                      <span className="rounded-full bg-[#FEFAEE] px-2.5 py-0.5 text-[11px] font-bold text-[#264A24]">
                        {phase.focus}
                      </span>
                    </div>
                    <h4 className="mt-3 font-serif text-xl font-bold text-[#FEFAEE]">
                      {phase.title}
                    </h4>
                    <ul className="mt-4 space-y-2.5 text-sm text-[#FEFAEE]/85">
                      {phase.points.map((pt) => (
                        <li key={pt} className="flex items-start gap-2.5">
                          <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#9ed498]" />
                          <span>{pt}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Section 15: Mentorship & Guided Learning */}
      <section
        id="mentorship"
        className="relative border-t border-[#FEFAEE]/12 abc-dual-bg py-16 sm:py-24"
      >
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="rounded-3xl border border-[#FEFAEE]/20 bg-[#0d1f0d]/95 p-7 sm:p-10 lg:p-12">
              <div className="grid gap-8 lg:grid-cols-12 items-center">
                <div className="lg:col-span-7 space-y-5">
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-[#FEFAEE]/25 bg-[#264A24] px-3.5 py-1 text-xs font-bold uppercase tracking-widest text-[#FEFAEE]">
                    <GraduationCap className="h-4 w-4" />
                    Mentor-Guided Learning &amp; 1 Year Mentorship
                  </span>
                  <h2 className="text-3xl font-extrabold text-[#FEFAEE] sm:text-4xl">
                    Live Mentor Guidance During Training.{' '}
                    <span className="abc-grad-text">1 Full Year of Continued Support.</span>
                  </h2>

                  {/* Cream Highlight Card with Logo Forest Green accent bar */}
                  <div className="rounded-2xl border-l-4 border-[#264A24] bg-[#FEFAEE] p-5 text-[#1a3719] shadow-xl">
                    <p className="text-sm font-semibold leading-relaxed sm:text-base">
                      <strong>{VEDANCO_BRAND.name}</strong> is built on practical, hands-on
                      systems designed to help learners move from confusion to confident real-world
                      execution — backed by <strong>10+ Practical Projects</strong> and{' '}
                      <strong>1 Year Mentorship</strong>.
                    </p>
                  </div>

                  <div className="grid gap-3 pt-1 sm:grid-cols-2">
                    {[
                      'Live Online Interactive Practical Sessions',
                      'Project & Workflow Implementation Reviews',
                      '1 Year Continued Mentorship Support',
                      'Career, Freelancing & Outreach Guidance',
                    ].map((item) => (
                      <div
                        key={item}
                        className="flex items-center gap-2.5 rounded-xl border border-[#FEFAEE]/12 bg-[#071209]/80 px-4 py-3 text-sm font-medium text-[#FEFAEE]"
                      >
                        <CheckCircle2 className="h-4 w-4 shrink-0 text-[#9ed498]" />
                        <span>{item}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="lg:col-span-5">
                  <div className="rounded-2xl border border-[#FEFAEE]/20 bg-[#081509] p-6 space-y-4">
                    <div className="flex items-center gap-3">
                      <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#264A24] text-[#FEFAEE]">
                        <Compass className="h-6 w-6" />
                      </div>
                      <div>
                        <p className="text-xs font-bold uppercase tracking-wider text-[#9ed498]">
                          Single Active Course Policy
                        </p>
                        <h3 className="font-serif text-lg font-bold text-[#FEFAEE]">
                          Focused Quality Over Crowded Catalogs
                        </h3>
                      </div>
                    </div>
                    <p className="text-xs leading-relaxed text-[#FEFAEE]/80 sm:text-sm">
                      At this stage,{' '}
                      <strong className="text-[#FEFAEE]">AI Practical Training</strong> is the only
                      active course open for admission at {VEDANCO_BRAND.name}. Our long-term
                      multidisciplinary education vision spans:
                    </p>
                    <div className="flex flex-wrap gap-1.5">
                      {LONG_TERM_DISCIPLINES.map((field) => (
                        <span
                          key={field}
                          className="rounded-md border border-[#FEFAEE]/15 bg-[#264A24]/45 px-2.5 py-1 text-[11px] text-[#FEFAEE]/90"
                        >
                          {field}
                        </span>
                      ))}
                    </div>
                    <p className="flex items-start gap-2 text-[11px] leading-relaxed text-[#FEFAEE]/75 border-t border-[#FEFAEE]/12 pt-3">
                      <ShieldCheck className="h-4 w-4 shrink-0 text-[#9ed498] mt-0.5" />
                      <span>
                        Note: These eight fields represent our long-term institutional roadmap and
                        do not currently accept admissions.
                      </span>
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
