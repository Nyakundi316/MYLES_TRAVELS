"use client";

import { useRef, useState, useSyncExternalStore, type ReactNode } from "react";
import {
  AnimatePresence,
  MotionConfig,
  motion,
  useMotionTemplate,
  useMotionValueEvent,
  useScroll,
  useSpring,
  useTransform,
  type MotionValue,
  type Variants,
} from "motion/react";
import { PHOTOS, STOPS, TRIPS, type Photo, type PhotoKey, type StopKey, type TripKey } from "./hero/journey";
import { BushBacking, Thicket } from "./hero/pine";
import { CloudPass, CoastShot, MaraShots, MountainShot, SunsetShot } from "./hero/scenes";
import Link from "next/link";
import { CarHireLink } from "./SiteHeader";
import { CONTACT, mailto, whatsapp } from "../site";

// Every number below is a share of the whole scroll. The legs, roughly:
// coast ·02 bush closes ·17 shut ·21 opens on the Mara ·34 game drive ·47 cloud
// climb ·55 Mount Kenya ·74 the light goes gold ·79 evening in the Mara ·845 the visitor's turn
const legAt = (p: number): StopKey => (p < 0.15 ? "coast" : p < 0.24 ? "bush" : p < 0.52 ? "mara" : "mountain");
const tripAt = (p: number): TripKey | null => (p >= 0.395 && p < 0.47 ? "mara" : p >= 0.67 && p < 0.74 ? "mountain" : null);
const FINALE = 0.845;
// Whose photo is on screen, for the credit line.
const PHOTO_CUES: [until: number, photo: PhotoKey][] = [
  [0.12, "coast"],
  [0.235, "pine"],
  [0.365, "elephants"],
  [0.52, "gameDrive"],
  [0.6, "clouds"],
  [0.81, "mountain"],
];
const photoAt = (p: number): PhotoKey => PHOTO_CUES.find(([until]) => p < until)?.[1] ?? "sunset";
// Transition rigs are only mounted around their leg: 1 thicket · 2 cloud.
const rigsAt = (p: number) => (p < 0.3 ? 1 : 0) | (p > 0.43 && p < 0.68 ? 2 : 0);

const ROUTE_KM = STOPS[STOPS.length - 1].km;
const ARRIVALS = [0, 0.18, 0.4, 0.66]; // progress at which the truck reaches each stop

const reducedQuery = "(prefers-reduced-motion: reduce)";
const watchReduced = (onChange: () => void) => {
  const query = window.matchMedia(reducedQuery);
  query.addEventListener("change", onChange);
  return () => query.removeEventListener("change", onChange);
};

export default function Herosection() {
  const trip = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: trip, offset: ["start start", "end end"] });
  // A little weight on the scroll so wheel notches don't show up as steps.
  const progress = useSpring(scrollYProgress, { stiffness: 160, damping: 34, mass: 0.35, restDelta: 0.0005 });
  const still = useSyncExternalStore(watchReduced, () => window.matchMedia(reducedQuery).matches, () => false);

  const [leg, setLeg] = useState<StopKey>("coast");
  const [stopTrip, setStopTrip] = useState<TripKey | null>(null);
  const [photo, setPhoto] = useState<PhotoKey>("coast");
  const [intro, setIntro] = useState(true);
  const [rigs, setRigs] = useState(1);
  const [finale, setFinale] = useState(false);
  useMotionValueEvent(progress, "change", (p) => {
    setLeg(legAt(p));
    setStopTrip(tripAt(p));
    setPhoto(photoAt(p));
    setIntro(p < 0.03);
    setRigs(rigsAt(p));
    setFinale(p >= FINALE);
  });

  const introFade = useTransform(progress, [0.006, 0.05], [1, 0]);
  const introLift = useTransform(progress, [0, 0.05], [0, -36]);

  return (
    <section ref={trip} id="journey" aria-label="Overland across Kenya" className="relative h-[960vh] overflow-clip bg-[#07160d]">
      {/* card entrances drop their movement for reduced-motion users; the scroll-linked layers handle `still` themselves */}
      <MotionConfig reducedMotion="user">
        <div className="sticky top-0 h-svh">
          <SunsetShot progress={progress} still={still} />
          <MountainShot progress={progress} still={still} />
          <MaraShots progress={progress} still={still} />
          <CoastShot progress={progress} still={still} />
          {rigs & 2 ? <CloudPass progress={progress} still={still} /> : null}
          {rigs & 1 ? (
            <>
              <BushBacking progress={progress} still={still} />
              <Thicket progress={progress} still={still} />
            </>
          ) : null}

          {/* legibility: a lid for the nav, a floor for the route bar, a wash behind whichever copy is up */}
          <div aria-hidden className="pointer-events-none absolute inset-x-0 top-0 z-40 h-32 bg-linear-to-b from-black/35 to-transparent" />
          <div aria-hidden className="pointer-events-none absolute inset-x-0 bottom-0 z-40 h-48 bg-linear-to-t from-black/55 to-transparent" />
          {/* copy sits top-left: on phones the wash runs top-down, from tablets up it runs left to right */}
          <div
            aria-hidden
            className={`pointer-events-none absolute inset-x-0 top-0 z-40 h-[78%] bg-linear-to-b from-black/70 via-black/35 to-transparent transition-opacity duration-700 md:inset-y-0 md:h-auto md:w-[70%] md:bg-linear-to-r md:from-black/60 md:via-black/25 ${intro || stopTrip ? "opacity-100" : "opacity-0"}`}
          />
          {/* the finale's copy sits up top on phones and down on the dark grass from tablets up */}
          <div
            aria-hidden
            className={`pointer-events-none absolute inset-x-0 top-0 z-40 h-[62%] bg-linear-to-b from-black/65 via-black/25 to-transparent transition-opacity duration-700 md:top-auto md:bottom-0 md:h-[72%] md:bg-linear-to-t md:from-black/75 md:via-black/30 ${finale ? "opacity-100" : "opacity-0"}`}
          />

          <motion.div
            style={{ opacity: introFade, y: introLift }}
            inert={!intro}
            className="absolute left-5 right-5 top-[14svh] z-50 text-dusk md:left-10 md:right-auto md:top-[16svh] md:w-[min(40rem,52vw)]"
          >
            <p className="inline-flex animate-arrive items-center gap-2 rounded-full bg-white/15 px-3 py-1.5 text-[11px] font-medium uppercase tracking-[0.16em] ring-1 ring-white/20 backdrop-blur-sm motion-reduce:animate-none">
              <span className="size-1.5 rounded-full bg-ember" />
              Tours · Safaris · Vehicle hire
            </p>
            {/* sized by height too, so the copy stays in the sky on short laptop screens */}
            <h1 className="mt-5 text-balance font-display text-[clamp(2.2rem,min(9.6vw,9vh),5.4rem)] leading-[0.94] tracking-tight [font-variation-settings:'SOFT'_40] [text-shadow:0_2px_30px_rgba(0,0,0,0.25)]">
              <span className="block overflow-hidden pb-[0.06em]">
                <span className="block animate-rise motion-reduce:animate-none">Barefoot in Diani.</span>
              </span>
              <span className="block overflow-hidden pb-[0.06em]">
                <span className="block animate-rise italic [animation-delay:130ms] motion-reduce:animate-none">Dusty by Thursday.</span>
              </span>
            </h1>
            <p className="mt-5 max-w-116 animate-arrive text-base/relaxed text-dusk/85 [animation-delay:420ms] motion-reduce:animate-none md:text-[1.075rem]/relaxed">
              Tours, safaris and vehicle hire out of Nairobi, from Diani’s beaches to the Maasai Mara, Amboseli and Mount Kenya.
              Driver-guides who know the roads, and a Land Cruiser waiting at arrivals.
            </p>
            <div className="mt-7 flex animate-arrive flex-wrap items-center gap-x-6 gap-y-3 [animation-delay:560ms] motion-reduce:animate-none">
              <Link
                href="/contact"
                className="rounded-full bg-dusk px-5 py-3 text-sm font-medium text-ink transition-colors hover:bg-ember focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-dusk"
              >
                Plan my trip
              </Link>
              <CarHireLink className="bg-black/15 px-5 py-3 backdrop-blur-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-dusk" />
            </div>
          </motion.div>

          <Caption
            progress={progress}
            still={still}
            at={[0.15, 0.172, 0.196, 0.212]}
            className="left-5 top-[40%] md:left-[9vw] md:top-[42%]"
            eyebrow="Km 260 · Tsavo"
            note="Keep scrolling. It opens up."
          >
            The road narrows.
            <br />
            The bush closes in.
          </Caption>
          <Caption
            progress={progress}
            still={still}
            at={[0.25, 0.275, 0.315, 0.34]}
            className="left-5 top-[15svh] md:left-10 md:top-[17svh]"
            eyebrow="Km 790 · Maasai Mara"
          >
            Five elephants.
            <br />
            None of them in a hurry.
          </Caption>
          <Caption
            progress={progress}
            still={still}
            at={[0.515, 0.538, 0.562, 0.582]}
            tone="fog"
            className="left-5 top-[42%] md:left-[9vw]"
            eyebrow="Km 1,230 · Mount Kenya"
            note="The air thins out from here."
          >
            Into the cloud forest.
          </Caption>
          <Caption
            progress={progress}
            still={still}
            at={[0.75, 0.77, 0.8, 0.822]}
            className="left-5 top-[42%] md:left-[9vw]"
            eyebrow="Around 6:40 pm, most evenings"
          >
            Then the light
            <br />
            goes gold.
          </Caption>

          <AnimatePresence mode="wait">{stopTrip && <TripCard key={stopTrip} trip={TRIPS[stopTrip]} />}</AnimatePresence>

          <Finale shown={finale} />

          <RouteBar progress={progress} leg={leg} photo={photo} idle={intro} gone={finale} />
        </div>
      </MotionConfig>
    </section>
  );
}

// Light text over photos and foliage, dark over the cloud whiteout.
const INK = {
  light: "text-dusk [text-shadow:0_2px_22px_rgba(3,10,6,0.7)]",
  fog: "text-ink",
};

// Passing remarks between stops: they sharpen in, hold, and blur back out.
function Caption({
  progress,
  still,
  at,
  tone = "light",
  className,
  eyebrow,
  note,
  children,
}: {
  progress: MotionValue<number>;
  still: boolean;
  at: [number, number, number, number];
  tone?: keyof typeof INK;
  className: string;
  eyebrow: string;
  note?: string;
  children: ReactNode;
}) {
  const opacity = useTransform(progress, at, [0, 1, 1, 0]);
  const blurPx = useTransform(progress, at, [10, 0, 0, 6]);
  const blur = useMotionTemplate`blur(${blurPx}px)`;

  return (
    <motion.div
      // Same style keys in both modes: Motion won't clear an inline style that gets dropped.
      style={{ opacity, filter: still ? "none" : blur }}
      className={`pointer-events-none absolute z-50 max-w-xl ${INK[tone]} ${className}`}
    >
      <p className="text-[11px] font-medium uppercase tracking-[0.18em] opacity-70">{eyebrow}</p>
      <p className="mt-3 text-balance font-display text-[clamp(1.9rem,3.2vw,2.9rem)] italic leading-[1.04]">{children}</p>
      {note && <p className="mt-3 text-sm opacity-75">{note}</p>}
    </motion.div>
  );
}

const deck: Variants = {
  hidden: { transition: { staggerChildren: 0.03, staggerDirection: -1 } },
  shown: { transition: { staggerChildren: 0.09, delayChildren: 0.05 } },
};
const lift: Variants = {
  hidden: { opacity: 0, y: 22 },
  shown: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] } },
};
const draw: Variants = {
  hidden: { scaleX: 0 },
  shown: { scaleX: 1, transition: { duration: 0.9, ease: [0.65, 0, 0.35, 1] } },
};
const pop: Variants = {
  hidden: { opacity: 0, scale: 0.92 },
  shown: { opacity: 1, scale: 1, transition: { type: "spring", stiffness: 260, damping: 22 } },
};

function TripCard({ trip }: { trip: (typeof TRIPS)[TripKey] }) {
  return (
    <motion.div
      initial="hidden"
      animate="shown"
      exit="hidden"
      variants={deck}
      className="absolute left-5 right-5 top-[13svh] z-50 text-dusk md:left-10 md:right-auto md:top-[17svh] md:w-[min(34rem,42vw)]"
    >
      <motion.p variants={lift} className="flex items-center gap-2 text-[11px] font-medium uppercase tracking-[0.18em] text-ember">
        <span className="size-1.5 rounded-full bg-ember" />
        {trip.eyebrow}
      </motion.p>
      <motion.h2
        variants={lift}
        className="mt-4 text-balance font-display text-[clamp(2.1rem,3.8vw,3.9rem)] leading-[0.98] tracking-[-0.02em] [font-variation-settings:'SOFT'_40] [text-shadow:0_2px_30px_rgba(0,0,0,0.3)]"
      >
        {trip.title}
      </motion.h2>
      <motion.p variants={lift} className="mt-4 max-w-108 text-pretty text-[0.98rem]/relaxed text-dusk/85">
        {trip.body}
      </motion.p>
      <motion.div variants={draw} className="mt-7 hidden h-px origin-left bg-dusk/30 md:block [@media(max-height:760px)]:hidden" />
      <motion.dl variants={lift} className="mt-4 hidden max-w-104 grid-cols-3 gap-4 text-sm md:grid [@media(max-height:760px)]:hidden">
        {trip.facts.map(([label, value]) => (
          <div key={label}>
            <dt className="text-[11px] uppercase tracking-[0.14em] text-dusk/60">{label}</dt>
            <dd className="mt-1 font-medium">{value}</dd>
          </div>
        ))}
      </motion.dl>
      <motion.div variants={pop} className="mt-7 flex origin-left flex-wrap items-center gap-x-5 gap-y-3">
        <Link
          href="/contact"
          className="rounded-full bg-ember px-5 py-3 text-sm font-semibold text-ink transition-colors hover:bg-shell focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-dusk"
        >
          {trip.cta}
        </Link>
        <span className="text-sm text-dusk/75">
          <strong className="font-semibold text-dusk">Private or group</strong> · tailor-made
        </span>
      </motion.div>
    </motion.div>
  );
}

const QUOTE_PLACES = ["Maasai Mara", "Amboseli", "Lake Nakuru", "Diani Beach", "Tsavo", "Mount Kenya"];
const QUOTE_MONTHS = ["Not sure yet", "January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
const quoteLabel = "text-[11px] font-medium uppercase tracking-[0.14em] text-dusk/60";

// The journey's last frame hands over to the visitor: pick places, a month and a head count,
// and it goes out as a ready-written WhatsApp message (or an email). It stays mounted so the
// picks survive a scroll back up; `inert` keeps it out of reach while it's hidden.
function Finale({ shown }: { shown: boolean }) {
  const [places, setPlaces] = useState(["Maasai Mara"]);
  const [month, setMonth] = useState(QUOTE_MONTHS[0]);
  const [people, setPeople] = useState(2);
  const toggle = (place: string) => setPlaces((list) => (list.includes(place) ? list.filter((p) => p !== place) : [...list, place]));

  const request = [
    "Hi Myles, I’d like a quote for a trip.",
    `Places: ${places.length ? places.join(", ") : "not sure yet, please suggest some"}`,
    `When: ${month}`,
    `Travellers: ${people}`,
  ].join("\n");
  const { credit } = PHOTOS.sunset;

  return (
    <motion.div
      initial={false}
      animate={shown ? "shown" : "hidden"}
      variants={deck}
      inert={!shown}
      className="pointer-events-none absolute inset-0 z-50 text-dusk"
    >
      <div className="absolute inset-x-5 top-[12svh] md:inset-x-auto md:bottom-[9svh] md:left-10 md:top-auto md:w-[min(38rem,46vw)]">
        <motion.p variants={lift} className="flex items-center gap-2 text-[11px] font-medium uppercase tracking-[0.18em] text-ember">
          <span className="size-1.5 rounded-full bg-ember" />
          Your turn
        </motion.p>
        <motion.h2
          variants={lift}
          className="mt-4 text-balance font-display text-[clamp(2.2rem,4.6vw,4.4rem)] leading-[0.95] tracking-[-0.02em] [font-variation-settings:'SOFT'_40] [text-shadow:0_2px_30px_rgba(0,0,0,0.4)]"
        >
          That was our road. <em>Now plan yours.</em>
        </motion.h2>
        <motion.p variants={lift} className="mt-5 hidden max-w-md text-pretty text-[1.02rem]/relaxed text-dusk/85 md:block">
          Pick the places, roughly when, and how many of you. We’ll come back with a plan and a clear quote, private or group.
        </motion.p>
        <motion.ul variants={lift} className="mt-6 hidden flex-wrap gap-x-5 gap-y-2 text-sm text-dusk/80 md:flex">
          {["Support 24/7", "Driver-guides who know the roads", "Clean, insured vehicles"].map((point) => (
            <li key={point} className="flex items-center gap-2">
              <span className="size-1 rounded-full bg-sage" />
              {point}
            </li>
          ))}
        </motion.ul>
        <motion.div variants={lift} className="pointer-events-auto mt-7 hidden md:block">
          <Link href="/contact" className="group inline-flex items-center gap-2 border-b border-dusk/40 pb-1 text-sm font-medium transition-colors hover:border-dusk">
            Prefer the full enquiry form?
            <span aria-hidden className="transition-transform group-hover:translate-x-1">
              →
            </span>
          </Link>
        </motion.div>
      </div>

      <motion.div
        variants={pop}
        className="pointer-events-auto absolute inset-x-5 bottom-5 origin-bottom rounded-3xl bg-black/40 p-5 shadow-[0_30px_80px_-30px_rgba(0,0,0,0.8)] ring-1 ring-white/15 backdrop-blur-xl md:inset-x-auto md:bottom-auto md:right-10 md:top-[16svh] md:w-[min(25rem,40vw)] md:origin-top-right md:p-6"
      >
        <h3 id="quick-quote" className="font-display text-[1.55rem] leading-tight">
          Where do you want to wake up?
        </h3>
        <p className="mt-1 text-xs text-dusk/65">Tap a few. We’ll quote the lot.</p>

        <div role="group" aria-labelledby="quick-quote" className="mt-4 flex flex-wrap gap-1.5">
          {QUOTE_PLACES.map((place) => {
            const on = places.includes(place);
            return (
              <button
                key={place}
                type="button"
                aria-pressed={on}
                onClick={() => toggle(place)}
                className={`rounded-full px-3 py-1.5 text-xs font-medium ring-1 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sage ${
                  on ? "bg-dusk text-ink ring-dusk" : "bg-white/5 text-dusk/85 ring-white/25 hover:bg-white/12 hover:ring-white/45"
                }`}
              >
                {on && <span aria-hidden>✓ </span>}
                {place}
              </button>
            );
          })}
        </div>

        <div className="mt-4 grid grid-cols-[minmax(0,1fr)_auto] gap-3">
          <label className={quoteLabel}>
            When
            <span className="relative mt-1.5 block">
              <select
                value={month}
                onChange={(e) => setMonth(e.target.value)}
                className="w-full appearance-none rounded-xl bg-white/8 py-2.5 pl-3 pr-8 text-sm font-normal normal-case tracking-normal text-dusk ring-1 ring-white/20 outline-none focus:ring-2 focus:ring-sage"
              >
                {QUOTE_MONTHS.map((m) => (
                  <option key={m} className="bg-thicket">
                    {m}
                  </option>
                ))}
              </select>
              <span aria-hidden className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-dusk/60">
                ▾
              </span>
            </span>
          </label>
          <div>
            <span id="travellers" className={quoteLabel}>
              Travellers
            </span>
            <div role="group" aria-labelledby="travellers" className="mt-1.5 flex items-center rounded-xl bg-white/8 ring-1 ring-white/20">
              <button
                type="button"
                aria-label="One fewer traveller"
                onClick={() => setPeople((n) => Math.max(1, n - 1))}
                className="grid size-10 place-items-center rounded-l-xl text-lg transition-colors hover:bg-white/10"
              >
                −
              </button>
              <output aria-live="polite" className="w-7 text-center text-sm tabular-nums">
                {people}
              </output>
              <button
                type="button"
                aria-label="One more traveller"
                onClick={() => setPeople((n) => Math.min(60, n + 1))}
                className="grid size-10 place-items-center rounded-r-xl text-lg transition-colors hover:bg-white/10"
              >
                +
              </button>
            </div>
          </div>
        </div>

        <a
          href={whatsapp(request)}
          target="_blank"
          rel="noopener noreferrer"
          className="group mt-5 flex items-center justify-center gap-2.5 rounded-full bg-[#25d366] px-5 py-3.5 text-sm font-semibold text-[#052e16] transition-colors hover:bg-[#4ae085] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-dusk"
        >
          <svg viewBox="0 0 24 24" aria-hidden className="w-[18px]" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round">
            <path d="M4.5 19.5 5.6 16A7.8 7.8 0 1 1 8.4 18.6z" />
            <path d="M9.3 9.2c.2 1.9 1.6 3.4 3.5 4.1l.9-.9 1.6.7v1.2c-3 .3-6.6-2.9-6.9-6l1.3-.1.6 1z" strokeWidth="1.2" />
          </svg>
          Get my quote on WhatsApp
          <span aria-hidden className="transition-transform group-hover:translate-x-0.5">
            →
          </span>
        </a>
        <p className="mt-3 flex flex-wrap items-center justify-center gap-x-3 gap-y-1 text-xs text-dusk/70">
          <a href={mailto("Trip quote request", request)} className="underline-offset-2 hover:text-dusk hover:underline">
            Email it instead
          </a>
          <span aria-hidden className="text-dusk/30">
            ·
          </span>
          <a href={CONTACT.tel} className="tabular-nums underline-offset-2 hover:text-dusk hover:underline">
            Call {CONTACT.phone}
          </a>
        </p>
        <a
          href={credit.source}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-4 block text-right text-[10px] text-dusk/45 hover:text-dusk/80 hover:underline"
        >
          Photo: {credit.author} · {credit.license}
        </a>
      </motion.div>
    </motion.div>
  );
}

function RouteBar({
  progress,
  leg,
  photo,
  idle,
  gone,
}: {
  progress: MotionValue<number>;
  leg: StopKey;
  photo: PhotoKey;
  idle: boolean;
  gone: boolean;
}) {
  const km = useTransform(progress, ARRIVALS, STOPS.map((s) => s.km));
  const share = useTransform(km, (v) => v / ROUTE_KM);
  const marker = useTransform(share, (s) => `${((s - 1) * 100).toFixed(2)}%`);
  const odometer = useTransform(km, (v) => Math.round(v).toLocaleString("en-US"));
  const stop = STOPS.find((s) => s.key === leg) ?? STOPS[0];
  const { credit }: Photo = PHOTOS[photo];
  const creditLine = (
    <a
      href={credit.source}
      target="_blank"
      rel="noopener noreferrer"
      className="truncate text-[10px] text-dusk/65 underline-offset-2 hover:text-dusk hover:underline"
    >
      Photo: {credit.author} · {credit.license}
      {credit.edited ? ` · ${credit.edited}` : ""}
    </a>
  );

  return (
    // steps aside for the finale, which carries the sunset's credit itself
    <div
      inert={gone}
      className={`absolute inset-x-5 bottom-5 z-50 text-dusk transition-opacity duration-500 md:inset-x-10 md:bottom-7 ${gone ? "opacity-0" : "opacity-100"}`}
    >
      {/* phones: the credit gets its own line so the route keeps the full width */}
      <div className="mb-2 flex justify-end sm:hidden">{creditLine}</div>
      <div className="flex items-end gap-3">
        <div className="w-full rounded-2xl bg-black/35 px-4 pb-3.5 pt-2.5 ring-1 ring-white/10 backdrop-blur-md sm:max-w-116">
          <div className="relative h-4 text-[10px] font-medium uppercase tracking-[0.16em]">
            {/* phones get the current stop only; there isn't room for five labels */}
            <span className="sm:hidden">
              {stop.place} · <motion.span className="tabular-nums">{odometer}</motion.span> km
            </span>
            {STOPS.map((s, i) => (
              <span
                key={s.key}
                className={`absolute hidden whitespace-nowrap transition-opacity duration-500 sm:block ${s.key === leg ? "opacity-100" : "opacity-55"} ${i === 0 ? "" : i === STOPS.length - 1 ? "-translate-x-full" : "-translate-x-1/2"}`}
                style={{ left: `${(s.km / ROUTE_KM) * 100}%` }}
              >
                {s.name}
              </span>
            ))}
          </div>
          <div className="relative mt-2.5 h-0.5 rounded-full bg-current/20">
            <motion.div style={{ scaleX: share }} className="absolute inset-0 origin-left rounded-full bg-current" />
            {STOPS.slice(1, -1).map((s) => (
              <span key={s.key} className="absolute top-1/2 size-1.5 -translate-1/2 rounded-full bg-current" style={{ left: `${(s.km / ROUTE_KM) * 100}%` }} />
            ))}
            <motion.div style={{ x: marker }} className="absolute inset-0">
              <span className="absolute right-0 top-1/2 grid size-5 -translate-y-1/2 translate-x-1/2 place-items-center rounded-full bg-ember text-ink shadow-[0_2px_8px_rgba(0,0,0,0.25)]">
                <svg viewBox="0 0 16 10" aria-hidden className="w-3">
                  <path d="M1 1.5h9v5.5H1zM10 3.5h3l2 2V7h-5z" fill="currentColor" />
                  <circle cx="4" cy="8" r="1.6" fill="currentColor" />
                  <circle cx="12" cy="8" r="1.6" fill="currentColor" />
                </svg>
              </span>
            </motion.div>
          </div>
        </div>

        <p
          aria-hidden
          className={`mb-3 ml-3 hidden items-center gap-2.5 text-xs font-medium text-dusk/80 transition-opacity duration-500 md:flex ${idle ? "opacity-100" : "opacity-0"}`}
        >
          <span className="h-7 w-px animate-nudge bg-dusk/50 motion-reduce:animate-none" />
          Scroll to set off
        </p>

        <div className="ml-auto hidden shrink-0 flex-col items-end gap-2 sm:flex">
          {creditLine}
          <p className="rounded-2xl bg-black/35 px-4 py-2.5 text-right ring-1 ring-white/10 backdrop-blur-md">
            <span className="block text-[10px] font-medium uppercase tracking-[0.16em] opacity-70">
              {stop.place} · {stop.note}
            </span>
            <span className="mt-0.5 block font-mono text-sm tabular-nums">
              <motion.span>{odometer}</motion.span> km · day {stop.day}
            </span>
          </p>
        </div>
      </div>
    </div>
  );
}
