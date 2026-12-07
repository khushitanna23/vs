import { ArrowDown, Bot, CheckCircle2, Shield, Sparkles, XCircle } from 'lucide-react';
import {
  COMPARISON_TRADITIONAL,
  COMPARISON_VEDANCO,
  TRANSFORMATION_AFTER,
  TRANSFORMATION_BEFORE,
  VEDANCO_BRAND,
  VEDANCO_VALUES,
} from '../data/vedancoData';
import { Reveal } from './Reveal';

const THREE_PRINCIPLES = [
  {
    badge: '#Principle 1',
    text: "You don't need years of scattered theory — only a structured 10-module practical framework.",
  },
  {
    badge: '#Principle 2',
    text: '10+ Practical Projects ensure you build real AI websites, apps, SaaS, call agents & automations.',
  },
  {
    badge: '#Principle 3',
    text: '1 Year Mentorship supports you beyond the 2-month live classes as you freelance and acquire clients.',
  },
];

const WHO_SHOULD_JOIN = [
  {
    strong: 'Students & Freshers',
    text: 'who want practical AI engineering, automation, and career-ready project experience beyond textbook theory.',
  },
  {
    strong: 'Freelancers',
    text: 'who want to expand into AI Web, App, SaaS, Call Agents, and high-value client services.',
  },
  {
    strong: 'Working Professionals',
    text: 'looking to master practical AI automation and modern product workflows through Live Online sessions.',
  },
  {
    strong: 'Aspiring Founders & Agency Builders',
    text: 'seeking a clear, structured pathway into AI Agency Building, AI Marketing, Personal Branding & Sales.',
  },
  {
    strong: 'Beginners Feeling Overwhelmed',
    text: 'by fast-moving AI tools who want a mentor-guided 10-module roadmap from scratch.',
  },
];

export function ComparisonAndJourney() {
  return (
    <>
      {/* Section 4 (ABC Red vs Green Comparison): Why Choose Vedanco */}
      <section id="why-vedanco" className="relative border-b border-white/10 bg-[#000000] py-16 sm:py-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="text-center max-w-3xl mx-auto">
              <span className="inline-block rounded-full border border-[#01e022]/30 bg-[#0d1412] px-4 py-1 text-xs font-bold uppercase tracking-widest text-[#51ff25]">
                Why Choose {VEDANCO_BRAND.shortName}
              </span>
              <h2 className="mt-4 text-3xl font-extrabold text-white sm:text-4xl">
                Why Spend Months On Passive Theory When You Can{' '}
                <span className="abc-grad-text">Build Practical AI Systems In 2 Months?</span>
              </h2>
            </div>
          </Reveal>

          {/* Exact ABC Red Gradient vs Green Gradient Cards */}
          <div className="mt-12 grid gap-6 lg:grid-cols-2">
            {/* Red Card */}
            <Reveal delayMs={60}>
              <div
                style={{
                  background: 'linear-gradient(180deg, #000000 0%, rgba(236, 0, 1, 0.14) 100%)',
                  borderColor: 'rgba(236, 0, 1, 0.35)',
                }}
                className="h-full rounded-3xl border p-6 sm:p-8"
              >
                <div className="flex items-center justify-between gap-2 border-b border-rose-500/25 pb-4">
                  <h3 className="text-xl font-bold text-white sm:text-2xl">
                    Traditional Skills (Old Method)
                  </h3>
                  <span className="rounded-full bg-rose-500/20 px-3 py-1 text-xs font-bold text-rose-300">
                    Theory Heavy
                  </span>
                </div>
                <ul className="mt-6 space-y-4">
                  {COMPARISON_TRADITIONAL.map((item) => (
                    <li key={item} className="flex items-start gap-3 text-sm text-rose-100/90 sm:text-base">
                      <XCircle className="mt-0.5 h-5 w-5 shrink-0 text-[#ec0001]" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>

            {/* Neon Green Card */}
            <Reveal delayMs={140}>
              <div
                style={{
                  background: 'linear-gradient(180deg, #000000 0%, rgba(23, 202, 0, 0.16) 100%)',
                  borderColor: 'rgba(23, 202, 0, 0.42)',
                }}
                className="h-full rounded-3xl border p-6 sm:p-8 shadow-[0_0_50px_-15px_rgba(23,202,0,0.28)]"
              >
                <div className="flex items-center justify-between gap-2 border-b border-[#17ca00]/30 pb-4">
                  <h3 className="text-xl font-bold text-white sm:text-2xl">
                    VEDANCO AI Practical Training
                  </h3>
                  <span className="rounded-full bg-[#17ca00]/20 px-3 py-1 text-xs font-bold text-[#51ff25]">
                    Practical Model
                  </span>
                </div>
                <ul className="mt-6 space-y-4">
                  {COMPARISON_VEDANCO.map((item) => (
                    <li key={item} className="flex items-start gap-3 text-sm text-cream-50 sm:text-base">
                      <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[#17ca00]" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Section 6 (CRISP LIGHT CONTRAST SECTION matching step_6_shot_8.png): Before vs After */}
      <section className="relative bg-[#F8F8F8] text-[#16241d] py-16 sm:py-24">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="text-center max-w-3xl mx-auto">
              <span className="inline-block rounded-full bg-[#e6efe9] px-4 py-1 text-xs font-bold uppercase tracking-widest text-[#1b4332]">
                Student Transformation Journey
              </span>
              <h2 className="mt-4 font-serif text-3xl font-bold text-[#16241d] sm:text-4xl">
                From Confused About AI to{' '}
                <span className="text-[#01aa43]">Confidently Building AI Systems</span>
              </h2>
            </div>
          </Reveal>

          <div className="mt-12 grid gap-6 md:grid-cols-2">
            {/* Before Joining Card (#FFEDEE / #FFD2D2 / #F13343) */}
            <Reveal delayMs={60}>
              <div className="h-full rounded-3xl border-2 border-[#FFD2D2] bg-[#FFEDEE] p-6 sm:p-8 shadow-sm">
                <div className="rounded-2xl bg-[#F13343] px-5 py-3.5 text-center text-lg font-bold text-white shadow">
                  Before Joining AI Practical Training
                </div>
                <ul className="mt-6 space-y-4">
                  {TRANSFORMATION_BEFORE.map((item) => (
                    <li key={item} className="flex items-start gap-3 text-sm font-medium text-[#461104] sm:text-base">
                      <XCircle className="mt-0.5 h-5 w-5 shrink-0 text-[#F13343]" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>

            {/* After Completing Card (#E4FFEC / #01AA4385 / #01AA43) */}
            <Reveal delayMs={140}>
              <div className="h-full rounded-3xl border-2 border-[#01AA43]/55 bg-[#E4FFEC] p-6 sm:p-8 shadow-sm">
                <div className="rounded-2xl bg-[#01AA43] px-5 py-3.5 text-center text-lg font-bold text-white shadow">
                  After Completing the 2-Month Program
                </div>
                <ul className="mt-6 space-y-4">
                  {TRANSFORMATION_AFTER.map((item) => (
                    <li key={item} className="flex items-start gap-3 text-sm font-medium text-[#0d231a] sm:text-base">
                      <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[#01AA43]" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Section 7 (ABC 3 Secrets Dark Emerald Style matching step_6_shot_9.png) */}
      <section className="relative abc-dual-bg border-y border-white/10 py-16 sm:py-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="text-center max-w-3xl mx-auto">
              <h2 className="text-3xl font-extrabold text-white sm:text-4xl">
                3 Core Pillars Behind{' '}
                <span className="abc-grad-text">VEDANCO&apos;s Practical Training</span>
              </h2>
            </div>
          </Reveal>

          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {THREE_PRINCIPLES.map((card, idx) => (
              <Reveal key={card.badge} delayMs={idx * 90}>
                <div className="h-full rounded-3xl border border-[#01aa43]/60 bg-[#071910] p-6 text-center shadow-[0_15px_40px_-15px_rgba(1,224,34,0.3)] transition hover:-translate-y-1">
                  <div className="rounded-xl bg-white px-4 py-3 text-xl font-extrabold text-[#252525] shadow">
                    {card.badge}
                  </div>
                  <p className="mt-5 text-base font-semibold leading-relaxed text-cream-50">
                    {card.text}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Section 8 (CRISP LIGHT "Should You Join?" + Animated Bouncing Arrow + Official Values/Vision) */}
      <section className="relative bg-[#FFFFFF] text-[#16241d] py-16 sm:py-24">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="text-center">
              <h2 className="font-serif text-3xl font-bold text-[#16241d] sm:text-4xl">
                Should You Join <span className="text-[#01aa43]">This Program?</span>
              </h2>
            </div>
          </Reveal>

          {/* Light Rounded Container with Robot Icon List (matching step_6_shot_10.png) */}
          <Reveal delayMs={80}>
            <div className="mt-10 rounded-3xl border border-[#e6dccb] bg-[#F8F8F8] p-5 sm:p-8 shadow-sm">
              <div className="space-y-3">
                {WHO_SHOULD_JOIN.map((item) => (
                  <div
                    key={item.strong}
                    className="flex items-start gap-4 rounded-2xl border border-black/10 bg-white p-4 sm:p-5 transition hover:border-[#01aa43]/50"
                  >
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#E4FFEC] text-[#01aa43]">
                      <Bot className="h-5 w-5" />
                    </div>
                    <p className="text-sm leading-relaxed text-[#33473c] sm:text-base">
                      If you&apos;re <strong className="text-[#16241d]">{item.strong}</strong>{' '}
                      {item.text}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>

          {/* Animated Bouncing Green Gradient Down Arrow (matching step_6_shot_10.png) */}
          <div className="my-10 flex justify-center">
            <a
              href="#admissions"
              aria-label="Scroll to Admission Enquiry"
              className="animate-float-bounce flex h-16 w-16 items-center justify-center rounded-full bg-gradient-to-b from-[#01e022] to-[#01aa43] text-white shadow-[0_14px_30px_rgba(1,170,67,0.4)]"
            >
              <ArrowDown className="h-8 w-8 stroke-[2.75]" />
            </a>
          </div>

          {/* Official Vision, Mission & 8 Values */}
          <Reveal>
            <div className="rounded-3xl border border-[#e6dccb] bg-[#faf6ee] p-6 sm:p-10">
              <div className="grid gap-6 md:grid-cols-2">
                <div className="rounded-2xl border border-[#e6dccb] bg-white p-6">
                  <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-widest text-[#1b4332]">
                    <Sparkles className="h-3.5 w-3.5 text-[#01aa43]" /> Our Vision
                  </span>
                  <p className="mt-3 font-serif text-lg leading-relaxed text-[#16241d]">
                    &ldquo;To build an inclusive, future-ready education ecosystem that empowers every
                    individual with practical knowledge, industry-relevant skills, career
                    opportunities and entrepreneurial capabilities — enabling them to turn their
                    dreams into reality.&rdquo;
                  </p>
                </div>

                <div className="rounded-2xl border border-[#e6dccb] bg-white p-6">
                  <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-widest text-[#1b4332]">
                    <Shield className="h-3.5 w-3.5 text-[#01aa43]" /> Our Mission
                  </span>
                  <p className="mt-3 text-base leading-relaxed text-[#33473c]">
                    To provide practical, industry-relevant education, develop real-world skills,
                    create career and placement opportunities, and empower individuals to become
                    confident professionals, entrepreneurs, and lifelong learners.
                  </p>
                </div>
              </div>

              <h3 className="mt-8 text-center font-serif text-2xl font-bold text-[#16241d]">
                Our Eight Institutional Values
              </h3>
              <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
                {VEDANCO_VALUES.map((val) => (
                  <div
                    key={val.num}
                    className="rounded-2xl border border-[#e6dccb] bg-white p-4 transition hover:border-[#01aa43]/60"
                  >
                    <span className="text-xs font-mono font-bold text-[#01aa43]">{val.num}</span>
                    <h4 className="mt-1 font-serif text-base font-bold text-[#16241d]">
                      {val.title}
                    </h4>
                    <p className="mt-1 text-xs leading-relaxed text-[#55695e]">{val.desc}</p>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
