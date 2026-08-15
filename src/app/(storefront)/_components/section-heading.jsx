import Link from "next/link";
import { ArrowRightIcon } from "./icons";

/**
 * Section heading with eyebrow + display title and an optional "view all"
 * action link.
 */
export function SectionHeading({ eyebrow, title, actionHref, actionLabel }) {
  return (
    <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
      <div>
        {eyebrow ? (
          <p className="text-[0.68rem] font-semibold uppercase tracking-[0.35em] text-gold">
            {eyebrow}
          </p>
        ) : null}
        <h2 className="mt-2 font-display text-3xl leading-snug text-ink">{title}</h2>
      </div>
      {actionHref ? (
        <Link
          href={actionHref}
          className="inline-flex items-center gap-2 text-sm font-medium text-mocha transition-colors hover:text-mocha-deep focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold/40"
        >
          {actionLabel ?? "View all"}
          <ArrowRightIcon className="h-4 w-4" />
        </Link>
      ) : null}
    </div>
  );
}
