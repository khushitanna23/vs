interface VedancoLogoProps {
  showTagline?: boolean;
  size?: 'sm' | 'md';
}

export function VedancoLogo({ showTagline = false, size = 'md' }: VedancoLogoProps) {
  return (
    <a
      href="#top"
      aria-label="VEDANCO SCHOOL OF STUDIES — Home"
      className="group inline-flex items-center gap-3 rounded-md focus:outline-none focus-visible:ring-2 focus-visible:ring-[#9ed498]"
    >
      <img
        src="/vedanco-logo.png"
        alt="VEDANCO SCHOOL OF STUDIES Logo"
        className={`rounded-full object-cover border border-[#FEFAEE]/30 bg-[#FEFAEE] shadow-md transition-transform duration-300 group-hover:scale-105 ${
          size === 'sm' ? 'h-9 w-9' : 'h-10 w-10 sm:h-11 sm:w-11'
        }`}
      />
      <div className="flex flex-col border-l-2 border-[#FEFAEE]/35 pl-3 py-0.5 transition-colors group-hover:border-[#9ed498]">
        <span
          className={`font-serif font-bold tracking-[0.04em] leading-none text-[#FEFAEE] ${
            size === 'sm' ? 'text-lg' : 'text-lg sm:text-xl'
          }`}
        >
          VEDANCO
        </span>
        <span className="mt-1 text-[10px] sm:text-[11px] font-semibold uppercase tracking-[0.22em] leading-none text-[#9ed498]">
          School of Studies
        </span>
        {showTagline && (
          <span className="mt-1.5 text-[11px] italic text-[#FEFAEE]/75">
            Every Dream Deserves a Chance.
          </span>
        )}
      </div>
    </a>
  );
}
