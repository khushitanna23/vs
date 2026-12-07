import { useState, useEffect } from 'react';
import { Menu, X, ArrowRight, Sparkles } from 'lucide-react';
import { VedancoLogo } from './VedancoLogo';
import { VEDANCO_BRAND } from '../data/vedancoData';

const NAV_LINKS = [
  { label: 'Program', href: '#program' },
  { label: 'Projects', href: '#projects' },
  { label: 'Curriculum', href: '#curriculum' },
  { label: 'Why Vedanco', href: '#why-vedanco' },
  { label: 'Mentorship', href: '#mentorship' },
  { label: 'FAQ', href: '#faq' },
];

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleLinkClick = () => {
    setMobileOpen(false);
  };

  return (
    <header className="sticky top-0 z-50 w-full">
      {/* Official VEDANCO Top Announcement Strip */}
      <div className="bg-forest-900 border-b border-emerald-400/15 text-cream-100 text-xs">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-2 sm:px-6 lg:px-8">
          <p className="font-medium tracking-wide flex items-center gap-2">
            <span className="inline-block h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse" />
            <span>{VEDANCO_BRAND.tagline}</span>
          </p>
          <div className="hidden sm:flex items-center gap-3 text-cream-200/90">
            <span className="inline-flex items-center gap-1.5">
              <Sparkles className="h-3.5 w-3.5 text-emerald-300" />
              Admissions Open: {VEDANCO_BRAND.course.title} ({VEDANCO_BRAND.course.fee})
            </span>
            <span aria-hidden="true" className="text-emerald-400/50">
              •
            </span>
            <a
              href="#admissions"
              className="font-semibold text-emerald-300 underline-offset-4 hover:text-white hover:underline"
            >
              Register Now
            </a>
          </div>
        </div>
      </div>

      {/* Main Sticky Navigation Bar */}
      <div
        className={`transition-all duration-300 border-b ${
          scrolled
            ? 'border-emerald-400/20 bg-[#070b0a]/90 backdrop-blur-xl shadow-lg shadow-black/40'
            : 'border-white/10 bg-[#070b0a]/75 backdrop-blur-md'
        }`}
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3.5 sm:px-6 lg:px-8">
          <VedancoLogo />

          {/* Desktop Navigation */}
          <nav aria-label="Primary Navigation" className="hidden lg:flex items-center gap-1">
            {NAV_LINKS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="rounded-full px-3.5 py-2 text-sm font-medium text-cream-200/85 transition hover:bg-forest-900/70 hover:text-emerald-300"
              >
                {item.label}
              </a>
            ))}
          </nav>

          {/* Desktop Primary CTA */}
          <div className="hidden lg:flex items-center gap-3">
            <a
              href="#admissions"
              className="abc-cta-btn inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-bold text-white shadow-md"
            >
              Register Now
              <ArrowRight className="h-4 w-4" />
            </a>
          </div>

          {/* Mobile Hamburger Button */}
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="inline-flex items-center justify-center rounded-lg border border-emerald-400/25 bg-forest-950/90 p-2 text-cream-100 transition hover:bg-forest-900 focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400 lg:hidden"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>

        {/* Mobile Drawer */}
        {mobileOpen && (
          <div className="border-t border-emerald-400/15 bg-[#09120e] px-4 pb-6 pt-4 lg:hidden">
            <nav aria-label="Mobile Navigation" className="flex flex-col gap-1.5">
              {NAV_LINKS.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={handleLinkClick}
                  className="rounded-xl px-4 py-3 text-sm font-medium text-cream-100 transition hover:bg-forest-900 hover:text-emerald-300"
                >
                  {item.label}
                </a>
              ))}
              <a
                href="#admissions"
                onClick={handleLinkClick}
                className="abc-cta-btn mt-3 inline-flex items-center justify-center gap-2 rounded-xl px-5 py-3 text-sm font-bold text-white"
              >
                Register Now
                <ArrowRight className="h-4 w-4" />
              </a>
            </nav>
          </div>
        )}
      </div>
    </header>
  );
}
