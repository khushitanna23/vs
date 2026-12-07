interface VedancoLogoProps {
  showTagline?: boolean;
  size?: 'sm' | 'md';
}

export function VedancoLogo({ showTagline = false, size = 'md' }: VedancoLogoProps) {
  return (
    <a
      href="#top"
      aria-label="VEDANCO SCHOOL OF STUDIES — Home"
      className="group inline-flex items-center gap-3 rounded-md focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400"
    >
      <div className="flex flex-col border-l-2 border-emerald-400 pl-3 py-0.5 transition-colors group-hover:border-cyan-300">
        <span
          className={`font-serif font-bold tracking-[0.04em] leading-none text-cream-50 ${
            size === 'sm' ? 'text-lg' : 'text-lg sm:text-xl'
          }`}
        >
          VEDANCO
        </span>
        <span className="mt-1 text-[10px] sm:text-[11px] font-semibold uppercase tracking-[0.22em] leading-none text-emerald-300">
          School of Studies
        </span>
        {showTagline && (
          <span className="mt-1.5 text-[11px] italic text-cream-200/75">
            Every Dream Deserves a Chance.
          </span>
        )}
      </div>
    </a>
  );
}
