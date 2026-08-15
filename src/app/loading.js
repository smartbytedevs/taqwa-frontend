/**
 * Streaming fallback for every route below the root layout while its server
 * data is being fetched. A quiet brand moment — wordmark and a gold hairline —
 * matching the storefront's premium, restrained character. Renders beneath the
 * solid BrandIntro sheet on the initial visit (z-100), so it never competes
 * with the intro; it is the loading state seen for later navigation and for
 * non-storefront routes.
 */
export default function Loading() {
  return (
    <main
      aria-hidden="true"
      className="flex min-h-dvh flex-1 items-center justify-center px-6"
    >
      <div className="flex flex-col items-center gap-5">
        <span className="loading-wordmark font-display text-xl tracking-[0.4em] text-ink/80">
          TAQWA
        </span>
        <span className="loading-line h-px w-24 bg-gold" />
      </div>
    </main>
  );
}
