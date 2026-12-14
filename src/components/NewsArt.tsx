import { cn } from "@/lib/cn";

/**
 * Decorative "newspaper + calendar" illustration for the news section.
 * Purely visual (aria-hidden): it shows no real dates or headlines.
 */
export function NewsArt({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 260 220" className={cn("pointer-events-none select-none", className)} aria-hidden="true">
      {/* Newspaper, tilted behind */}
      <g transform="rotate(-9 96 112)">
        <rect x="22" y="34" width="148" height="160" rx="18" fill="#FFFFFF" stroke="#243453" strokeOpacity=".1" strokeWidth="3" />
        <rect x="40" y="52" width="112" height="14" rx="7" fill="#3157D5" />
        <rect x="40" y="78" width="50" height="44" rx="12" fill="#E4F3FD" />
        <circle cx="56" cy="94" r="7" fill="#FFD95E" />
        <path d="M44 118l14-12 10 8 8-6 10 10Z" fill="#8FCBF5" />
        <rect x="98" y="80" width="54" height="7" rx="3.5" fill="#243453" fillOpacity=".14" />
        <rect x="98" y="94" width="44" height="7" rx="3.5" fill="#243453" fillOpacity=".14" />
        <rect x="98" y="108" width="50" height="7" rx="3.5" fill="#243453" fillOpacity=".14" />
        <rect x="40" y="134" width="112" height="7" rx="3.5" fill="#243453" fillOpacity=".1" />
        <rect x="40" y="148" width="96" height="7" rx="3.5" fill="#243453" fillOpacity=".1" />
        <rect x="40" y="162" width="104" height="7" rx="3.5" fill="#243453" fillOpacity=".1" />
      </g>

      {/* Calendar, in front */}
      <g transform="rotate(7 186 128)">
        <rect x="122" y="66" width="122" height="122" rx="22" fill="#FFFFFF" />
        <rect x="122" y="66" width="122" height="122" rx="22" fill="none" stroke="#243453" strokeOpacity=".1" strokeWidth="3" />
        <path d="M122 88c0-12 10-22 22-22h78c12 0 22 10 22 22v10H122Z" fill="#FF9C86" />
        <rect x="150" y="56" width="10" height="26" rx="5" fill="#243453" />
        <rect x="206" y="56" width="10" height="26" rx="5" fill="#243453" />
        {Array.from({ length: 12 }, (_, i) => {
          const col = i % 4;
          const row = Math.floor(i / 4);
          const x = 140 + col * 24;
          const y = 116 + row * 22;
          return i === 6 ? (
            <path
              key={i}
              transform={`translate(${x - 11} ${y - 11}) scale(.37)`}
              d="M30 6l6.8 14.5 15.8 2-11.6 11 3 15.7L30 41.5 16 49.2l3-15.7-11.6-11 15.8-2Z"
              fill="#FFD95E"
              stroke="#F0A500"
              strokeWidth="4"
              strokeLinejoin="round"
            />
          ) : (
            <rect key={i} x={x - 7} y={y - 6} width="14" height="12" rx="4" fill={i === 1 ? "#BFE36D" : i === 9 ? "#B9A6F2" : "#E5EBFB"} />
          );
        })}
      </g>

      {/* Little sparkles */}
      <path d="M232 26l3 8 8 3-8 3-3 8-3-8-8-3 8-3Z" fill="#FFD95E" />
      <path d="M14 196l2 5 5 2-5 2-2 5-2-5-5-2 5-2Z" fill="#3157D5" opacity=".5" />
      <circle cx="110" cy="18" r="5" fill="#FF9C86" opacity=".7" />
    </svg>
  );
}
