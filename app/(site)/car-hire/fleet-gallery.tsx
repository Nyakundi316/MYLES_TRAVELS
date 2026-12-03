"use client";

import Image from "next/image";
import { useRef, useState, type ReactNode } from "react";
import type { FleetPhoto } from "../../site";

const STRIP = "flex h-full snap-x snap-mandatory overflow-x-auto overscroll-x-contain [scrollbar-width:none] [&::-webkit-scrollbar]:hidden";
const SLIDE = "relative h-full w-full shrink-0 snap-start snap-always overflow-hidden";

// The gallery is a native scroll-snap strip, so phones swipe it and the thumbnails only scroll it.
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
                quality={85}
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
