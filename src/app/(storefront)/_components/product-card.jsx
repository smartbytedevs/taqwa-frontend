"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { AnimatePresence, MotionConfig, motion } from "motion/react";
import { AddToCartButton, buildSizeOptions } from "./add-to-cart";
import { buildCartEntry, useCart } from "./cart-context";
import { Price } from "./price";
import { ProductImage } from "./product-image";
import { BagIcon, ChevronDownIcon } from "./icons";

const EASE = [0.22, 1, 0.36, 1];

/**
 * Storefront product card (client). Premium framed card with a soft hover
 * lift, image zoom, and a dark charcoal add-to-bag button with a bag icon.
 * Hover/tap animation is Motion-driven but honours prefers-reduced-motion via
 * MotionConfig; pricing, badges and data are untouched.
 */
export function ProductCard({ product }) {
  const { addItem } = useCart();

  // 1. Check if variants array exists and has items
  const hasVariants = Array.isArray(product.variants) && product.variants.length > 0;

  // 2. Product is available if:
  //    - The product itself is active (`product.isActive !== false`)
  //    - AND (it has no variants array attached OR at least one variant is active)
  const isAvailable =
    product.isActive !== false &&
    (!hasVariants || product.variants.some((v) => v.isActive));

  // 3. When a product offers a real choice of sizes (>1 size token across its
  //    active variants), "Add to bag" opens a size-selection popover instead of
  //    adding a sizeless line the backend would reject. Single-size and
  //    size-less products keep adding directly.
  const activeVariants = (product.variants || []).filter((v) => v.isActive);
  const sizeOptions = buildSizeOptions(activeVariants);
  const hasSizeChoice = sizeOptions.length > 1;

  const [sizePopoverOpen, setSizePopoverOpen] = useState(false);
  const popoverRef = useRef(null);
  const toggleRef = useRef(null);

  // Close the popover on Escape or on a tap/click anywhere outside it.
  useEffect(() => {
    if (!sizePopoverOpen) {
      return;
    }
    const onPointerDown = (event) => {
      const target = event.target;
      if (popoverRef.current?.contains(target)) {
        return;
      }
      if (toggleRef.current?.contains(target)) {
        return;
      }
      setSizePopoverOpen(false);
    };
    const onKeyDown = (event) => {
      if (event.key === "Escape") {
        setSizePopoverOpen(false);
      }
    };
    document.addEventListener("pointerdown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("pointerdown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [sizePopoverOpen]);

  const showDiscountBadge =
    product.effectiveSellingPrice != null &&
    product.sellingPrice != null &&
    product.effectiveSellingPrice < product.sellingPrice;

  return (
    <MotionConfig reducedMotion="user">
      <motion.article
        whileHover={{ y: -6 }}
        whileTap={{ scale: 0.985 }}
        transition={{ duration: 0.35, ease: EASE }}
        className="group flex h-full flex-col rounded-3xl border border-gold-soft/50 bg-white/85 p-3 shadow-sm shadow-ink/5 transition-shadow duration-300 hover:shadow-xl hover:shadow-ink/10"
      >
        <Link
          href={`/products/${product.slug}`}
          className="relative block aspect-[3/4] overflow-hidden rounded-2xl bg-sand ring-1 ring-ink/5"
          aria-label={product.name}
        >
          <ProductImage
            src={product.images?.[0]?.url}
            alt={product.images?.[0]?.alt || product.name}
            sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
            className="transition-transform duration-700 ease-out group-hover:scale-[1.05] motion-reduce:transition-none"
          />
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink/25 via-transparent to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
          <div className="absolute left-3 top-3 flex flex-col items-start gap-2">
            {product.newArrival ? (
              <span className="rounded-full bg-white/90 px-3 py-1 text-[0.65rem] font-semibold uppercase tracking-[0.18em] text-mocha backdrop-blur-sm">
                New
              </span>
            ) : null}
            {showDiscountBadge ? (
              <span className="rounded-full bg-gold px-3 py-1 text-[0.65rem] font-semibold uppercase tracking-[0.18em] text-white">
                Sale
              </span>
            ) : null}
          </div>
        </Link>

        <div className="flex flex-1 flex-col px-1 pb-1 pt-4">
          {product.category?.name ? (
            <p className="text-[0.6rem] font-semibold uppercase tracking-[0.24em] text-gold">
              {product.category.name}
            </p>
          ) : null}
          <Link
            href={`/products/${product.slug}`}
            title={product.name}
            className="mt-1.5 line-clamp-1 font-display text-lg leading-snug text-ink transition-colors hover:text-mocha focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold/40"
          >
            {product.name}
          </Link>
          <div className="mt-2">
            <Price product={product} />
          </div>
          <div className="mt-4 flex flex-1 items-end">
            {isAvailable ? (
              hasSizeChoice ? (
                <div className="relative w-full">
                  <motion.div
                    whileTap={{ scale: 0.96 }}
                    transition={{ duration: 0.2, ease: EASE }}
                  >
                    <button
                      type="button"
                      ref={toggleRef}
                      aria-haspopup="listbox"
                      aria-expanded={sizePopoverOpen}
                      onClick={() => setSizePopoverOpen((open) => !open)}
                      className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-ink px-5 py-3 text-sm font-medium tracking-wide text-cream transition-colors hover:bg-mocha-deep focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold/60"
                    >
                      Add to bag
                      <BagIcon className="h-4 w-4" />
                      <ChevronDownIcon
                        className={
                          "h-3.5 w-3.5 opacity-70 transition-transform duration-200 " +
                          (sizePopoverOpen ? "rotate-180" : "")
                        }
                      />
                    </button>
                  </motion.div>

                  <AnimatePresence>
                    {sizePopoverOpen ? (
                      <motion.div
                        ref={popoverRef}
                        role="listbox"
                        aria-label={`Sizes for ${product.name}`}
                        initial={{ opacity: 0, y: 8, scale: 0.96 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: 8, scale: 0.96 }}
                        transition={{ duration: 0.18, ease: EASE }}
                        className="absolute bottom-full left-0 right-0 z-50 mb-2 origin-bottom rounded-2xl border border-gold-soft/60 bg-white p-2 shadow-xl shadow-ink/10"
                      >
                        <p className="px-2 pb-1.5 pt-0.5 text-[0.6rem] font-semibold uppercase tracking-[0.2em] text-muted">
                          Select a size
                        </p>
                        <div className="flex flex-wrap gap-1.5">
                          {sizeOptions.map((option, index) => (
                            <motion.button
                              key={`${option.variantId}-${option.size}`}
                              type="button"
                              role="option"
                              initial={{ opacity: 0, y: 6 }}
                              animate={{ opacity: 1, y: 0 }}
                              transition={{
                                duration: 0.18,
                                ease: EASE,
                                delay: index * 0.03,
                              }}
                              onClick={() => {
                                addItem(
                                  buildCartEntry(
                                    product,
                                    option.variantId,
                                    1,
                                    option.size
                                  )
                                );
                                setSizePopoverOpen(false);
                              }}
                              className="rounded-full border border-sand bg-white px-3 py-1.5 text-xs font-medium text-ink transition-colors hover:border-ink/30 hover:bg-sand focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold/50"
                            >
                              {option.size}
                            </motion.button>
                          ))}
                        </div>
                      </motion.div>
                    ) : null}
                  </AnimatePresence>
                </div>
              ) : (
                <motion.div
                  whileTap={{ scale: 0.96 }}
                  transition={{ duration: 0.2, ease: EASE }}
                  className="w-full"
                >
                  <AddToCartButton
                    product={product}
                    className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-ink px-5 py-3 text-sm font-medium tracking-wide text-cream transition-colors hover:bg-mocha-deep focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold/60"
                  >
                    Add to bag
                    <BagIcon className="h-4 w-4" />
                  </AddToCartButton>
                </motion.div>
              )
            ) : (
              <p className="w-full rounded-full border border-sand bg-sand/60 py-3 text-center text-xs text-muted">
                Unavailable
              </p>
            )}
          </div>
        </div>
      </motion.article>
    </MotionConfig>
  );
}
