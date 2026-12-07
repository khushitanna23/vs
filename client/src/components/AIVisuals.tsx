import {
  ArrowRight,
  Bot,
  Briefcase,
  CheckCircle2,
  Cpu,
  Globe,
  Layers,
  MessageCircle,
  PhoneCall,
  Sparkles,
  TrendingUp,
} from 'lucide-react';
import { VEDANCO_BRAND } from '../data/vedancoData';

export function HeroShowcaseBanner() {
  return (
    <div className="relative mx-auto mt-10 max-w-4xl">
      {/* Rotating 3D Logo-Green & Cream Orb peeking behind the top edge */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-14 left-1/2 -translate-x-1/2 h-40 w-40 sm:h-52 sm:w-52"
      >
        <div className="h-full w-full rounded-full bg-gradient-to-tr from-[#264A24] via-[#72b66b] to-[#FEFAEE] opacity-85 blur-[2px] animate-spin-slow shadow-[0_0_80px_rgba(114,182,107,0.45)]" />
        <div className="absolute inset-3 rounded-full bg-gradient-to-b from-[#0b1c0c] via-[#173317] to-[#071209]" />
        <div className="absolute inset-6 rounded-full border border-[#FEFAEE]/30 animate-spin-slow" />
      </div>

      {/* Main Centered Dark Forest Showcase Frame */}
      <div className="relative z-10 overflow-hidden rounded-3xl border border-[#FEFAEE]/22 bg-gradient-to-b from-[#163315] via-[#0c1d0c] to-[#071209] p-5 sm:p-8 shadow-[0_30px_90px_-15px_rgba(38,74,36,0.65)]">
        <div className="pointer-events-none absolute inset-0 abc-dot-grid opacity-30" />

        {/* Top Pill inside card */}
        <div className="relative flex flex-col items-center text-center">
          <span className="inline-flex items-center gap-2 rounded-full border border-[#FEFAEE]/25 bg-[#264A24] px-4 py-1.5 text-[11px] font-extrabold uppercase tracking-[0.14em] text-[#FEFAEE] shadow-lg">
            <Sparkles className="h-3.5 w-3.5 text-[#c7e8c2]" />
            {VEDANCO_BRAND.course.statusLabel} · {VEDANCO_BRAND.course.mode}
          </span>

          <h2 className="mt-4 font-serif text-2xl font-bold text-[#FEFAEE] sm:text-4xl">
            {VEDANCO_BRAND.course.title} —{' '}
            <span className="abc-grad-text font-sans font-extrabold">
              10 Modules · 10+ Practical Projects
            </span>
          </h2>
          <p className="mt-2 max-w-2xl text-xs text-[#FEFAEE]/80 sm:text-sm">
            {VEDANCO_BRAND.course.summary}
          </p>
        </div>

        {/* Visual 3-Track System Preview */}
        <div className="relative mt-6 grid gap-3 sm:grid-cols-3">
          <div className="rounded-2xl border border-[#FEFAEE]/15 bg-[#0a190c]/90 p-4 text-left">
            <div className="flex items-center justify-between">
              <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#264A24] text-[#FEFAEE]">
                <Globe className="h-5 w-5" />
              </div>
              <span className="text-[10px] font-mono font-bold text-[#9ed498]">MODULES 01–03</span>
            </div>
            <h3 className="mt-3 text-sm font-bold text-[#FEFAEE]">Engineering &amp; Product</h3>
            <p className="mt-1 text-xs text-[#FEFAEE]/75">
              AI Web Development, AI App Development &amp; AI SaaS Development
            </p>
          </div>

          <div className="rounded-2xl border border-[#9ed498]/40 bg-[#142d14]/95 p-4 text-left shadow-[0_0_30px_-10px_rgba(114,182,107,0.3)]">
            <div className="flex items-center justify-between">
              <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#FEFAEE] text-[#264A24]">
                <PhoneCall className="h-5 w-5" />
              </div>
              <span className="text-[10px] font-mono font-bold text-[#FEFAEE]">MODULES 04–05</span>
            </div>
            <h3 className="mt-3 text-sm font-bold text-[#FEFAEE]">Automation &amp; Agents</h3>
            <p className="mt-1 text-xs text-[#FEFAEE]/80">
              AI Call Agents &amp; End-to-End AI Business Automation
            </p>
          </div>

          <div className="rounded-2xl border border-[#FEFAEE]/15 bg-[#0a190c]/90 p-4 text-left">
            <div className="flex items-center justify-between">
              <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#264A24] text-[#FEFAEE]">
                <Briefcase className="h-5 w-5" />
              </div>
              <span className="text-[10px] font-mono font-bold text-[#9ed498]">MODULES 06–10</span>
            </div>
            <h3 className="mt-3 text-sm font-bold text-[#FEFAEE]">Growth &amp; Venture</h3>
            <p className="mt-1 text-xs text-[#FEFAEE]/75">
              AI Marketing, Branding, Freelancing, AI Agency &amp; Client Acquisition
            </p>
          </div>
        </div>

        {/* Bottom Live Status Bar */}
        <div className="relative mt-4 flex flex-wrap items-center justify-between gap-2 rounded-xl border border-[#FEFAEE]/15 bg-[#060f07]/85 px-4 py-2.5 text-xs text-[#FEFAEE]">
          <span className="inline-flex items-center gap-2 font-semibold">
            <span className="h-2 w-2 rounded-full bg-[#9ed498] animate-ping" />
            Official Institutional Program · {VEDANCO_BRAND.location}
          </span>
          <span className="font-bold text-[#c7e8c2]">
            Course Fee: {VEDANCO_BRAND.course.fee} · {VEDANCO_BRAND.course.mentorship}
          </span>
        </div>
      </div>
    </div>
  );
}

export function CapabilityVisual({
  type,
}: {
  type: 'web-app-saas' | 'call-automation' | 'marketing-brand' | 'agency-sales';
}) {
  if (type === 'web-app-saas') {
    return (
      <div className="relative overflow-hidden rounded-2xl border border-[#FEFAEE]/20 bg-gradient-to-br from-[#122712] via-[#0b190b] to-[#071209] p-4">
        <div className="pointer-events-none absolute -right-8 -top-8 h-28 w-28 rounded-full bg-[#72b66b]/20 blur-2xl" />
        <div className="flex items-center justify-between border-b border-[#FEFAEE]/12 pb-2.5">
          <div className="flex items-center gap-1.5">
            <span className="h-2.5 w-2.5 rounded-full bg-[#FEFAEE]/60" />
            <span className="h-2.5 w-2.5 rounded-full bg-[#9ed498]" />
            <span className="h-2.5 w-2.5 rounded-full bg-[#4F8A49]" />
          </div>
          <span className="text-[10px] font-mono uppercase tracking-wider text-[#9ed498]">
            ai-product-studio
          </span>
        </div>
        <div className="mt-3 grid grid-cols-3 gap-2">
          {[
            { icon: Globe, label: 'AI Web', mod: '01' },
            { icon: Cpu, label: 'AI App', mod: '02' },
            { icon: Layers, label: 'AI SaaS', mod: '03' },
          ].map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.mod}
                className="rounded-xl border border-[#FEFAEE]/12 bg-[#071209]/80 p-2.5 text-center"
              >
                <Icon className="mx-auto h-5 w-5 text-[#9ed498]" />
                <p className="mt-1.5 text-xs font-bold text-[#FEFAEE]">{item.label}</p>
                <p className="text-[10px] font-mono text-[#FEFAEE]/60">Mod {item.mod}</p>
              </div>
            );
          })}
        </div>
      </div>
    );
  }

  if (type === 'call-automation') {
    return (
      <div className="relative overflow-hidden rounded-2xl border border-[#FEFAEE]/20 bg-gradient-to-br from-[#122712] via-[#0b190b] to-[#071209] p-4">
        <div className="pointer-events-none absolute -left-8 -bottom-8 h-28 w-28 rounded-full bg-[#264A24]/40 blur-2xl" />
        <div className="flex items-center justify-between border-b border-[#FEFAEE]/12 pb-2.5">
          <span className="inline-flex items-center gap-1.5 text-[11px] font-bold text-[#9ed498]">
            <Bot className="h-4 w-4" /> AI Voice &amp; Workflow Agent
          </span>
          <span className="rounded-full bg-[#264A24] px-2 py-0.5 text-[10px] font-bold text-[#FEFAEE]">
            LIVE FLOW
          </span>
        </div>
        <div className="mt-3 space-y-2">
          <div className="flex items-center justify-between rounded-xl border border-[#FEFAEE]/12 bg-[#071209]/80 px-3 py-2">
            <div className="flex items-center gap-2">
              <PhoneCall className="h-4 w-4 text-[#9ed498]" />
              <span className="text-xs font-semibold text-[#FEFAEE]">AI Call Agent Handler</span>
            </div>
            <div className="flex items-end gap-0.5 h-4">
              <span className="w-1 h-2 bg-[#9ed498] rounded-full animate-pulse" />
              <span className="w-1 h-4 bg-[#FEFAEE] rounded-full animate-pulse" />
              <span className="w-1 h-3 bg-[#72b66b] rounded-full animate-pulse" />
              <span className="w-1 h-4 bg-[#9ed498] rounded-full animate-pulse" />
            </div>
          </div>
          <div className="flex items-center justify-between rounded-xl border border-[#9ed498]/30 bg-[#1a3719]/75 px-3 py-2">
            <span className="text-xs font-medium text-[#FEFAEE]">
              Trigger → AI Decision → Automated Action
            </span>
            <ArrowRight className="h-3.5 w-3.5 text-[#9ed498]" />
          </div>
        </div>
      </div>
    );
  }

  if (type === 'marketing-brand') {
    return (
      <div className="relative overflow-hidden rounded-2xl border border-[#FEFAEE]/20 bg-gradient-to-br from-[#122712] via-[#0b190b] to-[#071209] p-4">
        <div className="flex items-center justify-between border-b border-[#FEFAEE]/12 pb-2.5">
          <span className="inline-flex items-center gap-1.5 text-[11px] font-bold text-[#9ed498]">
            <TrendingUp className="h-4 w-4" /> AI Marketing &amp; Brand Authority
          </span>
          <span className="text-[10px] font-mono text-[#FEFAEE]/70">MOD 06–07</span>
        </div>
        <div className="mt-3 grid grid-cols-2 gap-2.5">
          <div className="rounded-xl border border-[#FEFAEE]/12 bg-[#071209]/80 p-3">
            <p className="text-[10px] font-bold uppercase tracking-wider text-[#9ed498]">
              AI Marketing
            </p>
            <p className="mt-1 text-xs font-semibold text-[#FEFAEE]">Campaigns &amp; Creatives</p>
            <div className="mt-2 h-1.5 w-full rounded-full bg-[#FEFAEE]/10">
              <div className="h-1.5 w-4/5 rounded-full bg-gradient-to-r from-[#72b66b] to-[#FEFAEE]" />
            </div>
          </div>
          <div className="rounded-xl border border-[#FEFAEE]/12 bg-[#071209]/80 p-3">
            <p className="text-[10px] font-bold uppercase tracking-wider text-[#c7e8c2]">
              Personal Brand
            </p>
            <p className="mt-1 text-xs font-semibold text-[#FEFAEE]">Visibility &amp; Authority</p>
            <div className="mt-2 h-1.5 w-full rounded-full bg-[#FEFAEE]/10">
              <div className="h-1.5 w-5/6 rounded-full bg-gradient-to-r from-[#FEFAEE] to-[#72b66b]" />
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="relative overflow-hidden rounded-2xl border border-[#FEFAEE]/20 bg-gradient-to-br from-[#122712] via-[#0b190b] to-[#071209] p-4">
      <div className="flex items-center justify-between border-b border-[#FEFAEE]/12 pb-2.5">
        <span className="inline-flex items-center gap-1.5 text-[11px] font-bold text-[#9ed498]">
          <MessageCircle className="h-4 w-4" /> Freelancing, Agency &amp; Sales System
        </span>
        <span className="text-[10px] font-mono text-[#FEFAEE]/70">MOD 08–10</span>
      </div>
      <div className="mt-3 space-y-2">
        {[
          '08 · Freelancing Service Offer & Scoping',
          '09 · AI Agency Building & Delivery Systems',
          '10 · Sales & Client Acquisition Playbook',
        ].map((item) => (
          <div
            key={item}
            className="flex items-center gap-2 rounded-lg border border-[#FEFAEE]/12 bg-[#071209]/80 px-3 py-2 text-xs text-[#FEFAEE]"
          >
            <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-[#9ed498]" />
            <span>{item}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
