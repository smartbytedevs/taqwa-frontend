import Link from "next/link";
import {
  FacebookIcon,
  InstagramIcon,
  MailIcon,
  MapPinIcon,
  PhoneIcon,
  WhatsappIcon,
} from "./icons";

const SOCIAL_LINKS = [
  {
    label: "Instagram",
    href: "https://www.instagram.com/taqwaofficialbd/",
    icon: InstagramIcon,
  },
  {
    label: "Facebook",
    href: "https://www.facebook.com/TaQwaCTG",
    icon: FacebookIcon,
  },
  {
    label: "WhatsApp",
    href: "https://wa.me/8801626706941",
    icon: WhatsappIcon,
  },
];

/**
 * Storefront footer: brand blurb with social links, shop/account navigation,
 * contact details and a quiet legal bar. Dark ink canvas with gold accents so
 * it frames the warm cream storefront above it.
 */
export function StoreFooter({ categories }) {
  return (
    <footer className="mt-20 bg-ink text-cream">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="grid gap-12 py-16 md:grid-cols-2 lg:grid-cols-[1.3fr_1fr_1fr_1.2fr]">
          <div>
            <Link
              href="/"
              className="font-display text-2xl tracking-[0.3em] text-cream transition-colors hover:text-gold"
            >
              TAQWA
            </Link>
            <div className="mt-3 h-px w-12 bg-gold" aria-hidden="true" />
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-cream/60">
              Timeless modest fashion. Premium abayas and elegant everyday wear,
              designed in Dhaka for the modern woman.
            </p>
            <div className="mt-6 flex items-center gap-3">
              {SOCIAL_LINKS.map(({ label, href, icon: Icon }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-cream/15 text-cream/70 transition-all duration-300 hover:-translate-y-0.5 hover:border-gold hover:bg-gold/10 hover:text-gold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold/60"
                >
                  <Icon className="h-5 w-5" />
                </a>
              ))}
            </div>
          </div>

          <div>
            <h3 className="text-xs font-semibold uppercase tracking-[0.28em] text-gold">
              Shop
            </h3>
            <ul className="mt-5 space-y-2.5 text-sm">
              <li>
                <Link
                  href="/collection"
                  className="text-cream/70 transition-colors hover:text-gold"
                >
                  All products
                </Link>
              </li>
              {categories.map((category) => (
                <li key={category.id}>
                  <Link
                    href={`/categories/${category.slug}`}
                    className="text-cream/70 transition-colors hover:text-gold"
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
            <ul className="mt-5 space-y-2.5 text-sm">
              <li>
                <Link
                  href="/login"
                  className="text-cream/70 transition-colors hover:text-gold"
                >
                  Sign in
                </Link>
              </li>
              <li>
                <Link
                  href="/register"
                  className="text-cream/70 transition-colors hover:text-gold"
                >
                  Create an account
                </Link>
              </li>
              <li>
                <Link
                  href="/track-order"
                  className="text-cream/70 transition-colors hover:text-gold"
                >
                  Track order
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-xs font-semibold uppercase tracking-[0.28em] text-gold">
              Contact
            </h3>
            <ul className="mt-5 space-y-3 text-sm text-cream/70">
              <li className="flex items-center gap-3">
                <MailIcon className="h-4 w-4 shrink-0 text-gold" />
                <a
                  href="mailto:ctgtaqwa@gmail.com"
                  className="transition-colors hover:text-gold"
                >
                  ctgtaqwa@gmail.com
                </a>
              </li>
              <li className="flex items-center gap-3">
                <PhoneIcon className="h-4 w-4 shrink-0 text-gold" />
                <a
                  href="tel:+8801626706941"
                  className="transition-colors hover:text-gold"
                >
                  +880 1626-706941
                </a>
              </li>
              <li className="flex items-center gap-3">
                <MapPinIcon className="h-4 w-4 shrink-0 text-gold" />
                <a
                  href="https://www.google.com/maps/search/?api=1&query=AFMI+Plaza+Proborttok+Mor+Nasirabad+Chittagong"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="transition-colors hover:text-gold"
                >
                  AFMI Plaza, Proborttok Mor, Nasirabad, Chittagong
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="flex flex-col items-center justify-between gap-2 border-t border-cream/10 py-7 text-xs text-cream/50 sm:flex-row">
          <p>© {new Date().getFullYear()} TAQWA. All rights reserved.</p>
          <p>Crafted with care in Chittagong, Bangladesh.</p>
        </div>
      </div>
    </footer>
  );
}
