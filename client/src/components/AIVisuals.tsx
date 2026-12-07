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
      {/* Rotating 3D Emerald Orb peeking behind the top edge (matching aibusinesschallenge.in) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-14 left-1/2 -translate-x-1/2 h-40 w-40 sm:h-52 sm:w-52"
      >
        <div className="h-full w-full rounded-full bg-gradient-to-tr from-[#004e1c] via-[#01e022] to-[#00e5ff] opacity-80 blur-[2px] animate-spin-slow shadow-[0_0_80px_rgba(1,224,34,0.55)]" />
        <div className="absolute inset-3 rounded-full bg-gradient-to-b from-[#07150e] via-[#0d231a] to-[#05080b]" />
        <div className="absolute inset-6 rounded-full border border-emerald-400/40 animate-spin-slow" />
      </div>

      {/* Main Centered Dark Emerald Showcase Frame */}
      <div className="relative z-10 overflow-hidden rounded-3xl border border-emerald-400/30 bg-gradient-to-b from-[#0a2417] via-[#07140e] to-[#05090d] p-5 sm:p-8 shadow-[0_30px_90px_-15px_rgba(1,224,34,0.3)]">
        <div className="pointer-events-none absolute inset-0 abc-dot-grid opacity-30" />

        {/* Top Pill inside card */}
        <div className="relative flex flex-col items-center text-center">
          <span className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#01e022] to-[#0667ed] px-4 py-1.5 text-[11px] font-extrabold uppercase tracking-[0.14em] text-white shadow-lg">
            <Sparkles className="h-3.5 w-3.5" />
            {VEDANCO_BRAND.course.statusLabel} · {VEDANCO_BRAND.course.mode}
          </span>

          <h2 className="mt-4 font-serif text-2xl font-bold text-white sm:text-4xl">
            {VEDANCO_BRAND.course.title} —{' '}
            <span className="abc-grad-text font-sans font-extrabold">
              10 Modules · 10+ Practical Projects
            </span>
          </h2>
          <p className="mt-2 max-w-2xl text-xs text-cream-200/80 sm:text-sm">
            {VEDANCO_BRAND.course.summary}
          </p>
        </div>

        {/* Visual 3-Track System Preview */}
        <div className="relative mt-6 grid gap-3 sm:grid-cols-3">
          <div className="rounded-2xl border border-emerald-400/25 bg-[#081510]/90 p-4 text-left">
            <div className="flex items-center justify-between">
              <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-cyan-400/15 text-cyan-300">
                <Globe className="h-5 w-5" />
              </div>
              <span className="text-[10px] font-mono font-bold text-cyan-300">MODULES 01–03</span>
            </div>
            <h3 className="mt-3 text-sm font-bold text-white">Engineering &amp; Product</h3>
            <p className="mt-1 text-xs text-cream-200/75">
              AI Web Development, AI App Development &amp; AI SaaS Development
            </p>
          </div>

          <div className="rounded-2xl border border-emerald-400/35 bg-[#0a1d14]/95 p-4 text-left shadow-[0_0_30px_-10px_rgba(1,224,34,0.3)]">
            <div className="flex items-center justify-between">
              <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-emerald-400/20 text-[#51ff25]">
                <PhoneCall className="h-5 w-5" />
              </div>
              <span className="text-[10px] font-mono font-bold text-[#51ff25]">MODULES 04–05</span>
            </div>
            <h3 className="mt-3 text-sm font-bold text-white">Automation &amp; Agents</h3>
            <p className="mt-1 text-xs text-cream-200/75">
              AI Call Agents &amp; End-to-End AI Business Automation
            </p>
          </div>

          <div className="rounded-2xl border border-emerald-400/25 bg-[#081510]/90 p-4 text-left">
            <div className="flex items-center justify-between">
              <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-emerald-400/15 text-emerald-300">
                <Briefcase className="h-5 w-5" />
              </div>
              <span className="text-[10px] font-mono font-bold text-emerald-300">MODULES 06–10</span>
            </div>
            <h3 className="mt-3 text-sm font-bold text-white">Growth &amp; Venture</h3>
            <p className="mt-1 text-xs text-cream-200/75">
              AI Marketing, Branding, Freelancing, AI Agency &amp; Client Acquisition
            </p>
          </div>
        </div>

        {/* Bottom Live Status Bar */}
        <div className="relative mt-4 flex flex-wrap items-center justify-between gap-2 rounded-xl border border-white/10 bg-black/50 px-4 py-2.5 text-xs text-cream-100">
          <span className="inline-flex items-center gap-2 font-semibold">
            <span className="h-2 w-2 rounded-full bg-[#01e022] animate-ping" />
            Official Institutional Program · {VEDANCO_BRAND.location}
          </span>
          <span className="font-bold text-[#51ff25]">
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
      <div className="relative overflow-hidden rounded-2xl border border-emerald-400/25 bg-gradient-to-br from-[#071912] via-[#081116] to-[#05080b] p-4">
        <div className="pointer-events-none absolute -right-8 -top-8 h-28 w-28 rounded-full bg-cyan-400/20 blur-2xl" />
        <div className="flex items-center justify-between border-b border-white/10 pb-2.5">
          <div className="flex items-center gap-1.5">
            <span className="h-2.5 w-2.5 rounded-full bg-rose-400" />
            <span className="h-2.5 w-2.5 rounded-full bg-amber-400" />
            <span className="h-2.5 w-2.5 rounded-full bg-[#01e022]" />
          </div>
          <span className="text-[10px] font-mono uppercase tracking-wider text-cyan-300">
            ai-product-studio
          </span>
        </div>
        <div className="mt-3 grid grid-cols-3 gap-2">
          {[
            { icon: Globe, label: 'AI Web', mod: '01', color: 'text-cyan-300' },
            { icon: Cpu, label: 'AI App', mod: '02', color: 'text-[#51ff25]' },
            { icon: Layers, label: 'AI SaaS', mod: '03', color: 'text-emerald-300' },
          ].map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.mod}
                className="rounded-xl border border-white/10 bg-black/50 p-2.5 text-center"
              >
                <Icon className={`mx-auto h-5 w-5 ${item.color}`} />
                <p className="mt-1.5 text-xs font-bold text-white">{item.label}</p>
                <p className="text-[10px] font-mono text-cream-200/60">Mod {item.mod}</p>
              </div>
            );
          })}
        </div>
      </div>
    );
  }

  if (type === 'call-automation') {
    return (
      <div className="relative overflow-hidden rounded-2xl border border-emerald-400/25 bg-gradient-to-br from-[#061c11] via-[#07110d] to-[#05080b] p-4">
        <div className="pointer-events-none absolute -left-8 -bottom-8 h-28 w-28 rounded-full bg-[#01e022]/20 blur-2xl" />
        <div className="flex items-center justify-between border-b border-white/10 pb-2.5">
          <span className="inline-flex items-center gap-1.5 text-[11px] font-bold text-[#51ff25]">
            <Bot className="h-4 w-4" /> AI Voice &amp; Workflow Agent
          </span>
          <span className="rounded-full bg-[#01e022]/15 px-2 py-0.5 text-[10px] font-bold text-[#51ff25]">
            LIVE FLOW
          </span>
        </div>
        <div className="mt-3 space-y-2">
          <div className="flex items-center justify-between rounded-xl border border-white/10 bg-black/55 px-3 py-2">
            <div className="flex items-center gap-2">
              <PhoneCall className="h-4 w-4 text-cyan-300" />
              <span className="text-xs font-semibold text-white">AI Call Agent Handler</span>
            </div>
            <div className="flex items-end gap-0.5 h-4">
              <span className="w-1 h-2 bg-[#01e022] rounded-full animate-pulse" />
              <span className="w-1 h-4 bg-cyan-400 rounded-full animate-pulse" />
              <span className="w-1 h-3 bg-[#01e022] rounded-full animate-pulse" />
              <span className="w-1 h-4 bg-emerald-300 rounded-full animate-pulse" />
            </div>
          </div>
          <div className="flex items-center justify-between rounded-xl border border-emerald-400/25 bg-forest-950/90 px-3 py-2">
            <span className="text-xs font-medium text-emerald-200">
              Trigger → AI Decision → Automated Action
            </span>
            <ArrowRight className="h-3.5 w-3.5 text-[#51ff25]" />
          </div>
        </div>
      </div>
    );
  }

  if (type === 'marketing-brand') {
    return (
      <div className="relative overflow-hidden rounded-2xl border border-emerald-400/25 bg-gradient-to-br from-[#07151b] via-[#071410] to-[#05080b] p-4">
        <div className="flex items-center justify-between border-b border-white/10 pb-2.5">
          <span className="inline-flex items-center gap-1.5 text-[11px] font-bold text-cyan-300">
            <TrendingUp className="h-4 w-4" /> AI Marketing &amp; Brand Authority
          </span>
          <span className="text-[10px] font-mono text-cream-200/70">MOD 06–07</span>
        </div>
        <div className="mt-3 grid grid-cols-2 gap-2.5">
          <div className="rounded-xl border border-white/10 bg-black/50 p-3">
            <p className="text-[10px] font-bold uppercase tracking-wider text-[#51ff25]">
              AI Marketing
            </p>
            <p className="mt-1 text-xs font-semibold text-white">Campaigns &amp; Creatives</p>
            <div className="mt-2 h-1.5 w-full rounded-full bg-white/10">
              <div className="h-1.5 w-4/5 rounded-full bg-gradient-to-r from-[#01e022] to-cyan-400" />
            </div>
          </div>
          <div className="rounded-xl border border-white/10 bg-black/50 p-3">
            <p className="text-[10px] font-bold uppercase tracking-wider text-cyan-300">
              Personal Brand
            </p>
            <p className="mt-1 text-xs font-semibold text-white">Visibility &amp; Authority</p>
            <div className="mt-2 h-1.5 w-full rounded-full bg-white/10">
              <div className="h-1.5 w-5/6 rounded-full bg-gradient-to-r from-cyan-400 to-[#01e022]" />
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="relative overflow-hidden rounded-2xl border border-emerald-400/25 bg-gradient-to-br from-[#071912] via-[#091214] to-[#05080b] p-4">
      <div className="flex items-center justify-between border-b border-white/10 pb-2.5">
        <span className="inline-flex items-center gap-1.5 text-[11px] font-bold text-emerald-300">
          <MessageCircle className="h-4 w-4" /> Freelancing, Agency &amp; Sales System
        </span>
        <span className="text-[10px] font-mono text-cream-200/70">MOD 08–10</span>
      </div>
      <div className="mt-3 space-y-2">
        {[
          '08 · Freelancing Service Offer & Scoping',
          '09 · AI Agency Building & Delivery Systems',
          '10 · Sales & Client Acquisition Playbook',
        ].map((item) => (
          <div
            key={item}
            className="flex items-center gap-2 rounded-lg border border-white/10 bg-black/50 px-3 py-2 text-xs text-cream-100"
          >
            <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-[#51ff25]" />
            <span>{item}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
