import fs from "node:fs";
import path from "node:path";
import Link from "next/link";
import { ProductImage } from "./_components/product-image";
import { EmptyState } from "./_components/empty-state";
import { ProductCard } from "./_components/product-card";
import { SectionHeading } from "./_components/section-heading";
import { NewsletterForm } from "./_components/newsletter-form";
import { HeroCarousel } from "./_components/hero-carousel";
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
} from "./lib/catalog-data";

export const dynamic = "force-dynamic";

export const metadata = {
  title: "Timeless modest fashion — premium abayas & everyday wear",
  description:
    "TAQWA — a curated collection of timeless abayas, soft drapes and elegant everyday wear for the modern woman.",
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

function getBannerFiles() {
  if (!fs.existsSync(BANNER_DIR)) return [];
  return fs
    .readdirSync(BANNER_DIR)
    .filter((file) => BANNER_EXTENSIONS.has(path.extname(file).toLowerCase()))
    .sort()
    .map((file) => ({
      id: `banner-${file}`,
      src: `/banner/${encodeURI(file)}`,
    }));
}

async function loadHomeData() {
  const [categories, featured, newArrivals] = await Promise.all([
    fetchCategories().catch(() => []),
    fetchProducts({ featured: true, sort: "featured", limit: 4 }).catch(() => null),
    fetchProducts({ newArrival: true, sort: "newest", limit: 4 }).catch(() => null),
  ]);

  return {
    categories,
    featured: featured?.products ?? [],
    newArrivals: newArrivals?.products ?? [],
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
  const { categories, featured, newArrivals } = await loadHomeData();

  return (
    <>
      <HeroCarousel banners={getBannerFiles()} />
      {/* <ValueProps /> */}

      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6">
        <SectionHeading
          eyebrow="Curated for you"
          title="Featured pieces"
          actionHref="/collection?sort=featured"
        />
        {featured.length > 0 ? (
          <div className="grid grid-cols-2 gap-x-6 gap-y-10 lg:grid-cols-4">
            {featured.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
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

      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6">
        <SectionHeading
          eyebrow="Just landed"
          title="New arrivals"
          actionHref="/collection"
        />
        {newArrivals.length > 0 ? (
          <div className="grid grid-cols-2 gap-x-6 gap-y-10 lg:grid-cols-4">
            {newArrivals.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        ) : (
          <EmptyState
            title="New arrivals are on the way"
            description="Fresh pieces drop regularly — sign up below to hear first."
          />
        )}
      </section>

      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6">
        <div className="rounded-3xl bg-sand px-6 py-16 text-center sm:px-12">
          <p className="text-[0.68rem] font-semibold uppercase tracking-[0.4em] text-gold">
            The TAQWA list
          </p>
          <h2 className="mx-auto mt-4 max-w-md font-display text-3xl leading-snug text-ink">
            New drops, styling notes, quiet-launch offers
          </h2>
          <p className="mx-auto mt-4 max-w-md text-sm leading-relaxed text-muted">
            Join the list and be the first to know when new pieces arrive.
          </p>
          <div className="mx-auto mt-8 max-w-md">
            <NewsletterForm />
          </div>
        </div>
      </section>
    </>
  );
}
