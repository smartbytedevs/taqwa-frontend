"use client";

import Image from "next/image";
import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ArrowRightIcon, ChevronLeftIcon, ChevronRightIcon } from "./icons";

const AUTOPLAY_MS = 5500;
const SWIPE_THRESHOLD = 48;
const EASE = [0.22, 1, 0.36, 1];

/**
 * Fallback campaign copy for banners that ship without a config entry —
 * banners stay functional the moment a file is dropped into /public/banner.
 */
const FALLBACK_COPY = {
  eyebrow: "New season",
  headline: "Timeless modest fashion",
  highlight: "Timeless",
  description:
    "Premium abayas and elegant everyday wear, curated for the modern woman.",
  primaryLabel: "Shop the collection",
  primaryHref: "/collection",
};

/**
 * Split a headline around an optional accent word so the chosen word renders
 * as its own span — visually identical to the rest of the headline. Falls back
 * to plain text when the highlight isn't present in the headline.
 */
function renderHeadline(headline, highlight) {
  if (!highlight || !headline.includes(highlight)) return headline;
  return headline.split(highlight).map((part, index, parts) => (
    <span key={index}>
      {part}
      {index < parts.length - 1 ? (
        <em className="not-italic">{highlight}</em>
      ) : null}
    </span>
  ));
}

/**
 * Editorial campaign copy block: gold rule + eyebrow, display headline with an
 * optional gold accent, short description, and the Shop Now CTA with an
 * optional secondary link. Shared by the desktop overlay (directly over the
 * image) and the mobile panel (stacked below the image).
 */
function HeroTextBlock({ slide }) {
  return (
    <div className="text-left">
      {slide.eyebrow ? (
        <p className="flex items-center gap-3 text-[0.68rem] font-semibold uppercase tracking-[0.35em] text-ink">
          <span className="h-px w-10 bg-gold/60" aria-hidden="true" />
          {slide.eyebrow}
        </p>
      ) : null}

      <h2 className="mt-4 font-display text-4xl leading-[1.05] text-ink sm:text-5xl md:text-[2.75rem] lg:text-6xl">
        {renderHeadline(slide.headline, slide.highlight)}
      </h2>

      {slide.description ? (
        <p className="mt-4 max-w-md text-sm leading-relaxed text-mocha md:text-[0.95rem]">
          {slide.description}
        </p>
      ) : null}

      <div className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-3">
        <Link
          href={slide.primaryHref ?? "/collection"}
          className="inline-flex items-center gap-2 rounded-full bg-ink px-8 py-3.5 text-sm font-semibold tracking-wide text-cream transition-colors hover:bg-mocha-deep focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold/60"
        >
          {slide.primaryLabel ?? "Shop now"}
          <ArrowRightIcon className="h-4 w-4" />
        </Link>
        {slide.secondaryLabel ? (
          <Link
            href={slide.secondaryHref ?? "/collection"}
            className="inline-flex items-center gap-2 text-sm font-medium text-mocha transition-colors hover:text-mocha-deep focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold/40"
          >
            {slide.secondaryLabel}
          </Link>
        ) : null}
      </div>
    </div>
  );
}

/**
 * Storefront hero — a full-width editorial campaign carousel.
 *
 * Banners are served straight from /public/banner (any image type — jpg,
 * jpeg, png, webp, avif, gif, svg). The file list is scanned on the server at
 * request time and passed in via props; the homepage enriches each file with
 * per-slide campaign copy (eyebrow, headline, description, CTAs), so dropping
 * a new file in /public/banner adds a slide and editing the copy map rewrites
 * its message without touching the image. Banners keep a generous ratio so
 * they are never awkwardly cropped on any screen size.
 *
 * Composition is responsive. On desktop the copy overlays the left side of
 * the photo directly over the image — no scrim or gradient, the artwork is
 * left untouched — with the slide dots and paging arrows beneath and beside
 * it. On mobile the copy stacks BELOW the image in a sand panel, so the
 * heading and CTA never cover the model — the photo gets the full top band.
 *
 * Auto-advances every ~5.5s (pausing only when the tab is hidden) and supports
 * arrows, dots, keyboard and swipe navigation with a soft premium crossfade
 * and slow Ken Burns drift.
 */
export function HeroCarousel({ banners = [] }) {
  const list = banners.map((banner) => ({ ...FALLBACK_COPY, ...banner }));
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

  if (count === 0) return null;

  const activeSlide = list[active];

  return (
    <section
      aria-label="Featured campaigns"
      aria-roledescription="carousel"
      tabIndex={0}
      onKeyDown={handleKeyDown}
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
      className="relative w-full overflow-hidden bg-sand focus-visible:outline-none"
    >
      <div className="relative mx-auto w-full max-w-[1600px]">
        <div className="grid">
          <AnimatePresence initial={false}>
            <motion.div
              key={activeSlide.id}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.9, ease: EASE }}
              className="col-start-1 row-start-1"
            >
              <div className="relative aspect-[4/3] md:aspect-[11/6]">
                <Image
                  src={activeSlide.src}
                  alt=""
                  fill
                  sizes="(min-width: 1600px) 1600px, 100vw"
                  priority={active === 0}
                  className="hero-zoom object-cover object-center"
                />

                <div
                  aria-hidden="true"
                  className="absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-ink/15 to-transparent md:hidden"
                />

                {/* Desktop composition: copy over the image, left-anchored. */}
                <div className="absolute inset-0 hidden items-center px-12 md:flex lg:px-20">
                  <div className="max-w-xl">
                    <HeroTextBlock slide={activeSlide} />
                  </div>
                </div>

                {/* Slide dots — centered on mobile, aligned beneath the copy
                    on desktop. */}
                <div className="absolute inset-x-0 bottom-4 z-10 flex justify-center gap-2.5 md:inset-x-auto md:bottom-6 md:left-12 md:justify-start lg:left-20">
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
                          : "w-2.5 bg-ink/25 hover:bg-ink/45")
                      }
                    />
                  ))}
                </div>
              </div>

              {/* Mobile composition: copy stacked below the image so the model
                  is never covered. */}
              <div className="bg-sand px-6 pb-10 pt-6 md:hidden">
                <HeroTextBlock slide={activeSlide} />
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        <button
          type="button"
          onClick={() => step(-1)}
          aria-label="Previous slide"
          className="absolute left-5 top-1/2 z-10 hidden h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-sand bg-white/90 text-ink shadow-lg shadow-ink/10 backdrop-blur-sm transition-colors hover:bg-cream hover:text-mocha-deep focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold/50 md:flex"
        >
          <ChevronLeftIcon className="h-5 w-5" />
        </button>
        <button
          type="button"
          onClick={() => step(1)}
          aria-label="Next slide"
          className="absolute right-5 top-1/2 z-10 hidden h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-sand bg-white/90 text-ink shadow-lg shadow-ink/10 backdrop-blur-sm transition-colors hover:bg-cream hover:text-mocha-deep focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold/50 md:flex"
        >
          <ChevronRightIcon className="h-5 w-5" />
        </button>
      </div>
    </section>
  );
}
