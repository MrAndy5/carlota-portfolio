interface EditorialStarProps {
  className?: string;
  color?: string;
}

/** Four-point elongated star motif echoing the PDF's editorial ornament. */
export function EditorialStar({
  className = 'w-10 h-10',
  color = '#F2A2E8',
}: EditorialStarProps) {
  return (
    <svg
      viewBox="0 0 80 80"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <path
        d="M40 4 C41.6 31.5 48.5 38.4 76 40 C48.5 41.6 41.6 48.5 40 76 C38.4 48.5 31.5 41.6 4 40 C31.5 38.4 38.4 31.5 40 4 Z"
        fill={color}
      />
    </svg>
  );
}

/** Delicate lace border inspired by the cover and closing pages of PORTFOLIO.pdf. */
export function LaceBorder({ className = '' }: { className?: string }) {
  return (
    <div
      aria-hidden="true"
      className={`w-full overflow-hidden select-none pointer-events-none ${className}`}
    >
      <svg
        viewBox="0 0 1200 56"
        preserveAspectRatio="none"
        className="w-full h-9 sm:h-12 text-[#F2A2E8]/45"
        fill="none"
      >
        <defs>
          <pattern
            id="lace-scallop"
            x="0"
            y="0"
            width="120"
            height="56"
            patternUnits="userSpaceOnUse"
          >
            <path
              d="M0 56 C15 26 45 26 60 56 C75 26 105 26 120 56"
              stroke="currentColor"
              strokeWidth="1.25"
            />
            <path
              d="M12 56 C25 36 35 36 48 56 M72 56 C85 36 95 36 108 56"
              stroke="currentColor"
              strokeWidth="0.9"
              opacity="0.7"
            />
            <circle cx="30" cy="31" r="2.2" fill="currentColor" opacity="0.65" />
            <circle cx="90" cy="31" r="2.2" fill="currentColor" opacity="0.65" />
            <path
              d="M60 14 L63 23 L72 26 L63 29 L60 38 L57 29 L48 26 L57 23 Z"
              stroke="currentColor"
              strokeWidth="1"
              opacity="0.85"
            />
          </pattern>
        </defs>
        <rect width="1200" height="56" fill="url(#lace-scallop)" />
      </svg>
    </div>
  );
}
