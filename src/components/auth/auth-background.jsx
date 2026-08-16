"use client";

import { Branch, Sprig } from "./floral-art";

/**
 * Subtle ABAYA-inspired backdrop for the authentication pages:
 * - a faint Arabic-geometric tile pattern (inline SVG data URI, no network),
 * - a soft warm wash behind the card,
 * - thin botanical line art anchored to the corners and edges.
 *
 * All decoration is `aria-hidden`, pointer-events-none. Entrance fades and the
 * slow float/sway are plain CSS animations (hydration-safe). Reduced-motion
 * preferences are intentionally ignored so they always play.
 */

const TILE_URI = `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='72' height='72' viewBox='0 0 72 72'%3E%3Cg fill='none' stroke='%236e5c4a' stroke-width='1'%3E%3Cpath d='M36 10 L43 29 L62 36 L43 43 L36 62 L29 43 L10 36 L29 29 Z'/%3E%3Ccircle cx='36' cy='36' r='22'/%3E%3C/g%3E%3C/svg%3E")`;

export function AuthBackground() {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
      {/* Faint geometric tile */}
      <div
        className="auth-fade absolute inset-0 opacity-[0.035]"
        style={{ backgroundImage: TILE_URI, backgroundSize: "72px 72px" }}
      />

      {/* Soft warm wash behind the card area */}
      <div className="absolute left-1/2 top-[-10rem] h-[30rem] w-[46rem] -translate-x-1/2 rounded-full bg-cream blur-3xl" />

      {/* Top-right branch (rotated to hang from the corner) */}
      <div
        className="auth-fade absolute -right-14 -top-12 hidden h-[19rem] w-[17rem] rotate-180 text-gold-soft sm:block"
        style={{ animationDelay: "0.2s" }}
      >
        <div className="auth-sway h-full w-full">
          <Branch className="h-full w-full" />
        </div>
      </div>

      {/* Bottom-left branch */}
      <div
        className="auth-fade absolute -bottom-16 -left-16 hidden h-[21rem] w-[19rem] text-gold-soft/80 sm:block"
        style={{ animationDelay: "0.35s" }}
      >
        <div className="auth-float h-full w-full">
          <Branch className="h-full w-full" />
        </div>
      </div>

      {/* Small sprig near the top-left edge */}
      <div
        className="auth-fade absolute -left-8 top-16 h-40 w-32 text-gold-soft/60 md:h-44 md:w-36"
        style={{ animationDelay: "0.5s" }}
      >
        <div className="auth-float h-full w-full">
          <Sprig className="h-full w-full" />
        </div>
      </div>

      {/* Tiny sprig near the bottom-right edge (large screens only) */}
      <div
        className="auth-fade absolute -bottom-10 right-24 hidden h-36 w-28 rotate-45 text-gold-soft/50 lg:block"
        style={{ animationDelay: "0.6s" }}
      >
        <div className="auth-sway h-full w-full">
          <Sprig className="h-full w-full" />
        </div>
      </div>
    </div>
  );
}
