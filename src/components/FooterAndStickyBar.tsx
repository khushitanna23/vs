import { useEffect, useState } from 'react';
import { ArrowRight, ArrowUpRight, Globe, Mail, MapPin, MessageCircle } from 'lucide-react';
import { VEDANCO_BRAND, buildWhatsAppEnquiryUrl } from '../data/vedancoData';
import { VedancoLogo } from './VedancoLogo';

const FOOTER_LINKS = [
  { label: 'Program Overview', href: '#program' },
  { label: 'Projects Showcase', href: '#projects' },
  { label: '10-Module Curriculum', href: '#curriculum' },
  { label: 'Why Choose Vedanco', href: '#why-vedanco' },
  { label: '1 Year Mentorship', href: '#mentorship' },
  { label: 'FAQ', href: '#faq' },
  { label: 'Admission Enquiry', href: '#admissions' },
];

export function FooterAndStickyBar() {
  const [showStickyBar, setShowStickyBar] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setShowStickyBar(window.scrollY > 520);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <>
      {/* Section 18: Official VEDANCO Footer */}
      <footer className="border-t border-white/10 bg-forest-950 text-cream-100 pb-28 sm:pb-24">
        <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 lg:py-16">
          <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-12">
            {/* Brand Column */}
            <div className="lg:col-span-5 space-y-5">
              <VedancoLogo showTagline />
              <p className="max-w-md text-sm leading-relaxed text-cream-200/80">
                Practical education, industry-relevant skills and career opportunities to help you
                turn your dreams into reality.
              </p>
              <div className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-forest-900/80 px-4 py-1.5 text-xs font-medium text-cream-100">
                <span className="h-2 w-2 shrink-0 rounded-full bg-[#01e022]" />
                Active Course: {VEDANCO_BRAND.course.title} ({VEDANCO_BRAND.course.fee})
              </div>
            </div>

            {/* Navigation Links */}
            <div className="lg:col-span-3">
              <h3 className="font-serif text-base font-semibold text-white">Navigation</h3>
              <ul className="mt-4 space-y-2.5">
                {FOOTER_LINKS.map((link) => (
                  <li key={link.href}>
                    <a
                      href={link.href}
                      className="text-sm text-cream-200/80 transition hover:text-[#51ff25]"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Contact & Active Program Box */}
            <div className="lg:col-span-4 space-y-6">
              <div>
                <h3 className="font-serif text-base font-semibold text-white">
                  Contact &amp; Official Channels
                </h3>
                <ul className="mt-4 space-y-3 text-sm text-cream-200/85">
                  <li className="flex items-start gap-2.5">
                    <Globe className="mt-0.5 h-4 w-4 shrink-0 text-emerald-300" />
                    <a
                      href={VEDANCO_BRAND.website}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 hover:text-white hover:underline"
                    >
                      vedancoschool.com
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </a>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <Mail className="mt-0.5 h-4 w-4 shrink-0 text-emerald-300" />
                    <div className="flex min-w-0 flex-col">
                      <a
                        href={`mailto:${VEDANCO_BRAND.admissionsEmail}`}
                        className="break-words hover:text-white hover:underline"
                      >
                        {VEDANCO_BRAND.admissionsEmail}
                      </a>
                      <a
                        href={`mailto:${VEDANCO_BRAND.infoEmail}`}
                        className="break-words text-xs text-cream-200/70 hover:text-white hover:underline"
                      >
                        {VEDANCO_BRAND.infoEmail}
                      </a>
                    </div>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-emerald-300" />
                    <span>{VEDANCO_BRAND.location}</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <MessageCircle className="mt-0.5 h-4 w-4 shrink-0 text-emerald-300" />
                    <a
                      href={buildWhatsAppEnquiryUrl()}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 hover:text-[#51ff25] hover:underline"
                    >
                      WhatsApp ({VEDANCO_BRAND.whatsappDisplay})
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </a>
                  </li>
                </ul>
              </div>

              <div className="rounded-2xl border border-white/10 bg-forest-900/70 p-4">
                <p className="text-xs font-semibold uppercase tracking-wider text-emerald-300">
                  {VEDANCO_BRAND.course.statusLabel}
                </p>
                <p className="mt-1 font-serif text-base font-semibold text-white">
                  {VEDANCO_BRAND.course.title}
                </p>
                <p className="mt-1 text-xs text-cream-200/80">
                  {VEDANCO_BRAND.course.duration} · {VEDANCO_BRAND.course.mode} ·{' '}
                  {VEDANCO_BRAND.course.fee}
                </p>
                <a
                  href="#admissions"
                  className="mt-3 inline-flex items-center gap-1.5 text-xs font-semibold text-white underline underline-offset-4 hover:text-emerald-200"
                >
                  Register Now
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              </div>
            </div>
          </div>

          <div className="mt-12 flex flex-col gap-3 border-t border-white/10 pt-8 text-xs text-cream-200/70 sm:flex-row sm:items-center sm:justify-between">
            <div className="space-y-1">
              <p>© 2026 {VEDANCO_BRAND.name}. All rights reserved.</p>
              <p className="text-cream-200/80">{VEDANCO_BRAND.operatorNote}</p>
            </div>
            <p className="font-medium text-emerald-300/90">{VEDANCO_BRAND.tagline}</p>
          </div>
        </div>
      </footer>

      {/* Exact ABC .rowFixed Frosted Persistent Sticky Conversion Bar */}
      <div
        className={`fixed bottom-0 left-0 right-0 z-40 px-3 pb-3 transition-transform duration-500 ease-in-out sm:px-6 ${
          showStickyBar ? 'translate-y-0' : 'translate-y-[120%]'
        }`}
      >
        <div className="abc-cta-shell mx-auto max-w-4xl rounded-2xl p-1.5 shadow-2xl">
          <a
            href="#admissions"
            className="abc-cta-btn flex w-full items-center justify-center gap-2 rounded-xl px-4 py-3.5 text-center text-xs font-extrabold uppercase tracking-wide text-white sm:py-4 sm:text-base"
          >
            <span>Register Now</span>
            <ArrowRight className="h-4 w-4 shrink-0 sm:h-5 sm:w-5" />
          </a>
        </div>
      </div>
    </>
  );
}
