import Link from "next/link";
import { NewsletterForm } from "./newsletter-form";

/**
 * Storefront footer: brand blurb, shop links, contact info and newsletter.
 */
export function StoreFooter({ categories }) {
  return (
    <footer className="mt-20 border-t border-sand bg-sand/40">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-14 sm:px-6 md:grid-cols-2 lg:grid-cols-4">
        <div>
          <p className="font-display text-xl tracking-[0.28em] text-ink">TAQWA</p>
          <p className="mt-4 max-w-xs text-sm leading-relaxed text-muted">
            Timeless modest fashion. Premium abayas and elegant everyday wear,
            designed in Dhaka for the modern woman.
          </p>
        </div>

        <div>
          <h3 className="text-xs font-semibold uppercase tracking-[0.28em] text-gold">
            Shop
          </h3>
          <ul className="mt-4 space-y-2.5 text-sm">
            <li>
              <Link href="/collection" className="text-ink transition-colors hover:text-mocha">
                All products
              </Link>
            </li>
            {categories.map((category) => (
              <li key={category.id}>
                <Link
                  href={`/categories/${category.slug}`}
                  className="text-ink transition-colors hover:text-mocha"
                >
                  {category.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="text-xs font-semibold uppercase tracking-[0.28em] text-gold">
            Account
          </h3>
          <ul className="mt-4 space-y-2.5 text-sm">
            <li>
              <Link href="/login" className="text-ink transition-colors hover:text-mocha">
                Sign in
              </Link>
            </li>
            <li>
              <Link href="/register" className="text-ink transition-colors hover:text-mocha">
                Create an account
              </Link>
            </li>
            <li>
              <Link href="/track-order" className="text-ink transition-colors hover:text-mocha">
                Track order
              </Link>
            </li>
          </ul>
        </div>

        <div>
          <h3 className="text-xs font-semibold uppercase tracking-[0.28em] text-gold">
            Stay in touch
          </h3>
          <p className="mt-4 text-sm leading-relaxed text-muted">
            New drops, styling notes and quiet-launch offers.
          </p>
          <div className="mt-4">
            <NewsletterForm />
          </div>
        </div>
      </div>

      <div className="border-t border-sand">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-2 px-4 py-6 text-xs text-muted sm:flex-row sm:px-6">
          <p>© {new Date().getFullYear()} TAQWA. All rights reserved.</p>
          <p>Dhaka, Bangladesh · hello@taqwa.example</p>
        </div>
      </div>
    </footer>
  );
}
