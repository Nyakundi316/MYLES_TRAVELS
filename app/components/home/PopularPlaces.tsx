import Image from "next/image";
import Link from "next/link";
import * as motion from "motion/react-client";
import type { Variants } from "motion/react";
import { PHOTOS, type Photo, type PhotoKey } from "../hero/journey";
import { whatsapp } from "../../site";

type Place = {
  name: string;
  photo: PhotoKey;
  tag: string;
  line: string;
  best: string;
  reach: string;
  cta: string;
  // `frame` re-aims the crop; `alt` replaces the photo's own when the crop loses what it describes
  frame?: string;
  alt?: string;
};

// The four names on almost every Kenya wish list. Amboseli has lately been pulling in more
// visitors than the Mara, but the Mara is still the one people have heard of, so it leads.
const POPULAR: Place[] = [
  {
    name: "Maasai Mara",
    photo: "elephants",
    alt: "Elephants walking through the golden grass of the Maasai Mara",
    frame: "object-[47%_50%]",
    tag: "The Great Migration",
    line: "Big cats, the wildebeest herds and the river crossings everyone comes for.",
    best: "Jul – Oct",
    reach: "5–6 hrs by road, 45 min by air",
    cta: "Plan a Mara safari",
  },
  {
    name: "Amboseli",
    photo: "amboseli",
    // square on phones: lean right so Kilimanjaro's summit stays in
    frame: "object-[72%_22%] md:object-[50%_22%]",
    tag: "Kilimanjaro views",
    line: "Elephant herds grazing under the tallest mountain in Africa.",
    best: "Jun – Oct, Jan – Feb",
    reach: "4 hrs by road",
    cta: "Plan Amboseli",
  },
  {
    name: "Lake Nakuru",
    photo: "nakuru",
    frame: "object-[60%_60%]",
    tag: "Flamingos & rhino",
    line: "Flamingos when the water’s right, rhino almost always.",
    best: "All year",
    reach: "3 hrs by road",
    cta: "Plan Nakuru",
  },
  {
    name: "Diani Beach",
    photo: "coast",
    frame: "object-[64%_50%]",
    tag: "The coast",
    line: "White sand and warm reef water after the dust of the parks.",
    best: "Dec – Mar",
    reach: "About an hour by air",
    cta: "Plan the coast",
  },
];

// Second tier: fewer visitors, no less worth the drive.
const ALSO: Place[] = [
  {
    name: "Tsavo",
    photo: "tsavo",
    frame: "object-[40%_45%]",
    tag: "Red elephants",
    line: "Kenya’s biggest park, sitting right on the road to the coast.",
    best: "Jun – Oct",
    reach: "4–5 hrs by road",
    cta: "Plan Tsavo",
  },
  {
    name: "Mount Kenya",
    photo: "mountain",
    tag: "4,985 m",
    line: "Above the clouds by day three, with a car waiting when you come down.",
    best: "Jan – Feb, Aug – Sep",
    reach: "3 hrs to the trailhead",
    cta: "Plan the climb",
  },
];

// The big four sit in an uneven grid: the Mara tall on the left, Amboseli wide (it needs the
// width for the mountain), Nakuru and Diani splitting what's left.
const SLOTS = [
  { cell: "aspect-[4/5] md:col-span-2 md:aspect-[16/10] lg:col-span-5 lg:row-span-2 lg:aspect-auto", sizes: "(min-width: 1024px) 42vw, (min-width: 768px) 92vw, 100vw", big: true },
  { cell: "aspect-square md:col-span-2 md:aspect-[16/8] lg:col-span-7 lg:aspect-auto", sizes: "(min-width: 1024px) 58vw, (min-width: 768px) 92vw, 100vw", big: true },
  { cell: "aspect-square md:aspect-[4/5] lg:col-span-4 lg:aspect-auto", sizes: "(min-width: 1024px) 34vw, (min-width: 768px) 46vw, 100vw", big: false },
  { cell: "aspect-square md:aspect-[4/5] lg:col-span-3 lg:aspect-auto", sizes: "(min-width: 1024px) 25vw, (min-width: 768px) 46vw, 100vw", big: false },
];

const rise: Variants = {
  off: { opacity: 0, y: 40 },
  on: { opacity: 1, y: 0, transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] } },
};

function Credit({ photo, className = "" }: { photo: PhotoKey; className?: string }) {
  const { author, license, source, edited }: Photo["credit"] = PHOTOS[photo].credit;
  return (
    <a
      href={source}
      target="_blank"
      rel="noopener noreferrer"
      className={`relative z-10 text-[10px] hover:underline ${className}`}
    >
      Photo: {author} · {license}
      {edited ? ` · ${edited}` : ""}
    </a>
  );
}

// Photo-first card: the whole card is the link (its ::after covers it), the credit sits above that.
function PlaceCard({ place, cell, sizes, big }: { place: Place; cell: string; sizes: string; big: boolean }) {
  const photo = PHOTOS[place.photo];
  return (
    <motion.article
      variants={rise}
      className={`group relative isolate flex flex-col justify-end overflow-hidden rounded-[1.75rem] bg-thicket p-5 text-dusk md:p-7 ${cell}`}
    >
      <Image
        src={photo.src}
        alt={place.alt ?? photo.alt}
        fill
        sizes={sizes}
        placeholder="blur"
        className={`-z-20 object-cover transition-transform duration-[1400ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.06] ${place.frame ?? ""}`}
      />
      {/* the small cards carry the same words on less photo, so their shade climbs higher */}
      <div aria-hidden className={`absolute inset-0 -z-10 bg-linear-to-t from-black/85 via-black/35 to-black/0 ${big ? "md:via-black/15" : "md:via-black/45"}`} />

      <span className="absolute left-4 top-4 rounded-full bg-black/30 px-3 py-1.5 text-[10px] font-semibold uppercase tracking-[0.16em] ring-1 ring-white/20 backdrop-blur-md md:left-5 md:top-5">
        {place.tag}
      </span>

      <h3 className={`font-display leading-[0.95] tracking-[-0.01em] ${big ? "text-[clamp(2.1rem,3.4vw,3.1rem)]" : "text-[1.85rem]"}`}>{place.name}</h3>
      <p className={`mt-2 text-pretty text-dusk/80 ${big ? "max-w-md text-[0.98rem]/relaxed" : "max-w-xs text-sm/relaxed"}`}>{place.line}</p>
      <dl className="mt-4 flex flex-wrap gap-x-4 gap-y-1 text-xs text-dusk/70">
        <div className="flex gap-1.5">
          <dt className="text-dusk/50">Best</dt>
          <dd>{place.best}</dd>
        </div>
        <div className="flex gap-1.5">
          <dt className="text-dusk/50">From Nairobi</dt>
          <dd>{place.reach}</dd>
        </div>
      </dl>
      <div className="mt-5 flex flex-wrap items-end justify-between gap-x-4 gap-y-2">
        <Link
          href="/contact"
          className="inline-flex items-center gap-2 text-sm font-semibold after:absolute after:inset-0 after:content-[''] focus-visible:outline-none focus-visible:after:rounded-[1.75rem] focus-visible:after:ring-2 focus-visible:after:ring-dusk"
        >
          {place.cta}
          <span aria-hidden className="grid size-7 place-items-center rounded-full bg-dusk text-ink transition-transform duration-300 group-hover:translate-x-1">
            →
          </span>
        </Link>
        <Credit photo={place.photo} className="text-dusk/50 hover:text-dusk" />
      </div>
    </motion.article>
  );
}

// Smaller and quieter: photo on top, words on paper underneath.
function AlsoCard({ place }: { place: Place }) {
  const photo = PHOTOS[place.photo];
  return (
    <motion.article variants={rise} className="group relative flex flex-col overflow-hidden rounded-3xl bg-white ring-1 ring-bark/10 lg:col-span-4">
      <div className="relative aspect-[16/10] overflow-hidden">
        <Image
          src={photo.src}
          alt={photo.alt}
          fill
          sizes="(min-width: 1024px) 31vw, (min-width: 768px) 46vw, 100vw"
          placeholder="blur"
          className={`object-cover transition-transform duration-[1400ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.05] ${place.frame ?? ""}`}
        />
        <span className="absolute left-4 top-4 rounded-full bg-black/30 px-3 py-1.5 text-[10px] font-semibold uppercase tracking-[0.16em] text-dusk ring-1 ring-white/20 backdrop-blur-md">
          {place.tag}
        </span>
      </div>
      <div className="flex flex-1 flex-col p-6">
        <div className="flex items-baseline justify-between gap-3">
          <h3 className="font-display text-[1.7rem] leading-none">{place.name}</h3>
          <span className="shrink-0 text-xs text-bark/55">{place.best}</span>
        </div>
        <p className="mt-2.5 text-pretty text-sm/relaxed text-bark/70">{place.line}</p>
        <div className="mt-auto flex items-end justify-between gap-4 pt-5">
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 text-sm font-semibold text-canopy after:absolute after:inset-0 after:content-[''] focus-visible:outline-none focus-visible:after:rounded-3xl focus-visible:after:ring-2 focus-visible:after:ring-canopy"
          >
            {place.cta}
            <span aria-hidden className="transition-transform group-hover:translate-x-1">
              →
            </span>
          </Link>
          <Credit photo={place.photo} className="text-bark/45 hover:text-bark" />
        </div>
      </div>
    </motion.article>
  );
}

export default function PopularPlaces() {
  return (
    // Slides up over the sunset at the end of the journey, so the hero reads as finished, not cut off.
    <section aria-labelledby="places-title" className="relative z-10 -mt-10 rounded-t-[2.5rem] bg-shell text-bark">
      <div className="mx-auto max-w-7xl px-5 pb-24 pt-20 md:px-10 md:pb-32 md:pt-28">
        <div className="grid gap-y-6 md:grid-cols-12 md:items-end md:gap-x-10">
          <div className="md:col-span-8 lg:col-span-7">
            <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-canopy">Popular places</p>
            <h2
              id="places-title"
              className="mt-5 text-balance font-display text-[clamp(2.3rem,5vw,4.4rem)] leading-[0.96] tracking-[-0.02em] [font-variation-settings:'SOFT'_50]"
            >
              The places everyone asks about. <em className="text-canopy">For good reason.</em>
            </h2>
          </div>
          <p className="max-w-sm text-pretty text-bark/75 md:col-span-4 md:col-start-9 md:pb-2">
            The four names on almost every Kenya wish list. Each works as a short trip from Nairobi, or as one stop on a longer route we
            plan around your dates.
          </p>
        </div>

        <motion.div
          initial="off"
          whileInView="on"
          viewport={{ once: true, amount: 0.15 }}
          variants={{ off: {}, on: { transition: { staggerChildren: 0.1 } } }}
          className="mt-14 grid gap-4 md:mt-16 md:grid-cols-2 lg:grid-cols-12 lg:grid-rows-[minmax(21rem,auto)_minmax(21rem,auto)] lg:gap-5"
        >
          {POPULAR.map((place, i) => (
            <PlaceCard key={place.name} place={place} {...SLOTS[i]} />
          ))}
        </motion.div>

        <div className="mt-20 flex flex-wrap items-end justify-between gap-4 border-t border-bark/15 pt-8 md:mt-24">
          <h3 className="font-display text-[clamp(1.7rem,2.6vw,2.2rem)] leading-tight">Also on the map</h3>
          <p className="max-w-xs text-sm text-bark/60">Fewer crowds, no less worth the drive.</p>
        </div>

        <motion.div
          initial="off"
          whileInView="on"
          viewport={{ once: true, amount: 0.2 }}
          variants={{ off: {}, on: { transition: { staggerChildren: 0.1 } } }}
          className="mt-8 grid gap-4 md:grid-cols-2 lg:grid-cols-12 lg:gap-5"
        >
          {ALSO.map((place) => (
            <AlsoCard key={place.name} place={place} />
          ))}

          <motion.aside
            variants={rise}
            className="relative flex flex-col justify-between overflow-hidden rounded-3xl bg-canopy p-7 text-shell md:col-span-2 lg:col-span-4"
          >
            <svg viewBox="0 0 200 120" aria-hidden className="pointer-events-none absolute -right-6 -top-4 w-56 text-white/10" fill="none" stroke="currentColor" strokeWidth="1.5" strokeDasharray="4 6">
              <path d="M8 110c30-6 38-40 70-46s40 22 66 8 30-50 50-62" />
            </svg>
            <div className="relative">
              <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-sage">Not sure where to start?</p>
              <h3 className="mt-4 max-w-xs text-balance font-display text-[1.9rem] leading-[1.05]">Tell us how many days you have.</h3>
              <p className="mt-3 max-w-sm text-sm/relaxed text-shell/75">
                We’ll suggest a route that fits them: bush, beach, or a bit of both, private or with a small group.
              </p>
            </div>
            <div className="relative mt-8 flex flex-wrap items-center gap-x-5 gap-y-3">
              <a
                href={whatsapp("Hi Myles, I’m not sure where to go yet. Could you suggest a route? I have __ days.")}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-full bg-shell px-5 py-3 text-sm font-semibold text-thicket transition-colors hover:bg-ember"
              >
                Ask on WhatsApp
              </a>
              <Link href="/contact" className="text-sm font-medium text-shell/85 underline decoration-shell/30 underline-offset-4 hover:decoration-shell">
                or send an enquiry
              </Link>
            </div>
          </motion.aside>
        </motion.div>
      </div>
    </section>
  );
}
