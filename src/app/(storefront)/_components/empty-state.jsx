import Link from "next/link";

/**
 * Empty / unavailable state for grids that couldn't be populated (empty
 * catalog, backend down, category with no products).
 */
export function EmptyState({
  title = "Nothing here yet",
  description = "New pieces are being curated — check back soon.",
  actionHref,
  actionLabel,
}) {
  return (
    <div className="flex flex-col items-center gap-3 rounded-3xl border border-dashed border-gold-soft bg-sand/40 px-6 py-16 text-center">
      <span className="text-2xl" aria-hidden="true">
        ✦
      </span>
      <h3 className="font-display text-xl text-ink">{title}</h3>
      <p className="max-w-sm text-sm leading-relaxed text-muted">{description}</p>
      {actionHref ? (
        <Link
          href={actionHref}
          className="mt-2 rounded-full border border-mocha/30 px-6 py-2.5 text-sm font-medium text-mocha transition-colors hover:bg-sand"
        >
          {actionLabel ?? "Browse the collection"}
        </Link>
      ) : null}
    </div>
  );
}
