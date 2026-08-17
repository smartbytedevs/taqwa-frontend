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
    label: "Facebook",
    href: "https://www.facebook.com/TaQwaCTG",
    icon: FacebookIcon,
    color: "#1877F2",
  },
  {
    label: "Instagram",
    href: "https://www.instagram.com/taqwaofficialbd/",
    icon: InstagramIcon,
    color: "#E4405F",
  },
  {
    label: "WhatsApp",
    href: "https://wa.me/8801626706941",
    icon: WhatsappIcon,
    color: "#25D366",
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
        <div className="grid gap-12 py-16 md:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1fr_1.2fr]">
          {/* Brand */}
          <div>
            <Link
              href="/"
              className="font-display text-2xl tracking-[0.3em] text-cream transition-colors hover:text-gold"
            >
              TAQWA
            </Link>
            <div className="mt-3 h-px w-12 bg-gold" aria-hidden="true" />
            <p className="mt-4 max-w-[220px] text-sm leading-relaxed text-cream/60">
              Timeless modest fashion. Premium abayas and elegant everyday wear,
              designed in Chittagong for the modern woman.
            </p>
          </div>

          {/* Follow Us */}
          <div>
            <h3 className="text-xs font-semibold uppercase tracking-[0.28em] text-gold">
              Follow Us
            </h3>
            <div className="mt-5 flex items-center gap-3">
              {SOCIAL_LINKS.map(({ label, href, icon: Icon, color }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="group relative flex h-10 w-10 items-center justify-center rounded-full transition-all duration-300 hover:-translate-y-1 hover:shadow-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold/60"
                  style={{ backgroundColor: color }}
                >
                  <Icon className="h-5 w-5 text-white" />
                </a>
              ))}
            </div>
            <p className="mt-4 text-xs text-cream/40">
              Stay connected for new arrivals & exclusive offers.
            </p>
          </div>

          {/* Shop */}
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

          {/* Account */}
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

          {/* Contact */}
          <div>
            <h3 className="text-xs font-semibold uppercase tracking-[0.28em] text-gold">
              Contact
            </h3>
            <ul className="mt-5 space-y-3 text-sm text-cream/70">
              <li className="flex items-start gap-3">
                <MapPinIcon className="mt-0.5 h-4 w-4 shrink-0 text-gold" />
                <a
                  href="https://www.google.com/maps/search/?api=1&query=Shop+237+238+AFMI+Plaza+Proborttok+Mor+Nasirabad+Chittagong"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="leading-relaxed transition-colors hover:text-gold"
                >
                  Shop# 237/238 (Lift-2), AFMI Plaza,
                  <br />
                  Proborttok Mor, Nasirabad,
                  <br />
                  Chittagong, Bangladesh
                  <span className="mt-1 block text-xs text-gold/80">
                    View on Google Maps
                  </span>
                </a>
              </li>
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
