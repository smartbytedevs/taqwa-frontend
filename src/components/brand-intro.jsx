"use client";

import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import {
  AnimatePresence,
  MotionConfig,
  motion,
  useReducedMotion,
} from "motion/react";
import { Divider, Medallion } from "@/components/auth/floral-art";

const STORAGE_KEY = "taqwa-brand-intro-seen";
const EASE = [0.22, 1, 0.36, 1];

/* Exit choreography: the brand dissolves first, then the solid splash layer
 * wipes upward off the viewport (revealing the storefront bottom-to-top).
 * All values below are in seconds (framer-motion transition units). */
const EXIT_FADE_DURATION = 0.14;
const EXIT_FADE_REDUCED_DURATION = 0.06;
const EXIT_WIPE_DURATION = 0.6;
const EXIT_WIPE_DELAY = 0.08;

/** Paths where the storefront brand intro should never appear. */
const EXCLUDED_PREFIXES = ["/admin", "/dashboard", "/login", "/register"];

function isStorefrontPath(pathname) {
  if (!pathname) return false;
  return !EXCLUDED_PREFIXES.some((prefix) => pathname.startsWith(prefix));
}

/**
 * One-time brand intro splash for the TAQWA storefront.
 *
 * A 2-second, pure-brand moment — wordmark, flourish and tagline settle over a
 * deep espresso-brown ground. When it ends the brand dissolves, then the solid
 * splash ground lifts upward like a curtain, progressively revealing the
 * storefront underneath. Shown at most once per browser session (sessionStorage)
 * and only
 * when the visitor first enters a storefront route, so it never replays on
 * in-app navigation.
 *
 * Everything is decided client-side inside effects (sessionStorage is never
 * touched during SSR) and the component renders nothing until then, keeping
 * hydration output stable. All motion honours prefers-reduced-motion.
 */
export function BrandIntro() {
  const pathname = usePathname();
  const reduceMotion = useReducedMotion();
  const [phase, setPhase] = useState("idle");
  const evaluated = useRef(false);
  const introVisible = phase === "enter" || phase === "exit";

  useEffect(() => {
    if (evaluated.current) return;
    evaluated.current = true;
    if (!isStorefrontPath(pathname)) return;

    let seen = false;
    try {
      seen = window.sessionStorage.getItem(STORAGE_KEY) === "1";
    } catch {
      seen = false;
    }
    if (!seen) {
      try {
        window.sessionStorage.setItem(STORAGE_KEY, "1");
      } catch {
        /* storage unavailable (e.g. private mode) — still show this visit */
      }
      requestAnimationFrame(() => setPhase("enter"));
    }
  }, [pathname]);

  useEffect(() => {
    if (phase !== "enter") return undefined;
    const holdMs = reduceMotion ? 900 : 1500;
    const id = window.setTimeout(() => setPhase("exit"), holdMs);
    return () => window.clearTimeout(id);
  }, [phase, reduceMotion]);

  useEffect(() => {
    if (!introVisible) return undefined;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = previous;
    };
  }, [introVisible]);

  return (
    <MotionConfig reducedMotion="user">
      <AnimatePresence onExitComplete={() => setPhase("done")}>
        {phase === "enter" ? (
          <motion.div
            key="brand-intro"
            variants={{
              hidden: { opacity: 0 },
              show: {
                opacity: 1,
                transition: { duration: 0.5, ease: "easeInOut" },
              },
              exit: {
                y: "-100%",
                transition: {
                  duration: reduceMotion ? 0 : EXIT_WIPE_DURATION,
                  delay: reduceMotion ? 0 : EXIT_WIPE_DELAY,
                  ease: EASE,
                },
              },
            }}
            initial="hidden"
            animate="show"
            exit="exit"
            className="fixed inset-0 z-[100] overflow-hidden bg-ink"
            aria-label="Welcome to Taqwa"
          >
            <motion.div
              variants={{
                hidden: {},
                show: {
                  transition: {
                    staggerChildren: reduceMotion ? 0.05 : 0.14,
                    delayChildren: reduceMotion ? 0.05 : 0.2,
                  },
                },
                exit: {
                  opacity: 0,
                  transition: {
                    duration: reduceMotion
                      ? EXIT_FADE_REDUCED_DURATION
                      : EXIT_FADE_DURATION,
                    ease: "easeOut",
                  },
                },
              }}
              initial="hidden"
              animate="show"
              exit="exit"
              className="absolute inset-0 flex flex-col items-center justify-center"
            >
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-[radial-gradient(ellipse_60%_50%_at_50%_45%,rgba(184,155,107,0.16),transparent_70%)]"
              />
              <div aria-hidden="true" className="absolute text-gold-soft/40">
                <Medallion className="h-80 w-80 sm:h-96 sm:w-96" />
              </div>

              <div className="relative flex flex-col items-center gap-5 px-6 text-center">
                <motion.span
                  variants={{
                    hidden: { opacity: 0, y: 16, scale: 0.98 },
                    show: {
                      opacity: 1,
                      y: 0,
                      scale: 1,
                      transition: { duration: reduceMotion ? 0.2 : 0.75, ease: EASE },
                    },
                  }}
                  className="font-display text-4xl leading-none tracking-[0.32em] text-ivory sm:text-6xl"
                >
                  TAQWA
                </motion.span>

                <motion.div
                  variants={{
                    hidden: { opacity: 0, scaleX: 0 },
                    show: {
                      opacity: 1,
                      scaleX: 1,
                      transition: { duration: reduceMotion ? 0.2 : 0.6, ease: EASE },
                    },
                  }}
                  className="w-40 origin-center sm:w-48"
                  aria-hidden="true"
                >
                  <Divider />
                </motion.div>

                <motion.span
                  variants={{
                    hidden: { opacity: 0, y: 10 },
                    show: {
                      opacity: 1,
                      y: 0,
                      transition: { duration: reduceMotion ? 0.2 : 0.7, ease: EASE },
                    },
                  }}
                  className="text-[0.62rem] font-semibold uppercase tracking-[0.45em] text-gold"
                >
                  Timeless Modest Fashion
                </motion.span>
              </div>
            </motion.div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </MotionConfig>
  );
}
