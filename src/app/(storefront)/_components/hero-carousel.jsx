"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import { AnimatePresence, MotionConfig, motion } from "motion/react";
import { ChevronLeftIcon, ChevronRightIcon } from "./icons";

const AUTOPLAY_MS = 5500;
const SWIPE_THRESHOLD = 48;
const EASE = [0.22, 1, 0.36, 1];

/**
 * Promotional posters served straight from /public/banner. Each image is a
 * self-contained campaign (the artwork carries the message — no overlays).
 */
const BANNERS = [
  {
    id: "banner-1",
    src: "/banner/Gemini_Generated_Image_4tw4uy4tw4uy4tw4.jpg",
  },
  {
    id: "banner-2",
    src: "/banner/Gemini_Generated_Image_en89gxen89gxen89.jpg",
  },
  {
    id: "banner-3",
    src: "/banner/Gemini_Generated_Image_zc0dkyzc0dkyzc0d.jpg",
  },
];

function prefersReducedMotion() {
  if (typeof window === "undefined") return false;
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

/**
 * Storefront hero — full-width promotional poster carousel.
 *
 * Posters keep their native 11:6 ratio so banners are never cropped on any
 * screen size. Auto-advances every ~5.5s (pausing only when the tab is hidden
 * or the user prefers reduced motion) and supports arrows, dots, keyboard and
 * swipe navigation with a soft premium crossfade and slow Ken Burns drift.
 */
export function HeroCarousel() {
  const list = BANNERS;
  const count = list.length;
  const [active, setActive] = useState(0);
  const touchStartX = useRef(null);

  const step = useCallback(
    (direction) => {
      setActive((current) => (current + direction + count) % count);
    },
    [count]
  );

  const goTo = useCallback(
    (index) => {
      setActive(((index % count) + count) % count);
    },
    [count]
  );

  useEffect(() => {
    if (prefersReducedMotion()) return undefined;
    let id = window.setInterval(() => step(1), AUTOPLAY_MS);
    const stop = () => window.clearInterval(id);
    const restart = () => {
      stop();
      id = window.setInterval(() => step(1), AUTOPLAY_MS);
    };
    const onVisibility = () => (document.hidden ? stop() : restart());
    document.addEventListener("visibilitychange", onVisibility);
    return () => {
      stop();
      document.removeEventListener("visibilitychange", onVisibility);
    };
  }, [step]);

  const handleKeyDown = (event) => {
    if (event.key === "ArrowLeft") {
      event.preventDefault();
      step(-1);
    } else if (event.key === "ArrowRight") {
      event.preventDefault();
      step(1);
    }
  };

  const handleTouchStart = (event) => {
    touchStartX.current = event.touches[0].clientX;
  };

  const handleTouchEnd = (event) => {
    if (touchStartX.current == null) return;
    const delta = event.changedTouches[0].clientX - touchStartX.current;
    touchStartX.current = null;
    if (Math.abs(delta) > SWIPE_THRESHOLD) step(delta < 0 ? 1 : -1);
  };

  return (
    <MotionConfig reducedMotion="user">
      <section
        aria-label="Promotional banners"
        aria-roledescription="carousel"
        tabIndex={0}
        onKeyDown={handleKeyDown}
        onTouchStart={handleTouchStart}
        onTouchEnd={handleTouchEnd}
        className="relative w-full overflow-hidden bg-sand focus-visible:outline-none"
      >
        <div className="relative mx-auto aspect-[11/6] w-full max-w-[1600px]">
          <div className="absolute inset-0">
            <AnimatePresence initial={false}>
              <motion.div
                key={list[active].id}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.9, ease: EASE }}
                className="absolute inset-0"
              >
                <Image
                  src={list[active].src}
                  alt=""
                  fill
                  sizes="(min-width: 1600px) 1600px, 100vw"
                  priority={active === 0}
                  className="hero-zoom object-cover object-center"
                />
              </motion.div>
            </AnimatePresence>
          </div>

          <button
            type="button"
            onClick={() => step(-1)}
            aria-label="Previous slide"
            className="absolute left-5 top-1/2 z-10 hidden h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-cream/40 bg-ink/25 text-cream backdrop-blur-sm transition-colors hover:bg-cream hover:text-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold/60 md:flex"
          >
            <ChevronLeftIcon className="h-5 w-5" />
          </button>
          <button
            type="button"
            onClick={() => step(1)}
            aria-label="Next slide"
            className="absolute right-5 top-1/2 z-10 hidden h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-cream/40 bg-ink/25 text-cream backdrop-blur-sm transition-colors hover:bg-cream hover:text-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold/60 md:flex"
          >
            <ChevronRightIcon className="h-5 w-5" />
          </button>

          <div className="absolute inset-x-0 bottom-5 z-10 flex items-center justify-center gap-2.5">
            {list.map((banner, index) => (
              <button
                key={banner.id}
                type="button"
                onClick={() => goTo(index)}
                aria-label={`Go to slide ${index + 1}`}
                aria-current={index === active}
                className={
                  "h-1 rounded-full transition-all duration-500 " +
                  (index === active
                    ? "w-8 bg-gold"
                    : "w-2.5 bg-cream/60 hover:bg-cream")
                }
              />
            ))}
          </div>
        </div>
      </section>
    </MotionConfig>
  );
}
