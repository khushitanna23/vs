import { ArrowRight, BookOpen, Calendar, Laptop, MessageCircle, ShieldCheck, Users } from 'lucide-react';
import { VEDANCO_BRAND, buildWhatsAppEnquiryUrl } from '../data/vedancoData';
import { HeroShowcaseBanner } from './AIVisuals';
import { Reveal } from './Reveal';

const ABC_STYLE_META_BOXES = [
  { icon: Calendar, label: 'Duration', value: '2 Months' },
  { icon: Laptop, label: 'Mode', value: 'Live Online' },
  { icon: BookOpen, label: 'Projects', value: '10+ Practical Builds' },
  { icon: Users, label: 'Support', value: '1 Year Mentorship' },
];

export function HeroSection() {
  return (
    <section
      id="top"
      className="relative overflow-hidden border-b border-[#FEFAEE]/12 bg-gradient-to-b from-[#071209] via-[#132913] to-[#071209] pt-12 pb-16 sm:pt-16 sm:pb-24"
    >
      {/* Ambient Logo Forest Green & Cream glow beams */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 left-1/4 h-72 w-72 rounded-full bg-[#264A24]/55 blur-[130px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 right-1/4 h-72 w-72 rounded-full bg-[#72b66b]/20 blur-[130px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-14 left-10 hidden h-12 w-1.5 -rotate-45 rounded-full bg-gradient-to-b from-[#FEFAEE] to-transparent opacity-70 shadow-[0_0_18px_#9ed498] md:block"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-14 right-10 hidden h-12 w-1.5 rotate-45 rounded-full bg-gradient-to-b from-[#FEFAEE] to-transparent opacity-70 shadow-[0_0_18px_#9ed498] md:block"
      />

      <div className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 text-center">
        <Reveal>
          {/* Centered Top Pill Badge */}
          <div className="inline-flex items-center gap-2 rounded-md border border-[#FEFAEE]/22 bg-[#132913]/90 px-4 py-2 text-xs font-semibold tracking-wide text-[#FEFAEE] shadow-lg sm:text-sm">
            <span className="h-2 w-2 rounded-full bg-[#9ed498] animate-pulse" />
            <span>
              {VEDANCO_BRAND.name}: {VEDANCO_BRAND.course.title} Reveals
            </span>
          </div>

          {/* Centered Power Headline */}
          <h1 className="mx-auto mt-6 max-w-4xl text-3xl font-extrabold leading-[1.18] tracking-tight text-[#FEFAEE] sm:text-5xl lg:text-[3.4rem]">
            How To Learn &amp;{' '}
            <span className="abc-grad-text">Monetize Practical AI Skills</span> — Build{' '}
            <span className="abc-grad-text">AI Products, Freelancing &amp; Agencies</span>{' '}
            For <span className="font-serif italic font-bold text-[#FEFAEE]">Paying Clients.</span>
          </h1>

          {/* Subheadline */}
          <p className="mx-auto mt-4 max-w-3xl text-sm font-medium leading-relaxed text-[#FEFAEE]/85 sm:text-lg">
            {VEDANCO_BRAND.tagline} A Step-by-Step{' '}
            <strong className="text-[#FEFAEE]">2-Month Live Online Program</strong> covering{' '}
            <strong className="text-[#c7e8c2]">10 Structured Modules</strong>,{' '}
            <strong className="text-[#c7e8c2]">10+ Practical Projects</strong> &amp;{' '}
            <strong className="text-[#FEFAEE]">1 Year Mentorship</strong> to build AI Web, SaaS,
            Call Agents, Freelancing &amp; Client Acquisition skills.
          </p>
        </Reveal>

        {/* Centered Hero Showcase Card with Rotating 3D Orb */}
        <Reveal delayMs={100}>
          <HeroShowcaseBanner />
        </Reveal>

        {/* Full-Width Animated CTA Shell */}
        <Reveal delayMs={160}>
          <div className="mx-auto mt-6 max-w-3xl">
            <div className="abc-cta-shell rounded-2xl p-2 sm:p-2.5">
              <a
                href="#admissions"
                className="abc-cta-btn flex w-full flex-col items-center justify-center gap-1 rounded-xl px-6 py-4 text-center font-extrabold uppercase tracking-wide text-[#FEFAEE] sm:flex-row sm:gap-3 sm:py-5 sm:text-lg"
              >
                <span>Register for Free</span>
                <ArrowRight className="h-5 w-5 shrink-0" />
              </a>
            </div>

            {/* Secondary Action Links */}
            <div className="mt-4 flex flex-wrap items-center justify-center gap-4 text-xs font-semibold sm:text-sm">
              <a
                href="#curriculum"
                className="inline-flex items-center gap-1.5 text-[#c7e8c2] underline-offset-4 hover:text-[#FEFAEE] hover:underline"
              >
                <BookOpen className="h-4 w-4" />
                View 10-Module Syllabus
              </a>
              <span aria-hidden="true" className="text-[#FEFAEE]/30">
                •
              </span>
              <a
                href={buildWhatsAppEnquiryUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-[#c7e8c2] underline-offset-4 hover:text-[#FEFAEE] hover:underline"
              >
                <MessageCircle className="h-4 w-4" />
                WhatsApp ({VEDANCO_BRAND.whatsappDisplay})
              </a>
            </div>
          </div>
        </Reveal>

        {/* 4-Column Icon Strip */}
        <Reveal delayMs={220}>
          <div
            id="program"
            className="mx-auto mt-8 grid max-w-4xl grid-cols-2 gap-3 sm:grid-cols-4 sm:gap-4"
          >
            {ABC_STYLE_META_BOXES.map((box) => {
              const Icon = box.icon;
              return (
                <div
                  key={box.label}
                  className="abc-dark-card flex items-center gap-3 rounded-xl px-4 py-3.5 text-left"
                >
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#264A24] text-[#FEFAEE]">
                    <Icon className="h-5 w-5" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-[11px] font-medium uppercase tracking-wider text-[#FEFAEE]/65">
                      {box.label}
                    </p>
                    <p className="truncate text-sm font-bold text-[#FEFAEE] sm:text-base">
                      {box.value}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>

          <p className="mt-5 inline-flex items-center justify-center gap-2 text-xs text-[#FEFAEE]/75">
            <ShieldCheck className="h-4 w-4 shrink-0 text-[#9ed498]" />
            Official Active Program of {VEDANCO_BRAND.name} · Admission via official enquiry review
            &amp; unique Application ID.
          </p>
        </Reveal>
      </div>
    </section>
  );
}
