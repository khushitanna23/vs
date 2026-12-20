import { useState, useEffect } from 'react';
import { ArrowRight } from 'lucide-react';
import { VedancoLogo } from './VedancoLogo';

interface NavbarProps {
  onLogoClick?: () => void;
  onRegisterClick?: () => void;
}

export function Navbar({ onLogoClick, onRegisterClick }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header className="sticky top-0 z-50 w-full">
      <div
        className={`transition-all duration-300 border-b ${
          scrolled
            ? 'border-[#FEFAEE]/20 bg-[#071209]/92 backdrop-blur-xl shadow-lg shadow-black/40'
            : 'border-[#FEFAEE]/12 bg-[#0b1c0c]/85 backdrop-blur-md'
        }`}
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-4 py-3 sm:px-6 lg:px-8">
          <VedancoLogo href={onLogoClick ? '/' : '#top'} onClick={onLogoClick} />

          <a
            href="#admissions"
            onClick={
              onRegisterClick
                ? (e) => {
                    e.preventDefault();
                    onRegisterClick();
                  }
                : undefined
            }
            className="abc-cta-btn inline-flex shrink-0 items-center gap-1.5 rounded-full px-4 py-2 text-xs font-bold text-[#FEFAEE] shadow-md sm:gap-2 sm:px-5 sm:py-2.5 sm:text-sm"
          >
            <span>Register for Free</span>
            <ArrowRight className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
          </a>
        </div>
      </div>
    </header>
  );
}
