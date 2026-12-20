interface VedancoLogoProps {
  showTagline?: boolean;
  size?: 'sm' | 'md';
  href?: string;
  onClick?: () => void;
}

export function VedancoLogo({
  showTagline = false,
  size = 'md',
  href = '#top',
  onClick,
}: VedancoLogoProps) {
  return (
    <a
      href={href}
      onClick={
        onClick
          ? (e) => {
              e.preventDefault();
              onClick();
            }
          : undefined
      }
      aria-label="VEDANCO SCHOOL OF STUDIES — Home"
      className="group inline-flex flex-col items-start rounded-md focus:outline-none focus-visible:ring-2 focus-visible:ring-[#9ed498]"
    >
      <div className="inline-flex items-center rounded-xl border border-[#FEFAEE]/25 bg-[#FFFBF2] px-2.5 py-1.5 shadow-md transition-transform duration-300 group-hover:scale-[1.02]">
        <img
          src="/vedanco-logo.png"
          alt="VEDANCO SCHOOL OF STUDIES"
          className={`w-auto object-contain ${
            size === 'sm' ? 'h-8 sm:h-9' : 'h-9 sm:h-10'
          }`}
        />
      </div>
      {showTagline && (
        <span className="mt-2 text-xs italic text-[#FEFAEE]/80">
          Every Dream Deserves a Chance.
        </span>
      )}
    </a>
  );
}
