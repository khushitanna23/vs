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
    badge: '#Secret 1',
    text: "You don't need years of scattered theory — only a clear 10-module framework to build and monetize practical AI skills.",
  },
  {
    badge: '#Secret 2',
    text: 'Businesses actively pay for AI Websites, Apps, SaaS, Call Agents & Automation when backed by real 10+ Practical Projects.',
  },
  {
    badge: '#Secret 3',
    text: 'Pairing AI engineering with Personal Branding, Freelancing & Client Acquisition unlocks independent income opportunities with 1 Year Mentorship.',
  },
];

const WHO_SHOULD_JOIN = [
  {
    strong: 'a Freelancer',
    text: 'stuck with low-paying projects who wants to upgrade to high-value AI Web, SaaS, Call Agent & Automation services.',
  },
  {
    strong: 'Working a Job',
    text: 'and want to build practical AI freelancing or agency skills alongside your routine through Live Online sessions.',
  },
  {
    strong: 'a Student or Graduate',
    text: 'looking to build 10+ Practical Projects and real career, freelancing & client acquisition readiness beyond theory.',
  },
  {
    strong: 'an Aspiring Founder',
    text: 'wanting a structured, low-cost (₹5,999) entry into AI Agency Building, AI Marketing, Personal Branding & Sales.',
  },
  {
    strong: 'New to AI',
    text: 'and feeling overwhelmed by tools, looking for a clear 2-month + 1-Year Mentorship roadmap to build & monetize AI skills.',
  },
];

export function ComparisonAndJourney() {
  return (
    <>
      {/* Section 4: Why Choose Vedanco Comparison Matrix */}
      <section
        id="why-vedanco"
        className="relative border-b border-[#FEFAEE]/10 bg-[#071209] py-16 sm:py-24"
      >
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="text-center max-w-3xl mx-auto">
              <span className="inline-block rounded-full border border-[#FEFAEE]/25 bg-[#264A24] px-4 py-1 text-xs font-bold uppercase tracking-widest text-[#FEFAEE]">
                Why Choose {VEDANCO_BRAND.shortName}
              </span>
              <h2 className="mt-4 text-3xl font-extrabold text-[#FEFAEE] sm:text-4xl">
                You Don&apos;t Need Months Of Passive Theory —{' '}
                <span className="abc-grad-text">Build Market-Ready AI Services In 2 Months</span>
              </h2>
            </div>
          </Reveal>

          <div className="mt-12 grid gap-6 lg:grid-cols-2">
            {/* Conventional Method Card */}
            <Reveal delayMs={60}>
              <div
                style={{
                  background: 'linear-gradient(180deg, #0d160e 0%, rgba(180, 45, 45, 0.16) 100%)',
                  borderColor: 'rgba(220, 80, 80, 0.35)',
                }}
                className="h-full rounded-3xl border p-6 sm:p-8"
              >
                <div className="flex items-center justify-between gap-2 border-b border-rose-400/25 pb-4">
                  <h3 className="text-xl font-bold text-[#FEFAEE] sm:text-2xl">
                    Traditional Skills (Old Method)
                  </h3>
                  <span className="rounded-full bg-rose-500/20 px-3 py-1 text-xs font-bold text-rose-200">
                    Theory Heavy
                  </span>
                </div>
                <ul className="mt-6 space-y-4">
                  {COMPARISON_TRADITIONAL.map((item) => (
                    <li key={item} className="flex items-start gap-3 text-sm text-[#FEFAEE]/85 sm:text-base">
                      <XCircle className="mt-0.5 h-5 w-5 shrink-0 text-rose-400" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>

            {/* VEDANCO Logo Forest Green Card */}
            <Reveal delayMs={140}>
              <div
                style={{
                  background: 'linear-gradient(180deg, #122812 0%, rgba(38, 74, 36, 0.72) 100%)',
                  borderColor: 'rgba(158, 212, 152, 0.45)',
                }}
                className="h-full rounded-3xl border p-6 sm:p-8 shadow-[0_0_50px_-15px_rgba(114,182,107,0.3)]"
              >
                <div className="flex items-center justify-between gap-2 border-b border-[#FEFAEE]/20 pb-4">
                  <h3 className="text-xl font-bold text-[#FEFAEE] sm:text-2xl">
                    VEDANCO AI Practical Training
                  </h3>
                  <span className="rounded-full bg-[#FEFAEE] px-3 py-1 text-xs font-bold text-[#264A24]">
                    Practical Model
                  </span>
                </div>
                <ul className="mt-6 space-y-4">
                  {COMPARISON_VEDANCO.map((item) => (
                    <li key={item} className="flex items-start gap-3 text-sm text-[#FEFAEE] sm:text-base">
                      <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[#9ed498]" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Section 6: Exact Logo Cream (#FEFAEE) Contrast Section — Before vs After */}
      <section className="relative bg-[#FEFAEE] text-[#264A24] py-16 sm:py-24">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="text-center max-w-3xl mx-auto">
              <span className="inline-block rounded-full bg-[#264A24] px-4 py-1 text-xs font-bold uppercase tracking-widest text-[#FEFAEE]">
                Student Transformation Journey
              </span>
              <h2 className="mt-4 font-serif text-3xl font-bold text-[#1a3719] sm:text-4xl">
                From Confused About AI to{' '}
                <span className="text-[#264A24] underline decoration-[#72b66b] decoration-4 underline-offset-4">
                  Confidently Building Freelance &amp; Agency Skills
                </span>
              </h2>
            </div>
          </Reveal>

          <div className="mt-12 grid gap-6 md:grid-cols-2">
            {/* Before Joining Card */}
            <Reveal delayMs={60}>
              <div className="h-full rounded-3xl border-2 border-[#f2c8c8] bg-[#fff4f2] p-6 sm:p-8 shadow-sm">
                <div className="rounded-2xl bg-[#c93b3b] px-5 py-3.5 text-center text-lg font-bold text-[#FEFAEE] shadow">
                  Before Joining AI Practical Training
                </div>
                <ul className="mt-6 space-y-4">
                  {TRANSFORMATION_BEFORE.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-3 text-sm font-medium text-[#4a1c1c] sm:text-base"
                    >
                      <XCircle className="mt-0.5 h-5 w-5 shrink-0 text-[#c93b3b]" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>

            {/* After Completing Card in Logo Green & Cream */}
            <Reveal delayMs={140}>
              <div className="h-full rounded-3xl border-2 border-[#264A24]/40 bg-[#eef6ea] p-6 sm:p-8 shadow-sm">
                <div className="rounded-2xl bg-[#264A24] px-5 py-3.5 text-center text-lg font-bold text-[#FEFAEE] shadow">
                  After Completing the 2-Month Program
                </div>
                <ul className="mt-6 space-y-4">
                  {TRANSFORMATION_AFTER.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-3 text-sm font-medium text-[#1a3719] sm:text-base"
                    >
                      <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[#264A24]" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Section 7: 3 Core Pillars (Dark Logo Green with Logo Cream Header Badges) */}
      <section className="relative abc-dual-bg border-y border-[#FEFAEE]/12 py-16 sm:py-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="text-center max-w-3xl mx-auto">
              <h2 className="text-3xl font-extrabold text-[#FEFAEE] sm:text-4xl">
                3 Secrets Behind{' '}
                <span className="abc-grad-text">Monetizing Practical AI Skills</span>
              </h2>
            </div>
          </Reveal>

          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {THREE_PRINCIPLES.map((card, idx) => (
              <Reveal key={card.badge} delayMs={idx * 90}>
                <div className="h-full rounded-3xl border border-[#FEFAEE]/25 bg-[#122712] p-6 text-center shadow-[0_15px_40px_-15px_rgba(38,74,36,0.6)] transition hover:-translate-y-1">
                  <div className="rounded-xl bg-[#FEFAEE] px-4 py-3 text-xl font-extrabold text-[#264A24] shadow">
                    {card.badge}
                  </div>
                  <p className="mt-5 text-base font-semibold leading-relaxed text-[#FEFAEE]">
                    {card.text}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Section 8: Logo Cream (#FEFAEE) "Should You Join?" + Bouncing Arrow + Official Values */}
      <section className="relative bg-[#FEFAEE] text-[#264A24] py-16 sm:py-24">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="text-center">
              <h2 className="font-serif text-3xl font-bold text-[#1a3719] sm:text-4xl">
                Should You Join <span className="text-[#264A24]">This Program?</span>
              </h2>
            </div>
          </Reveal>

          <Reveal delayMs={80}>
            <div className="mt-10 rounded-3xl border border-[#264A24]/20 bg-[#f5efe0] p-5 sm:p-8 shadow-sm">
              <div className="space-y-3">
                {WHO_SHOULD_JOIN.map((item) => (
                  <div
                    key={item.strong}
                    className="flex items-start gap-4 rounded-2xl border border-[#264A24]/15 bg-[#FEFAEE] p-4 sm:p-5 transition hover:border-[#264A24]/45"
                  >
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#264A24] text-[#FEFAEE]">
                      <Bot className="h-5 w-5" />
                    </div>
                    <p className="text-sm leading-relaxed text-[#2a4229] sm:text-base">
                      If you&apos;re <strong className="text-[#1a3719]">{item.strong}</strong>{' '}
                      {item.text}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>

          <div className="my-10 flex justify-center">
            <a
              href="#admissions"
              aria-label="Scroll to Admission Registration"
              className="animate-float-bounce flex h-16 w-16 items-center justify-center rounded-full bg-gradient-to-b from-[#3d7939] to-[#264A24] text-[#FEFAEE] shadow-[0_14px_30px_rgba(38,74,36,0.4)]"
            >
              <ArrowDown className="h-8 w-8 stroke-[2.75]" />
            </a>
          </div>

          <Reveal>
            <div className="rounded-3xl border border-[#264A24]/20 bg-[#f5efe0] p-6 sm:p-10">
              <div className="grid gap-6 md:grid-cols-2">
                <div className="rounded-2xl border border-[#264A24]/15 bg-[#FEFAEE] p-6">
                  <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-widest text-[#264A24]">
                    <Sparkles className="h-3.5 w-3.5" /> Our Vision
                  </span>
                  <p className="mt-3 font-serif text-lg leading-relaxed text-[#1a3719]">
                    &ldquo;To build an inclusive, future-ready education ecosystem that empowers every
                    individual with practical knowledge, industry-relevant skills, career
                    opportunities and entrepreneurial capabilities — enabling them to turn their
                    dreams into reality.&rdquo;
                  </p>
                </div>

                <div className="rounded-2xl border border-[#264A24]/15 bg-[#FEFAEE] p-6">
                  <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-widest text-[#264A24]">
                    <Shield className="h-3.5 w-3.5" /> Our Mission
                  </span>
                  <p className="mt-3 text-base leading-relaxed text-[#2a4229]">
                    To provide practical, industry-relevant education, develop real-world skills,
                    create career and placement opportunities, and empower individuals to become
                    confident professionals, entrepreneurs, and lifelong learners.
                  </p>
                </div>
              </div>

              <h3 className="mt-8 text-center font-serif text-2xl font-bold text-[#1a3719]">
                Our Eight Institutional Values
              </h3>
              <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
                {VEDANCO_VALUES.map((val) => (
                  <div
                    key={val.num}
                    className="rounded-2xl border border-[#264A24]/15 bg-[#FEFAEE] p-4 transition hover:border-[#264A24]/50"
                  >
                    <span className="text-xs font-mono font-bold text-[#264A24]">{val.num}</span>
                    <h4 className="mt-1 font-serif text-base font-bold text-[#1a3719]">
                      {val.title}
                    </h4>
                    <p className="mt-1 text-xs leading-relaxed text-[#3b5239]">{val.desc}</p>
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
