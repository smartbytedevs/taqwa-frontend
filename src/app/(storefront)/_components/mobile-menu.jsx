"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { AnimatePresence, MotionConfig, motion } from "motion/react";
import { ArrowRightIcon, CloseIcon, MenuIcon, UserIcon } from "./icons";
import { SearchBar } from "./search-bar";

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
 * link tap, and honours prefers-reduced-motion via MotionConfig.
 */
export function MobileMenu({ categories, accountHref, accountLabel }) {
  const [open, setOpen] = useState(false);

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
    { href: "/track-order", label: "Track order" },
  ];

  return (
    <MotionConfig reducedMotion="user">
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
                  <motion.p
                    variants={itemVariants}
                    className="flex items-center gap-3 text-[0.68rem] font-semibold uppercase tracking-[0.4em] text-gold"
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

                  <motion.div
                    variants={itemVariants}
                    className="mt-5 flex items-center gap-3 border-t border-gold-soft/40 pt-6"
                  >
                    <Link
                      href={accountHref}
                      onClick={() => setOpen(false)}
                      className="inline-flex items-center gap-2.5 rounded-full border border-mocha/25 px-6 py-3 text-sm font-medium text-mocha transition-colors hover:border-mocha hover:bg-sand focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold/50"
                    >
                      <UserIcon className="h-4 w-4" />
                      {accountLabel}
                    </Link>
                  </motion.div>

                  <motion.div variants={itemVariants} className="mt-6">
                    <SearchBar />
                  </motion.div>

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
    </MotionConfig>
  );
}
