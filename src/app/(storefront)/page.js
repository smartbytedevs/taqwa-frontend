import fs from "node:fs";
import path from "node:path";
import Link from "next/link";
import { ProductImage } from "./_components/product-image";
import { EmptyState } from "./_components/empty-state";
import { ProductCard } from "./_components/product-card";
import { ProductRow } from "./_components/product-row";
import { SectionHeading } from "./_components/section-heading";
import { NewsletterForm } from "./_components/newsletter-form";
import { HeroCarousel } from "./_components/hero-carousel";
import { ReviewsSection } from "./_components/reviews-section";
import { VideoSection } from "./_components/video-section";
import {
  ArrowRightIcon,
  GemIcon,
  RefreshIcon,
  ShieldIcon,
  TruckIcon,
} from "./_components/icons";
import {
  fetchCategories,
  fetchProducts,
  fetchRecentReviews,
} from "./lib/catalog-data";
import { getVideoFiles } from "./lib/video-files";
import { SITE_URL, absoluteUrl } from "@/lib/seo";

export const dynamic = "force-dynamic";

const HOMEPAGE_DESCRIPTION =
  "TAQWA — a curated collection of timeless abayas, soft drapes and elegant everyday wear for the modern woman.";

export const metadata = {
  title: "TAQWA | Premium Abayas & Modest Fashion in Chittagong",
  description: HOMEPAGE_DESCRIPTION,

  alternates: {
    canonical: absoluteUrl("/"),
  },

  openGraph: {
    type: "website",
    url: absoluteUrl("/"),
    siteName: "TAQWA",
    locale: "en_BD",
    title: "TAQWA | Premium Abayas & Modest Fashion in Chittagong",
    description: HOMEPAGE_DESCRIPTION,
    images: [
      {
        url: absoluteUrl("/bg.jpg"),
        width: 1376,
        height: 768,
        alt: "TAQWA premium abayas and modest fashion",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",
    title: "TAQWA | Premium Abayas & Modest Fashion in Chittagong",
    description: HOMEPAGE_DESCRIPTION,
    images: [absoluteUrl("/bg.jpg")],
  },
};

const VALUE_PROPS = [
  {
    icon: GemIcon,
    title: "Handpicked fabrics",
    copy: "Premium, breathable fabrics chosen for drape and comfort.",
  },
  {
    icon: TruckIcon,
    title: "Nationwide delivery",
    copy: "Doorstep delivery across Bangladesh, tracked and on time.",
  },
  {
    icon: RefreshIcon,
    title: "Easy returns",
    copy: "Changed your mind? Simple, fuss-free returns within 7 days.",
  },
  {
    icon: ShieldIcon,
    title: "Secure checkout",
    copy: "Payments handled safely — your details stay private.",
  },
];

const BANNER_DIR = path.join(process.cwd(), "public", "banner");
const BANNER_EXTENSIONS = new Set([
  ".jpg",
  ".jpeg",
  ".png",
  ".webp",
  ".avif",
  ".gif",
  ".svg",
]);

/**
 * Per-slide campaign copy, keyed by the exact banner filename. Each entry
 * drives the eyebrow, headline (with an optional gold accent word), supporting
 * description and the Shop Now / secondary CTAs for that slide. Editing this
 * map rewrites a banner's message without touching its image; banners without
 * an entry fall back to generic editorial copy.
 */
const BANNER_COPY = {
  "WhatsApp Image 2026-08-15 at 19.39.57.jpeg": {
    eyebrow: "The Modest Edit",
    headline: "Softness, in its quietest form",
    highlight: "quietest",
    description:
      "Fluid abayas and gentle drapes in warm neutrals — the everyday staples of a considered wardrobe.",
    primaryLabel: "Shop abayas",
    primaryHref: "/categories/abaya",
    secondaryLabel: "View the collection",
    secondaryHref: "/collection",
  },
  "WhatsApp Image 2026-08-15 at 19.39.57 (1).jpeg": {
    eyebrow: "Zilbab",
    headline: "The statement layer",
    highlight: "statement",
    description:
      "Structured, modest, unmistakable — zilbabs designed to carry you through the day with ease.",
    primaryLabel: "Shop zilbabs",
    primaryHref: "/categories/zilbab",
    secondaryLabel: "View the collection",
    secondaryHref: "/collection",
  },
  "WhatsApp Image 2026-08-15 at 19.39.58.jpeg": {
    eyebrow: "Everyday wear",
    headline: "Made for the modern day",
    highlight: "modern",
    description:
      "Breathable co-ords and soft layers for the woman who moves between many worlds.",
    primaryLabel: "Shop co-ords",
    primaryHref: "/categories/cy-co-ords",
    secondaryLabel: "View the collection",
    secondaryHref: "/collection",
  },
  "WhatsApp Image 2026-08-15 at 19.39.58 (1).jpeg": {
    eyebrow: "The Eid Collection",
    headline: "Grace, gathered for Eid",
    highlight: "gathered",
    description:
      "Bold yet refined pieces to mark the celebration — cut for elegance, finished with care.",
    primaryLabel: "Shop Eid looks",
    primaryHref: "/collection",
    secondaryLabel: "Browse zilabiya",
    secondaryHref: "/categories/zilabiya",
  },
  "WhatsApp Image 2026-08-15 at 19.39.58 (2).jpeg": {
    eyebrow: "Abaya",
    headline: "The abaya, elevated",
    highlight: "elevated",
    description:
      "A study in drape and fall — handpicked fabrics shaped into timeless, graceful lines.",
    primaryLabel: "Shop abayas",
    primaryHref: "/categories/abaya",
    secondaryLabel: "View the collection",
    secondaryHref: "/collection",
  },
  "WhatsApp Image 2026-08-15 at 19.39.58 (3).jpeg": {
    eyebrow: "New arrivals",
    headline: "What's new this season",
    highlight: "new",
    description:
      "Fresh silhouettes have landed — discover the pieces everyone is reaching for first.",
    primaryLabel: "Shop new arrivals",
    primaryHref: "/collection",
    secondaryLabel: "Browse all categories",
    secondaryHref: "/collection",
  },
};

function getBannerFiles() {
  if (!fs.existsSync(BANNER_DIR)) return [];
  return fs
    .readdirSync(BANNER_DIR)
    .filter((file) => BANNER_EXTENSIONS.has(path.extname(file).toLowerCase()))
    .sort()
    .map((file) => ({
      id: `banner-${file}`,
      src: `/banner/${encodeURI(file)}`,
      ...(BANNER_COPY[file] ?? {}),
    }));
}

async function loadHomeData() {
  const [categories, featured, newArrivals, reviews] = await Promise.all([
    fetchCategories().catch(() => []),
    fetchProducts({ featured: true, sort: "featured", limit: 4 }).catch(() => null),
    fetchProducts({ newArrival: true, sort: "newest", limit: 4 }).catch(() => null),
    fetchRecentReviews({ limit: 6 }).catch(() => []),
  ]);

  return {
    categories,
    featured: featured?.products ?? [],
    newArrivals: newArrivals?.products ?? [],
    reviews,
  };
}

function CategoryTile({ category }) {
  return (
    <Link
      href={`/categories/${category.slug}`}
      className="group relative block aspect-square overflow-hidden rounded-2xl bg-sand"
    >
      <ProductImage
        src={category.image}
        alt={category.name}
        sizes="(min-width: 1024px) 20vw, (min-width: 640px) 33vw, 50vw"
        className="transition-transform duration-500 group-hover:scale-[1.04]"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-ink/70 via-ink/10 to-transparent" />
      <div className="absolute inset-x-0 bottom-0 p-4">
        <p className="font-display text-lg text-white">{category.name}</p>
        <p className="mt-1 inline-flex items-center gap-1 text-xs font-medium text-cream/80 transition-colors group-hover:text-gold-soft">
          Shop now
          <ArrowRightIcon className="h-3.5 w-3.5" />
        </p>
      </div>
    </Link>
  );
}

function ValueProps() {
  return (
    <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6">
      <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {VALUE_PROPS.map((prop) => (
          <li
            key={prop.title}
            className="flex flex-col items-center gap-3 rounded-3xl border border-gold-soft/50 bg-white/70 px-6 py-8 text-center"
          >
            <span className="text-gold">
              <prop.icon className="h-7 w-7" />
            </span>
            <h3 className="font-display text-lg text-ink">{prop.title}</h3>
            <p className="text-sm leading-relaxed text-muted">{prop.copy}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}

export default async function HomePage() {
  const { categories, featured, newArrivals, reviews } = await loadHomeData();

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": `${SITE_URL}/#organization`,
        name: "TAQWA",
        url: SITE_URL,
        logo: absoluteUrl("/favicon.ico"),
        sameAs: [
          "https://www.facebook.com/TaQwaCTG",
          "https://www.instagram.com/taqwaofficialbd/",
        ],
      },
      {
        "@type": "WebSite",
        "@id": `${SITE_URL}/#website`,
        url: SITE_URL,
        name: "TAQWA",
        alternateName: "Taqwa",
        inLanguage: "en",
        publisher: { "@id": `${SITE_URL}/#organization` },
      },
    ],
  };

  return (
    <>
      <h1 className="sr-only">TAQWA — Timeless modest fashion</h1>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <HeroCarousel banners={getBannerFiles()} />
      {/* <ValueProps /> */}

      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6">
        {featured.length > 0 ? (
          <ProductRow
            eyebrow="Curated for you"
            title="Featured pieces"
            actionHref="/collection?sort=featured"
          >
            {featured.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </ProductRow>
        ) : (
          <EmptyState
            title="Featured pieces are being curated"
            description="The collection is coming together — check back soon."
            actionHref="/collection"
          />
        )}
      </section>

      {categories.length > 0 ? (
        <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6">
          <SectionHeading eyebrow="Browse" title="Shop by category" />
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
            {categories.slice(0, 8).map((category) => (
              <CategoryTile key={category.id} category={category} />
            ))}
          </div>
        </section>
      ) : null}

      <VideoSection videos={getVideoFiles()} />

      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6">
        {newArrivals.length > 0 ? (
          <ProductRow
            eyebrow="Just landed"
            title="New arrivals"
            actionHref="/collection"
          >
            {newArrivals.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </ProductRow>
        ) : (
          <EmptyState
            title="New arrivals are on the way"
            description="Fresh pieces drop regularly — sign up below to hear first."
          />
        )}
      </section>

      <ReviewsSection reviews={reviews} />
    </>
  );
}
