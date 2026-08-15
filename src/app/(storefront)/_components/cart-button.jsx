"use client";

import { useCart } from "./cart-context";
import { BagIcon } from "./icons";

/**
 * Shopping-bag trigger with a live item-count badge.
 */
export function CartButton() {
  const { itemCount, openCart } = useCart();

  return (
    <button
      type="button"
      onClick={openCart}
      aria-label={`Open bag (${itemCount} item${itemCount === 1 ? "" : "s"})`}
      className="relative rounded-full p-2 text-ink transition-colors hover:bg-sand focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold/50"
    >
      <BagIcon />
      {itemCount > 0 ? (
        <span className="absolute -right-0.5 -top-0.5 flex h-4 min-w-4 items-center justify-center rounded-full bg-gold px-1 text-[0.6rem] font-bold leading-none text-white">
          {itemCount > 99 ? "99" : itemCount}
        </span>
      ) : null}
    </button>
  );
}
