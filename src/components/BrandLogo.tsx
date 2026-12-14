interface BrandLogoProps {
  variant?: 'light' | 'dark';
  showWordmark?: boolean;
  className?: string;
}

export function BrandLogo({
  variant = 'light',
  showWordmark = true,
  className = '',
}: BrandLogoProps) {
  const isDarkSurface = variant === 'dark';

  return (
    <span className={`inline-flex items-center gap-2 sm:gap-2.5 shrink-0 ${className}`}>
      <svg
        width="34"
        height="34"
        viewBox="0 0 36 36"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="w-8 h-8 sm:w-[34px] sm:h-[34px] shrink-0"
      >
        {/* Outer precision rounded square frame */}
        <rect
          x="1"
          y="1"
          width="34"
          height="34"
          rx="8"
          fill={isDarkSurface ? '#1E293B' : '#0F172A'}
          stroke={isDarkSurface ? '#334155' : '#0F172A'}
          strokeWidth="1.5"
        />
        {/* Structural 'D' architectural path */}
        <path
          d="M8.5 10.5H14.5C18.6421 10.5 21.5 13.15 21.5 18C21.5 22.85 18.6421 25.5 14.5 25.5H8.5V10.5Z"
          stroke="#FFFFFF"
          strokeWidth="2.4"
          strokeLinejoin="round"
        />
        {/* Interlocking 'M' data-node vector in Electric Cobalt */}
        <path
          d="M15.5 25.5V15.5L21 21.2L26.5 15.5V25.5"
          stroke="#3B82F6"
          strokeWidth="2.4"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        {/* Precision corner data node */}
        <rect x="25" y="9.5" width="3" height="3" rx="0.75" fill="#60A5FA" />
      </svg>

      {showWordmark && (
        <span
          className={`font-display text-base sm:text-lg font-bold tracking-tight whitespace-nowrap shrink-0 ${
            isDarkSurface ? 'text-white' : 'text-slate-900'
          }`}
        >
          DataMizaaj Technologies
        </span>
      )}
    </span>
  );
}
