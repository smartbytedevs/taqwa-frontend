/**
 * TaqwaLoader
 *
 * The single, brand-consistent loading state used by every App Router loading
 * boundary across the site — root, storefront, account and admin. A restrained
 * editorial brand moment: a fine gold ring draws itself closed around the
 * TAQWA mark beneath a soft radial glow, the mark settles in with a soft rise
 * then both breathe gently while a thin gold progress light sweeps along a
 * hairline track, punctuated by a slow-turning diamond. Pure CSS animation
 * (no JavaScript) so the streaming fallback stays hydration-safe and renders
 * instantly.
 *
 * This is the route/navigation loader only. It is deliberately separate from
 * the BrandIntro (the one-time storefront entrance) and is never used to
 * replay it.
 *
 * Reduced-motion preferences are intentionally ignored: Taqwa's loading
 * animation always plays the same on every device.
 *
 * @param {string} [className] Extra classes for the wrapper. Defaults to a
 *   full-viewport height (`min-h-dvh`) for root-level boundaries. Pass a
 *   shorter height (e.g. `min-h-[50vh]`) when the loader renders inside a
 *   persistent layout (storefront content area, account column, admin shell).
 */
export function TaqwaLoader({ className = "min-h-dvh" }) {
  return (
    <div
      role="status"
      aria-label="Loading"
      className={`flex items-center justify-center px-6 ${className}`}
    >
      <div className="relative flex h-56 w-56 flex-col items-center justify-center">
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-[radial-gradient(circle,rgba(184,155,107,0.12),transparent_65%)]"
        />
        <svg
          aria-hidden="true"
          viewBox="0 0 120 120"
          fill="none"
          className="absolute inset-0 h-full w-full text-gold"
        >
          <circle
            cx="60"
            cy="60"
            r="56"
            strokeWidth="1"
            stroke="currentColor"
            className="taqwa-loader-ring-circle"
          />
        </svg>
        <span className="taqwa-loader-mark relative mr-[-0.45em] font-display text-2xl leading-none tracking-[0.45em] text-ink sm:text-3xl">
          TAQWA
        </span>
        <div className="relative mt-7 h-px w-32 overflow-hidden bg-ink/10">
          <span className="taqwa-loader-progress absolute inset-y-0 left-0 w-16 bg-gradient-to-r from-transparent via-gold to-transparent" />
        </div>
        <span
          aria-hidden="true"
          className="taqwa-loader-diamond mt-4 h-1.5 w-1.5 bg-gold"
        />
      </div>
    </div>
  );
}
