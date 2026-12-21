import { useId } from "react";

import { cn } from "@/lib/utils";

/**
 * LITADA's assistant mascot: a small robot drawn in the brand's ink, with the
 * logo gradient on its antenna light. The eyes blink now and then; the global
 * reduced-motion rule stops that for people who ask for less motion.
 */
export function Robot({ className }: { className?: string }) {
  const id = useId();
  const glow = `robot-glow-${id}`;

  return (
    <svg viewBox="0 0 64 64" aria-hidden className={cn("h-10 w-10", className)}>
      <defs>
        <linearGradient id={glow} x1="0" y1="1" x2="1" y2="0">
          <stop offset="0" stopColor="#2340d8" />
          <stop offset="1" stopColor="#9b3bf5" />
        </linearGradient>
      </defs>

      {/* antenna */}
      <line x1="32" y1="8" x2="32" y2="15" stroke="#18204a" strokeWidth="2.5" strokeLinecap="round" />
      <circle cx="32" cy="7" r="4" fill={`url(#${glow})`} />

      {/* ears */}
      <rect x="5.5" y="27" width="6" height="13" rx="2.5" fill="#2340d8" />
      <rect x="52.5" y="27" width="6" height="13" rx="2.5" fill="#2340d8" />

      {/* head */}
      <rect x="10" y="15" width="44" height="38" rx="13" fill="#ffffff" stroke="#18204a" strokeWidth="2.5" />

      {/* visor and eyes */}
      <rect x="16" y="23" width="32" height="18" rx="9" fill="#18204a" />
      <g className="robot-eyes">
        <ellipse cx="25" cy="32" rx="3.3" ry="4" fill="#8ea2ff" />
        <ellipse cx="39" cy="32" rx="3.3" ry="4" fill="#8ea2ff" />
      </g>

      {/* smile */}
      <path d="M27 46.5 Q32 49.5 37 46.5" fill="none" stroke="#2340d8" strokeWidth="2.2" strokeLinecap="round" />
    </svg>
  );
}
