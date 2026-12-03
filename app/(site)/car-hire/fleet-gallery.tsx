"use client";

import Image from "next/image";
import { useRef, useState, type ReactNode } from "react";
import type { FleetPhoto } from "../../site";

const STRIP = "flex h-full snap-x snap-mandatory overflow-x-auto overscroll-x-contain [scrollbar-width:none] [&::-webkit-scrollbar]:hidden";
const SLIDE = "relative h-full w-full shrink-0 snap-start snap-always overflow-hidden";

// Both galleries are a native scroll-snap strip, so phones swipe it and the buttons only scroll it.
// `at` follows the scroll rather than the clicks, so a swipe and a tap land on the same state.
function useSnapStrip(count: number) {
  const strip = useRef<HTMLDivElement>(null);
  const [at, setAt] = useState(0);
  return {
    strip,
    at,
    onScroll: () => {
      const el = strip.current;
      if (el) setAt(Math.min(count - 1, Math.max(0, Math.round(el.scrollLeft / el.clientWidth))));
    },
    go: (index: number) => {
      const el = strip.current;
      if (!el) return;
      const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      el.scrollTo({ left: ((index + count) % count) * el.clientWidth, behavior: still ? "auto" : "smooth" });
    },
  };
}

const Chevron = ({ flip }: { flip?: boolean }) => (
  <svg viewBox="0 0 24 24" aria-hidden className={`w-4 ${flip ? "-scale-x-100" : ""}`} fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
    <path d="m14.5 6-6 6 6 6" />
  </svg>
);

// Fills the card's photo frame. Arrows show on hover where there's a mouse; on phones it's a swipe.
export function CardPhotos({ photos, model }: { photos: FleetPhoto[]; model: string }) {
  const { strip, at, onScroll, go } = useSnapStrip(photos.length);
  // Twelve cards of four photos is a lot to load up front, so only covers load with the page and a
  // card fetches the rest once someone reaches for it.
  const [reached, setReached] = useState(false);
  const credit = photos[at]?.credit;
  const arrow =
    "absolute top-1/2 hidden size-8 -translate-y-1/2 place-items-center rounded-full bg-white/90 text-bark opacity-0 shadow-[0_4px_14px_-4px_rgba(0,0,0,0.5)] transition-opacity duration-200 hover:bg-white focus-visible:opacity-100 focus-visible:outline-2 focus-visible:outline-white group-hover/photos:opacity-100 pointer-fine:grid";

  return (
    <div className="group/photos absolute inset-0" onPointerEnter={() => setReached(true)} onFocus={() => setReached(true)}>
      <div ref={strip} onScroll={onScroll} role="group" aria-label={`Photos of the ${model}`} className={STRIP}>
        {photos.map((photo, i) => (
          <div key={photo.src} role="group" aria-roledescription="slide" aria-label={`${i + 1} of ${photos.length}`} className={SLIDE}>
            {(i === 0 || reached) && (
              <Image
                src={photo.src}
                alt={photo.alt}
                fill
                sizes="(min-width: 1024px) 26rem, (min-width: 640px) 50vw, 100vw"
                placeholder={photo.blur ? "blur" : "empty"}
                blurDataURL={photo.blur}
                className="object-cover transition-transform duration-[1200ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.045]"
              />
            )}
          </div>
        ))}
      </div>

      {photos.length > 1 && (
        <>
          <button type="button" onClick={() => go(at - 1)} aria-label="Previous photo" className={`${arrow} left-2.5`}>
            <Chevron />
          </button>
          <button type="button" onClick={() => go(at + 1)} aria-label="Next photo" className={`${arrow} right-2.5`}>
            <Chevron flip />
          </button>
          <span aria-hidden className="pointer-events-none absolute bottom-3 left-3.5 flex items-center gap-1">
            {photos.map((photo, i) => (
              <span
                key={photo.src}
                className={`h-1.5 rounded-full bg-white shadow-[0_1px_3px_rgba(0,0,0,0.55)] transition-[width,opacity] duration-300 ${i === at ? "w-4" : "w-1.5 opacity-60"}`}
              />
            ))}
          </span>
        </>
      )}

      {credit && (
        <a
          href={credit.source}
          target="_blank"
          rel="noopener noreferrer"
          className="absolute bottom-2 right-3 text-[10px] text-white/80 [text-shadow:0_1px_3px_rgba(0,0,0,0.75)] hover:text-white hover:underline"
        >
          Photo: {credit.author} · {credit.license}
        </a>
      )}
    </div>
  );
}

// The booking sheet's header: a swipeable photo with the sheet's title and close button laid over
// it (`children`), and a row of thumbnails under it that doubles as the credit line.
export function SheetPhotos({ photos, model, children }: { photos: FleetPhoto[]; model: string; children: ReactNode }) {
  const { strip, at, onScroll, go } = useSnapStrip(photos.length);
  const credit = photos[at]?.credit;

  return (
    <>
      {/* the same 3:2 as the card, so a vehicle that fits the card isn't cut off here */}
      <div className="relative aspect-[3/2] shrink-0 bg-thicket">
        <div ref={strip} onScroll={onScroll} role="group" aria-label={`Photos of the ${model}`} className={STRIP}>
          {photos.map((photo, i) => (
            <div key={photo.src} role="group" aria-roledescription="slide" aria-label={`${i + 1} of ${photos.length}`} className={SLIDE}>
              <Image
                src={photo.src}
                alt={photo.alt}
                fill
                sizes="(min-width: 640px) 31rem, 100vw"
                placeholder={photo.blur ? "blur" : "empty"}
                blurDataURL={photo.blur}
                className="object-cover"
              />
            </div>
          ))}
        </div>
        <div aria-hidden className="pointer-events-none absolute inset-0 bg-linear-to-t from-black/45 to-black/0 to-55%" />
        {children}
      </div>

      <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-2 px-6 pt-4 sm:px-7">
        {photos.length > 1 && (
          <div role="group" aria-label="Choose a photo" className="flex gap-1.5">
            {photos.map((photo, i) => (
              <button
                key={photo.src}
                type="button"
                onClick={() => go(i)}
                aria-label={`Photo ${i + 1} of ${photos.length}`}
                aria-current={i === at || undefined}
                className={`relative h-9 w-[3.25rem] overflow-hidden rounded-lg transition focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-canopy ${
                  i === at ? "ring-2 ring-canopy ring-offset-2 ring-offset-[#fbf8f2]" : "opacity-50 hover:opacity-90"
                }`}
              >
                <Image src={photo.src} alt="" fill sizes="52px" className="object-cover" />
              </button>
            ))}
          </div>
        )}
        {credit && (
          <a href={credit.source} target="_blank" rel="noopener noreferrer" className="ml-auto text-right text-[11px] leading-snug text-bark/50 hover:text-bark hover:underline">
            Photo: {credit.author} · {credit.license}
            {credit.edited ? ` · ${credit.edited}` : ""}
          </a>
        )}
      </div>
    </>
  );
}
