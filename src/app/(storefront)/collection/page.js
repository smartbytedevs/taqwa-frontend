import Link from "next/link";
import { Suspense } from "react";
import { EmptyState } from "../_components/empty-state";
import { ProductCard } from "../_components/product-card";
import { SortSelect } from "../_components/sort-select";
import {
  fetchCategories,
  fetchProducts,
} from "../lib/catalog-data";

export const dynamic = "force-dynamic";

const SORTS = new Set(["newest", "priceAsc", "priceDesc", "featured"]);

export const metadata = {
  title: "All Products",
  description:
    "Browse the full TAQWA collection — premium abayas and elegant everyday modest wear.",
};

export default async function CollectionPage({ searchParams }) {
  const { sort } = await searchParams;
  const safeSort = SORTS.has(sort) ? sort : "newest";

  const [data, categories] = await Promise.all([
    fetchProducts({ sort: safeSort, limit: 48 }).catch(() => null),
    fetchCategories().catch(() => []),
  ]);
  const products = data?.products ?? [];

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6">
      <div className="max-w-2xl">
        <p className="text-[0.68rem] font-semibold uppercase tracking-[0.4em] text-gold">
          Collection
        </p>
        <h1 className="mt-3 font-display text-4xl leading-tight text-ink">
          All products
        </h1>
        <p className="mt-4 text-base leading-relaxed text-muted">
          The complete TAQWA edit — every abaya, drape and everyday piece in
          one place.
        </p>
      </div>

      {categories.length > 0 ? (
        <div className="mt-8 flex flex-wrap gap-2">
          {categories.map((category) => (
            <Link
              key={category.id}
              href={`/categories/${category.slug}`}
              className="rounded-full border border-sand bg-white px-4 py-2 text-sm text-ink transition-colors hover:border-mocha/30 hover:bg-sand"
            >
              {category.name}
            </Link>
          ))}
        </div>
      ) : null}

      <div className="mt-10 flex items-center justify-between gap-4">
        <p className="text-sm text-muted">
          {products.length} product{products.length === 1 ? "" : "s"}
        </p>
        <Suspense fallback={null}>
          <SortSelect value={safeSort} />
        </Suspense>
      </div>

      <div className="mt-8">
        {products.length > 0 ? (
          <div className="grid grid-cols-2 gap-x-6 gap-y-10 lg:grid-cols-4">
            {products.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        ) : (
          <EmptyState
            title="The collection is being curated"
            description="New pieces are on the way — check back soon."
            actionHref="/"
            actionLabel="Back to home"
          />
        )}
      </div>
    </div>
  );
}
