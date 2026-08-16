"use client";

import { Medallion, Divider } from "./floral-art";

/**
 * Responsive layout for the authentication experience.
 *
 * Desktop: two-column composition — an elegant ABAYA brand panel on the left,
 * the authentication card on the right.
 * Tablet / mobile: single column; the brand panel is hidden and the card
 * carries the ABAYA wordmark in its header.
 *
 * The shell is transparent so the site-wide backdrop (the photo painted on
 * `body::before`) shows through, keeping the auth pages visually consistent
 * with the rest of the storefront.
 *
 * Entrance animation is a plain CSS fade (hydration-safe). Reduced-motion
 * preferences are intentionally ignored so it always plays.
 */
export function AuthShell({ children }) {
  return (
    <main className="relative flex min-h-dvh flex-col overflow-hidden">
      <div className="relative z-10 flex flex-1 flex-col">
        <div className="mx-auto flex w-full max-w-6xl flex-1 flex-col items-center gap-12 px-5 py-12 sm:px-8 lg:grid lg:grid-cols-[1.05fr_1fr] lg:items-center lg:gap-16 lg:px-12 lg:py-16">
          <BrandPanel />
          <div className="flex w-full flex-col items-center">{children}</div>
        </div>
      </div>
    </main>
  );
}

function BrandPanel() {
  return (
    <aside className="auth-fade hidden lg:flex lg:flex-col lg:items-center lg:text-center">
      <div className="relative mb-10 h-52 w-52 text-gold/70">
        <div className="auth-spin-slow h-full w-full">
          <Medallion className="h-full w-full" />
        </div>
      </div>

      <span className="text-[0.68rem] font-semibold uppercase tracking-[0.5em] text-gold">
        ABAYA
      </span>
      <h1 className="mt-5 max-w-md font-display text-4xl leading-snug text-ink">
        The art of modest elegance
      </h1>
      <p className="mt-5 max-w-sm text-[0.95rem] leading-relaxed text-muted">
        Discover a curated world of timeless abayas — soft drapes, fine
        fabrics, and quiet luxury designed for the modern woman.
      </p>
      <Divider className="mt-9 w-52 text-gold" />
    </aside>
  );
}
