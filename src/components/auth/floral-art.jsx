"use client";

import { cn } from "@/lib/utils";

/**
 * Thin, hand-drawn line-art botanical decorations used by the authentication
 * experience. Everything renders in `currentColor` so parents control the tone
 * with a text color + opacity utility. Pure decoration — hidden from screen
 * readers via `aria-hidden` on the surrounding layers.
 */

export function Leaf({ x, y, angle = 0, size = 22, className }) {
  return (
    <path
      d={`M0 0 Q ${size * 0.5} ${-size * 0.28} ${size} 0 Q ${size * 0.5} ${size * 0.28} 0 0 Z`}
      transform={`translate(${x} ${y}) rotate(${angle})`}
      fill="none"
      stroke="currentColor"
      strokeWidth="1"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
    />
  );
}

export function Blossom({ x, y, r = 12, className }) {
  const petals = [0, 72, 144, 216, 288];
  return (
    <g transform={`translate(${x} ${y})`} className={className}>
      {petals.map((angle) => (
        <ellipse
          key={angle}
          cx="0"
          cy={-r}
          rx={r * 0.52}
          ry={r * 0.92}
          transform={`rotate(${angle})`}
          fill="none"
          stroke="currentColor"
          strokeWidth="1"
        />
      ))}
      <circle r={r * 0.4} fill="none" stroke="currentColor" strokeWidth="1" />
    </g>
  );
}

/**
 * An upright branch that curves up to the top-right, ending in a blossom.
 * Flip with Tailwind `rotate-180` to reuse in the top-right corner.
 */
export function Branch({ className }) {
  return (
    <svg
      viewBox="0 0 260 300"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className={cn("h-full w-full", className)}
    >
      <path
        d="M22 292 C 48 232 120 176 232 52"
        stroke="currentColor"
        strokeWidth="1"
        strokeLinecap="round"
      />
      <Leaf x={62} y={248} angle={-46} size={26} />
      <Leaf x={100} y={218} angle={-40} size={22} />
      <Leaf x={142} y={172} angle={-54} size={30} />
      <Leaf x={176} y={130} angle={-38} size={24} />
      <Leaf x={206} y={94} angle={-50} size={22} />
      <Blossom x={232} y={52} r={10} />
    </svg>
  );
}

/** A small upright sprig with two blossoms — used at soft focal points. */
export function Sprig({ className }) {
  return (
    <svg
      viewBox="0 0 180 240"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className={cn("h-full w-full", className)}
    >
      <path
        d="M18 228 C 40 170 78 120 132 44"
        stroke="currentColor"
        strokeWidth="1"
        strokeLinecap="round"
      />
      <Leaf x={58} y={170} angle={-48} size={24} />
      <Leaf x={92} y={128} angle={-40} size={20} />
      <Leaf x={118} y={92} angle={-52} size={22} />
      <Blossom x={60} y={196} r={9} />
      <Blossom x={132} y={44} r={10} />
    </svg>
  );
}

/** A quiet, ornamental medallion used behind the brand statement. */
export function Medallion({ className }) {
  const points = [0, 90, 180, 270];
  return (
    <svg
      viewBox="0 0 220 220"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className={cn("h-full w-full", className)}
    >
      <circle cx="110" cy="110" r="104" stroke="currentColor" strokeWidth="0.75" />
      <circle
        cx="110"
        cy="110"
        r="88"
        stroke="currentColor"
        strokeWidth="0.5"
        strokeDasharray="2 7"
      />
      <circle cx="110" cy="110" r="58" stroke="currentColor" strokeWidth="0.75" />
      {points.map((angle) => (
        <circle
          key={angle}
          cx="110"
          cy="22"
          r="2.5"
          fill="currentColor"
          stroke="none"
          transform={`rotate(${angle} 110 110)`}
        />
      ))}
      <Blossom x={110} y={110} r={9} />
    </svg>
  );
}

/** A thin flourish divider: line — diamond — line. */
export function Divider({ className }) {
  return (
    <div aria-hidden="true" className={cn("flex items-center gap-3", className)}>
      <span className="h-px flex-1 bg-gold-soft" />
      <svg width="9" height="9" viewBox="0 0 10 10" fill="none" aria-hidden="true">
        <rect
          x="1.5"
          y="1.5"
          width="7"
          height="7"
          transform="rotate(45 5 5)"
          stroke="currentColor"
          strokeWidth="1"
          className="text-gold"
        />
      </svg>
      <span className="h-px flex-1 bg-gold-soft" />
    </div>
  );
}
