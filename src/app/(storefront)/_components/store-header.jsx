import Link from "next/link";
import { headers } from "next/headers";
import { auth } from "@/lib/auth";
import { CartButton } from "./cart-button";
import { MobileMenu } from "./mobile-menu";
import { SearchBar } from "./search-bar";
import { TruckIcon, UserIcon } from "./icons";
import { WishlistButton } from "./wishlist-button";

/**
 * Storefront header: announcement bar, wordmark + utility icons, and a
 * category nav strip. Server-rendered; interactive pieces (search, bag,
 * mobile menu) are small client islands.
 */
export async function StoreHeader({ categories }) {
  let session = null;
  try {
    session = await auth.api.getSession({ headers: await headers() });
  } catch {
    session = null;
  }

  const accountHref = session?.user ? "/account" : "/login";
  const accountLabel = session?.user ? "Account" : "Sign in";

  return (
    <header className="sticky top-0 z-30 border-b border-ink/[0.06] bg-ivory shadow-[0_12px_32px_-20px_rgba(43,38,32,0.18)] backdrop-blur-2xl">
      <div className="bg-ink px-4 py-2 text-center">
        <p className="text-[0.68rem] font-medium uppercase tracking-[0.28em] text-cream/90">
          Free delivery on orders over ৳2,000 — nationwide
        </p>
      </div>

      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-4 sm:px-6">
        <div className="flex items-center gap-2">
          <MobileMenu
            categories={categories}
            accountHref={accountHref}
            accountLabel={accountLabel}
          />
          <Link
            href="/"
            className="font-display text-xl tracking-[0.28em] text-ink sm:text-2xl"
          >
            TAQWA
          </Link>
        </div>

        <div className="flex items-center gap-1">
          <div className="md:block">
            <SearchBar />
          </div>
          <Link
            href="/track-order"
            className="hidden md:inline-flex items-center gap-1.5 rounded-full p-2 text-sm text-ink transition-colors hover:bg-sand focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold/50"
          >
            <TruckIcon className="h-5 w-5" />
            <span className="hidden sm:inline">Track order</span>
          </Link>
          <Link
            href={accountHref}
            className="hidden md:inline-flex items-center gap-1.5 rounded-full p-2 text-sm text-ink transition-colors hover:bg-sand focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold/50"
          >
            <UserIcon />
            <span className="hidden sm:inline">{accountLabel}</span>
          </Link>
          <div className="hidden md:block">
            <WishlistButton />
          </div>
          <CartButton />
        </div>
      </div>

      <nav className="hidden border-t border-ink/5 lg:block" aria-label="Shop">
        <div className="mx-auto flex max-w-7xl items-center gap-7 px-6">
          <Link
            href="/collection"
            className="py-3 text-sm font-medium text-ink transition-colors hover:text-mocha"
          >
            All products
          </Link>
          {categories.map((category) => (
            <Link
              key={category.id}
              href={`/categories/${category.slug}`}
              className="py-3 text-sm font-medium text-ink transition-colors hover:text-mocha"
            >
              {category.name}
            </Link>
          ))}
          <Link
            href="/track-order"
            className="ml-auto py-3 text-sm font-medium text-ink transition-colors hover:text-mocha"
          >
            Track order
          </Link>
        </div>
      </nav>
    </header>
  );
}
