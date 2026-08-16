"use client";

import { useEffect, useRef, useState } from "react";
import {
  ChevronLeftIcon,
  ChevronRightIcon,
  PauseIcon,
  PlayIcon,
  VolumeOffIcon,
  VolumeOnIcon,
} from "./icons";

/**
 * Edge padding that centers a "page" of cards inside the viewport at every
 * breakpoint: 1 card on phones, 2 on tablets, 3 on desktop. Padding equals
 * `(100vw - perView * cardW - gaps) / 2`, so exactly one full page fits the
 * viewport and subsequent pages line up at the same offset. The same value is
 * applied as `scroll-padding` so snapped pages rest flush with the padding.
 */
const TRACK_EDGE_PADDING =
  "px-[7.5vw] scroll-px-[7.5vw] " +
  "sm:px-[calc((100vw_-_88vw_-_16px)/2)] sm:scroll-px-[calc((100vw_-_88vw_-_16px)/2)] " +
  "lg:px-[calc((100vw_-_84vw_-_32px)/2)] lg:scroll-px-[calc((100vw_-_84vw_-_32px)/2)]";

const CARD_SIZE = "w-[85vw] shrink-0 snap-start sm:w-[44vw] lg:w-[28vw]";

/**
 * Homepage video showcase — an editorial header above an edge-to-edge swiper
 * of video cards fed from `getVideoFiles()` (every file in `public/videos/`).
 *
 * The row is page-aligned per breakpoint (1 / 2 / 3 cards) and dead-centered
 * in the viewport: when the whole row fits it is centered with `justify-center`
 * (so e.g. three videos on desktop sit perfectly centered, nothing clipped),
 * and when it overflows it scrolls with scroll-snap, each page resting flush
 * against the same edge padding. Portrait 9:16 cards, sharp corners, no text
 * or copy on the videos themselves.
 *
 * Only the card nearest the center of the scroller autoplays — muted, looped,
 * and only once the section has scrolled into view. Any video the visitor
 * controls manually is exempted from that management. Everything stays lazy:
 * `preload="none"` means nothing loads until it is about to be seen.
 *
 * Reduced-motion preferences are intentionally ignored: Taqwa's motion always
 * plays the same on every device.
 */
function VideoCard({ video, onRegisterCard, onRegisterVideo, onMarkManual }) {
  const videoElRef = useRef(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [muted, setMuted] = useState(true);

  function togglePlay() {
    const el = videoElRef.current;
    if (!el) return;
    onMarkManual();
    if (el.paused) {
      el.play().catch(() => {});
    } else {
      el.pause();
    }
  }

  function toggleMute() {
    const el = videoElRef.current;
    if (!el) return;
    onMarkManual();
    const nextMuted = !el.muted;
    el.muted = nextMuted;
    setMuted(nextMuted);
  }

  return (
    <div
      ref={onRegisterCard}
      className={"group relative aspect-[9/16] overflow-hidden bg-ink " + CARD_SIZE}
    >
      <video
        ref={(el) => {
          videoElRef.current = el;
          onRegisterVideo(el);
        }}
        src={video.src}
        poster={video.poster ?? undefined}
        muted
        loop
        playsInline
        preload="none"
        onPlay={() => setIsPlaying(true)}
        onPause={() => setIsPlaying(false)}
        onVolumeChange={() => {
          const el = videoElRef.current;
          if (el) setMuted(el.muted);
        }}
        className="absolute inset-0 h-full w-full object-cover object-center"
      />

      {/* Play glyph shown while a card is paused or not yet started. */}
      <div
        aria-hidden="true"
        className={
          "pointer-events-none absolute inset-0 flex items-center justify-center transition-opacity duration-300 " +
          (isPlaying ? "opacity-0" : "opacity-100")
        }
      >
        <PlayIcon className="h-12 w-12 text-cream/70" />
      </div>

      {/* Per-card controls: independent of every other video in the row. */}
      <div
        onClick={(e) => e.stopPropagation()}
        className="absolute inset-x-0 bottom-3 flex items-center justify-end gap-2 px-3"
      >
        <button
          type="button"
          onClick={toggleMute}
          aria-label={muted ? "Unmute video" : "Mute video"}
          className="flex h-9 w-9 items-center justify-center rounded-full bg-ink/45 text-cream backdrop-blur-sm transition-colors hover:bg-ink/70 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold/60"
        >
          {muted ? (
            <VolumeOffIcon className="h-4 w-4" />
          ) : (
            <VolumeOnIcon className="h-4 w-4" />
          )}
        </button>
        <button
          type="button"
          onClick={togglePlay}
          aria-label={isPlaying ? "Pause video" : "Play video"}
          className="flex h-9 w-9 items-center justify-center rounded-full bg-ink/45 text-cream backdrop-blur-sm transition-colors hover:bg-ink/70 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold/60"
        >
          {isPlaying ? (
            <PauseIcon className="h-4 w-4" />
          ) : (
            <PlayIcon className="ml-0.5 h-4 w-4" />
          )}
        </button>
      </div>
    </div>
  );
}

export function VideoSection({
  videos = [],
  eyebrow = "The film",
  title = "Stories in motion",
  description = "Slow films of drape, fall and light — watch the collection move, shot in quiet, sun-washed detail.",
}) {
  const sectionRef = useRef(null);
  const trackRef = useRef(null);
  const cardRefs = useRef([]);
  const videoRefs = useRef([]);
  const manualRef = useRef(new Set());
  const [active, setActive] = useState(0);
  const [inView, setInView] = useState(false);
  const [centered, setCentered] = useState(false);

  // Track whether the showcase has scrolled into the viewport so nothing loads
  // until it is actually on screen.
  useEffect(() => {
    const section = sectionRef.current;
    if (!section || videos.length === 0) return;

    if (typeof IntersectionObserver === "undefined") {
      queueMicrotask(() => setInView(true));
      return;
    }
    const observer = new IntersectionObserver(
      (entries) => setInView(entries.some((entry) => entry.isIntersecting)),
      { rootMargin: "120px" }
    );
    observer.observe(section);
    return () => observer.disconnect();
  }, [videos.length]);

  // When the whole row fits the viewport (e.g. three videos on desktop) center
  // it with `justify-center` so it reads as one balanced, non-scrollable group.
  // Tolerance covers the vertical scrollbar, which 100vw-based padding can't.
  useEffect(() => {
    const track = trackRef.current;
    if (!track || videos.length === 0) return;

    let frame = null;
    const measure = () => {
      frame = null;
      const fits = track.scrollWidth - track.clientWidth <= 48;
      setCentered((current) => (current === fits ? current : fits));
    };
    const onResize = () => {
      if (frame == null) frame = requestAnimationFrame(measure);
    };
    frame = requestAnimationFrame(() => requestAnimationFrame(measure));
    window.addEventListener("resize", onResize);
    return () => {
      window.removeEventListener("resize", onResize);
      if (frame != null) cancelAnimationFrame(frame);
    };
  }, [videos.length]);

  // The active card is the one nearest the center of the scroller; recompute
  // on scroll and resize (rAF-throttled).
  useEffect(() => {
    const track = trackRef.current;
    if (!track || videos.length === 0) return;

    let frame = null;
    const compute = () => {
      frame = null;
      const viewportCenter = track.getBoundingClientRect().left + track.clientWidth / 2;
      let best = 0;
      let bestDistance = Infinity;
      for (let i = 0; i < videos.length; i++) {
        const card = cardRefs.current[i];
        if (!card) continue;
        const rect = card.getBoundingClientRect();
        const distance = Math.abs(rect.left + rect.width / 2 - viewportCenter);
        if (distance < bestDistance) {
          bestDistance = distance;
          best = i;
        }
      }
      setActive((current) => (current === best ? current : best));
    };
    const schedule = () => {
      if (frame == null) frame = requestAnimationFrame(compute);
    };
    schedule();
    track.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    return () => {
      track.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      if (frame != null) cancelAnimationFrame(frame);
    };
  }, [videos.length, centered]);

  // Autoplay: only the active card plays (muted, looped) and only while the
  // section is in view. Visitor-controlled videos are left untouched.
  useEffect(() => {
    if (videos.length === 0) return;
    for (let i = 0; i < videos.length; i++) {
      const video = videoRefs.current[i];
      if (!video) continue;
      const manual = manualRef.current.has(i);
      const shouldAutoplay = inView && i === active && !manual;
      if (shouldAutoplay) {
        video.muted = true;
        const play = video.play();
        if (play) play.catch(() => {});
      } else if (!manual && !video.paused) {
        video.pause();
      }
    }
  }, [active, inView, videos.length]);

  if (videos.length === 0) return null;

  function scrollToCard(index) {
    const track = trackRef.current;
    const card = cardRefs.current[index];
    if (!track || !card) return;
    const edgePadding = parseFloat(getComputedStyle(track).scrollPaddingLeft) || 0;
    track.scrollTo({ left: Math.max(0, card.offsetLeft - edgePadding), behavior: "smooth" });
  }

  function pageByCard(direction) {
    const track = trackRef.current;
    const firstCard = cardRefs.current[0];
    if (!track || !firstCard) return;
    const step = firstCard.getBoundingClientRect().width + 16;
    track.scrollBy({ left: direction * step, behavior: "smooth" });
  }

  return (
    <section
      ref={sectionRef}
      aria-label="Featured videos"
      className="relative w-full overflow-hidden py-14 sm:py-16"
    >
      {/* Editorial header — kept outside the video cards. */}
      <div className="mx-auto mb-8 max-w-7xl px-4 sm:px-6">
        <p className="text-[0.68rem] font-semibold uppercase tracking-[0.35em] text-gold">
          {eyebrow}
        </p>
        <h2 className="mt-2 font-display text-3xl leading-snug text-ink sm:text-4xl">
          {title}
        </h2>
        <p className="mt-3 max-w-2xl text-sm leading-relaxed text-muted md:text-[0.95rem]">
          {description}
        </p>
      </div>

      <div className="relative">
        <div
          ref={trackRef}
          role="region"
          aria-label="Featured videos"
          className={
            "flex snap-x snap-mandatory gap-4 overflow-x-auto overscroll-x-contain pb-2 " +
            TRACK_EDGE_PADDING +
            (centered ? " justify-center" : "") +
            " [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
          }
        >
          {videos.map((video, index) => (
            <VideoCard
              key={video.id}
              video={video}
              onRegisterCard={(el) => {
                cardRefs.current[index] = el;
              }}
              onRegisterVideo={(el) => {
                videoRefs.current[index] = el;
              }}
              onMarkManual={() => {
                manualRef.current.add(index);
              }}
            />
          ))}
        </div>

        <button
          type="button"
          onClick={() => pageByCard(-1)}
          disabled={centered || active === 0}
          aria-label="Previous videos"
          className="absolute left-3 top-1/2 z-10 hidden h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-sand bg-white/90 text-ink shadow-lg shadow-ink/10 backdrop-blur-sm transition-colors hover:bg-cream hover:text-mocha-deep disabled:opacity-35 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold/50 md:flex"
        >
          <ChevronLeftIcon className="h-5 w-5" />
        </button>
        <button
          type="button"
          onClick={() => pageByCard(1)}
          disabled={centered || active === videos.length - 1}
          aria-label="Next videos"
          className="absolute right-3 top-1/2 z-10 hidden h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-sand bg-white/90 text-ink shadow-lg shadow-ink/10 backdrop-blur-sm transition-colors hover:bg-cream hover:text-mocha-deep disabled:opacity-35 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold/50 md:flex"
        >
          <ChevronRightIcon className="h-5 w-5" />
        </button>
      </div>

      {videos.length > 1 ? (
        <div className="mt-6 flex flex-wrap justify-center gap-2">
          {videos.map((video, index) => (
            <button
              key={video.id}
              type="button"
              onClick={() => scrollToCard(index)}
              aria-label={`Go to video ${index + 1}`}
              className={
                "h-1.5 rounded-full transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold/50 " +
                (index === active ? "w-6 bg-gold" : "w-1.5 bg-ink/20 hover:bg-ink/40")
              }
            />
          ))}
        </div>
      ) : null}
    </section>
  );
}
