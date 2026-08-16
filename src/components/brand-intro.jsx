"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "motion/react";
import { Divider, Medallion } from "@/components/auth/floral-art";

const STORAGE_KEY = "taqwa-brand-intro-seen";
const EASE = [0.22, 1, 0.36, 1];

/* Exit choreography: the brand dissolves first, then the solid splash layer
 * wipes upward off the viewport (revealing the storefront bottom-to-top).
 * All values below are in seconds (framer-motion transition units). */
const EXIT_FADE_DURATION = 0.14;
const EXIT_WIPE_DURATION = 0.6;
const EXIT_WIPE_DELAY = 0.08;
const HOLD_DURATION = 1500;

/** Paths where the storefront brand intro should never appear. */
const EXCLUDED_PREFIXES = ["/admin", "/dashboard", "/login", "/register"];

function isStorefrontPath(pathname) {
  if (!pathname) return false;
  return !EXCLUDED_PREFIXES.some((prefix) => pathname.startsWith(prefix));
}

function isIntroSeen() {
  try {
    return window.sessionStorage.getItem(STORAGE_KEY) === "1";
  } catch {
    return false;
  }
}

function markIntroSeen() {
  try {
    window.sessionStorage.setItem(STORAGE_KEY, "1");
  } catch {
    /* storage unavailable (e.g. private mode) — still show this visit */
  }
}

/**
 * One-time brand intro splash for the TAQWA storefront.
 *
 * The sheet is server-rendered and placed ahead of `{children}` in the root
 * layout, so the first paint is the intro itself — no loading fallback, no wait
 * for hydration. The wordmark, flourish, tagline and medallion rise in via CSS
 * animations (globals.css `.intro-*`), which run from parse time, before
 * hydration. Taqwa's intro is designed to play identically on every device, so
 * OS/browser reduced-motion preferences are intentionally ignored.
 *
 * The exit stays under framer-motion: after a short hold the brand dissolves
 * and the solid sheet wipes upward, revealing the storefront bottom-to-top.
 * Once the wipe completes the sheet is unmounted from the DOM.
 *
 * Whether the intro is actually SEEN is decided client-side, in effects and in
 * a tiny pre-paint guard script in the root layout:
 *   - the guard hides the sheet before first paint when the session already
 *     saw it (`taqwa-brand-intro-seen`) or the route is excluded, so repeat
 *     visits and admin/auth routes never flash the splash;
 *   - after hydration the effects below finalise that decision, recording the
 *     sighting once the wipe is committed to and unmounting the sheet
 *     otherwise.
 *
 * The intro plays at most once per session, only on a storefront page, and
 * never between client-side page transitions (the root layout keeps the
 * component mounted, so `phase` stays `done`).
 */
export function BrandIntro() {
  const pathname = usePathname();
  const [phase, setPhase] = useState("enter");
  const introVisible = phase === "enter" || phase === "exit";

  /* Drives the intro lifecycle after hydration. The sheet is server-rendered
   * (and hidden pre-paint by the root-layout guard script when it should not
   * appear), so this effect only needs to decide the client-side path:
   *   - session already saw the intro or the route excludes it -> unmount,
   *   - otherwise schedule the wipe.
   * The effect is pure on purpose: effects are double-invoked on mount in
   * development (StrictMode), so writing the session flag here would change
   * the outcome of the second pass and unmount the sheet early. The flag is
   * therefore written only once the wipe is actually committed to. */
  useEffect(() => {
    if (phase !== "enter") return undefined;

    if (!isStorefrontPath(pathname) || isIntroSeen()) {
      const raf = requestAnimationFrame(() => setPhase("done"));
      return () => cancelAnimationFrame(raf);
    }

    const id = window.setTimeout(() => {
      markIntroSeen();
      setPhase("exit");
    }, HOLD_DURATION);
    return () => window.clearTimeout(id);
  }, [phase, pathname]);

  useEffect(() => {
    if (!introVisible) return undefined;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = previous;
    };
  }, [introVisible]);

  return (
    <AnimatePresence onExitComplete={() => setPhase("done")}>
      {phase === "enter" ? (
        <motion.div
          key="brand-intro"
          data-taqwa-intro
          variants={{
            show: { opacity: 1 },
            exit: {
              y: "-100%",
              transition: {
                duration: EXIT_WIPE_DURATION,
                delay: EXIT_WIPE_DELAY,
                ease: EASE,
              },
            },
          }}
          initial={false}
          animate="show"
          exit="exit"
          className="fixed inset-0 z-[100] overflow-hidden bg-ink"
          aria-label="Welcome to Taqwa"
        >
          <motion.div
            variants={{
              show: {},
              exit: {
                opacity: 0,
                transition: {
                  duration: EXIT_FADE_DURATION,
                  ease: "easeOut",
                },
              },
            }}
            initial={false}
            animate="show"
            exit="exit"
            className="absolute inset-0 flex flex-col items-center justify-center"
          >
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-[radial-gradient(ellipse_60%_50%_at_50%_45%,rgba(184,155,107,0.16),transparent_70%)]"
            />
            <div
              aria-hidden="true"
              className="intro-medallion absolute text-gold-soft/40"
            >
              <Medallion className="h-80 w-80 sm:h-96 sm:w-96" />
            </div>

            <div className="relative flex flex-col items-center gap-5 px-6 text-center">
              <span className="intro-wordmark font-display text-4xl leading-none tracking-[0.32em] text-ivory sm:text-6xl">
                TAQWA
              </span>

              <div
                className="intro-divider w-40 origin-center sm:w-48"
                aria-hidden="true"
              >
                <Divider />
              </div>

              <span className="intro-tagline text-[0.62rem] font-semibold uppercase tracking-[0.45em] text-gold">
                Timeless Modest Fashion
              </span>
            </div>
          </motion.div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
