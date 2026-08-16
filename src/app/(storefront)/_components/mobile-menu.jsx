"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import {
  ArrowRightIcon,
  CloseIcon,
  HeartIcon,
  MenuIcon,
  TruckIcon,
  UserIcon,
} from "./icons";
import { SearchBar } from "./search-bar";
import { useWishlist } from "./wishlist-context";

const EASE = [0.22, 1, 0.36, 1];

const panelVariants = {
  hidden: { opacity: 0, y: -16 },
  show: {
    opacity: 1,
    y: 0,
    transition: { type: "spring", stiffness: 340, damping: 32, mass: 0.9 },
  },
  exit: { opacity: 0, y: -16, transition: { duration: 0.25, ease: "easeIn" } },
};

const listVariants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.06, delayChildren: 0.08 } },
};

const itemVariants = {
  hidden: { opacity: 0, y: 16 },
  show: { opacity: 1, y: 0, transition: { duration: 0.45, ease: EASE } },
};

/**
 * Mobile navigation drawer. Slides down from the header as a premium sheet
 * with a soft spring, staggered menu items, and gentle hover/tap feedback.
 * Fully touch-friendly, locks body scroll while open, closes on Esc or any
 * link tap. Animations always play — reduced-motion preferences are
 * intentionally ignored.
 */
export function MobileMenu({ categories, accountHref, accountLabel }) {
  const [open, setOpen] = useState(false);
  const { ids, openWishlist } = useWishlist();
  const wishlistCount = ids.length;

  useEffect(() => {
    if (!open) return undefined;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  useEffect(() => {
    if (!open) return undefined;
    const onKeyDown = (event) => {
      if (event.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open]);

  const navItems = [
    { href: "/collection", label: "All products" },
    ...categories.map((category) => ({
      href: `/categories/${category.slug}`,
      label: category.name,
    })),
  ];

  return (
    <div className="flex items-center lg:hidden">
      <motion.button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        whileTap={{ scale: 0.9 }}
        aria-label={open ? "Close menu" : "Open menu"}
        aria-expanded={open}
        aria-haspopup="menu"
        className="rounded-full p-2 text-ink transition-colors hover:bg-sand focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold/50"
      >
        <AnimatePresence mode="wait" initial={false}>
          <motion.span
            key={open ? "close" : "menu"}
            initial={{ opacity: 0, rotate: -60 }}
            animate={{ opacity: 1, rotate: 0 }}
            exit={{ opacity: 0, rotate: 60 }}
            transition={{ duration: 0.2 }}
            className="flex"
          >
            {open ? <CloseIcon /> : <MenuIcon />}
          </motion.span>
        </AnimatePresence>
      </motion.button>

      <AnimatePresence>
        {open ? (
          <motion.div
            key="mobile-panel"
            variants={panelVariants}
            initial="hidden"
            animate="show"
            exit="exit"
            className="absolute inset-x-0 top-full z-40 overflow-hidden rounded-b-[2rem] border-b border-sand bg-gradient-to-b from-cream to-sand shadow-2xl shadow-ink/15"
          >
            <div className="max-h-[calc(100dvh-7rem)] overflow-y-auto overscroll-contain">
              <motion.div
                variants={listVariants}
                initial="hidden"
                animate="show"
                className="px-6 py-7 sm:px-8 sm:py-8"
              >
                <motion.div variants={itemVariants} className="mt-1">
                  <SearchBar />
                </motion.div>

                <motion.p
                  variants={itemVariants}
                  className="mt-8 flex items-center gap-3 text-[0.68rem] font-semibold uppercase tracking-[0.4em] text-gold"
                >
                  <span className="h-px w-8 bg-gold/60" />
                  Shop
                </motion.p>

                <ul className="mt-4">
                  {navItems.map((item) => (
                    <motion.li
                      key={item.href}
                      variants={itemVariants}
                      whileTap={{ scale: 0.98 }}
                    >
                      <Link
                        href={item.href}
                        onClick={() => setOpen(false)}
                        className="group flex items-center justify-between gap-4 py-3"
                      >
                        <span className="relative font-display text-2xl leading-tight text-ink transition-colors group-hover:text-mocha sm:text-[1.75rem]">
                          {item.label}
                          <span className="absolute -bottom-1 left-0 h-px w-0 bg-gold transition-all duration-300 group-hover:w-full" />
                        </span>
                        <ArrowRightIcon className="h-4 w-4 shrink-0 -translate-x-2 text-gold opacity-0 transition-all duration-300 group-hover:translate-x-0 group-hover:opacity-100" />
                      </Link>
                    </motion.li>
                  ))}
                </ul>

                <motion.p
                  variants={itemVariants}
                  className="mt-8 flex items-center gap-3 text-[0.68rem] font-semibold uppercase tracking-[0.4em] text-gold"
                >
                  <span className="h-px w-8 bg-gold/60" />
                  Customer care
                </motion.p>

                <motion.ul
                  variants={itemVariants}
                  className="mt-4 grid grid-cols-3 gap-3"
                >
                  <motion.li variants={itemVariants} className="h-full">
                    <Link
                      href="/track-order"
                      onClick={() => setOpen(false)}
                      className="flex h-full flex-col items-center justify-center gap-2 rounded-2xl border border-gold-soft/50 bg-white/70 px-2 py-4 text-ink transition-colors hover:bg-sand focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold/50"
                    >
                      <TruckIcon className="h-5 w-5 text-mocha-deep" />
                      <span className="text-xs font-medium">Track order</span>
                    </Link>
                  </motion.li>

                  <motion.li variants={itemVariants} className="h-full">
                    <button
                      type="button"
                      onClick={() => {
                        setOpen(false);
                        openWishlist();
                      }}
                      className="flex h-full w-full flex-col items-center justify-center gap-2 rounded-2xl border border-gold-soft/50 bg-white/70 px-2 py-4 text-ink transition-colors hover:bg-sand focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold/50"
                    >
                      <span className="relative">
                        <HeartIcon className="h-5 w-5 text-mocha-deep" />
                        {wishlistCount > 0 ? (
                          <span className="absolute -right-2 -top-1.5 flex h-4 min-w-4 items-center justify-center rounded-full bg-gold px-1 text-[0.55rem] font-bold leading-none text-white">
                            {wishlistCount > 99 ? "99" : wishlistCount}
                          </span>
                        ) : null}
                      </span>
                      <span className="text-xs font-medium">Wishlist</span>
                    </button>
                  </motion.li>

                  <motion.li variants={itemVariants} className="h-full">
                    <Link
                      href={accountHref}
                      onClick={() => setOpen(false)}
                      className="flex h-full flex-col items-center justify-center gap-2 rounded-2xl border border-gold-soft/50 bg-white/70 px-2 py-4 text-ink transition-colors hover:bg-sand focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold/50"
                    >
                      <UserIcon className="h-5 w-5 text-mocha-deep" />
                      <span className="text-xs font-medium">{accountLabel}</span>
                    </Link>
                  </motion.li>
                </motion.ul>

                <motion.div
                  variants={itemVariants}
                  className="mt-10 flex items-center justify-between border-t border-gold-soft/40 pt-5"
                >
                  <span className="font-display text-lg tracking-[0.3em] text-ink/80">
                    TAQWA
                  </span>
                  <span className="text-[0.6rem] font-medium uppercase tracking-[0.28em] text-muted">
                    Modest elegance
                  </span>
                </motion.div>
              </motion.div>
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </div>
  );
}
