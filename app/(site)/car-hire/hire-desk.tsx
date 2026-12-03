"use client";

import Image from "next/image";
import { Fragment, useRef, useState, type ChangeEvent, type FormEvent } from "react";
import { AnimatePresence, MotionConfig, motion, useInView } from "motion/react";
import { VEHICLE_GROUPS, kes, quote, whatsapp, type Vehicle } from "../../site";
import BookingSheet, { DrivingToggle, daysLabel, hireDays, shortDate, type Trip } from "./booking-sheet";

type Group = "all" | (typeof VEHICLE_GROUPS)[number][0];

// Drawn on the same 24 grid and 1.5 stroke as the rest of the site's line icons.
const GLYPHS = {
  seats: (
    <>
      <circle cx="9" cy="8" r="3" />
      <path d="M3.5 19.5c.5-3.2 2.7-5 5.5-5s5 1.8 5.5 5M15.6 5.4a3 3 0 0 1 0 5.2M17.6 14.8c1.6.7 2.6 2.3 2.9 4.7" />
    </>
  ),
  gearbox: <path d="M6 4.5v15M12 4.5v15M18 4.5V12H6" />,
  fuel: (
    <>
      <path d="M5.5 20.5V5A1.5 1.5 0 0 1 7 3.5h6A1.5 1.5 0 0 1 14.5 5v15.5M4 20.5h12M14.5 10H16a1.5 1.5 0 0 1 1.5 1.5v4.3a1.2 1.2 0 0 0 2.5 0V8.5L17.5 6" />
      <path d="M8 7h4v3.5H8z" />
    </>
  ),
  terrain: <path d="M2.5 18.5 8.5 9l4 6 2.5-3.5 6.5 7z" />,
  pin: (
    <>
      <path d="M12 20.5s-6.5-5.4-6.5-10.6a6.5 6.5 0 0 1 13 0c0 5.2-6.5 10.6-6.5 10.6z" />
      <circle cx="12" cy="9.9" r="2.3" />
    </>
  ),
  calendar: (
    <>
      <rect x="3.5" y="5" width="17" height="15.5" rx="2.5" />
      <path d="M3.5 10h17M8 3v4M16 3v4" />
    </>
  ),
};

function Glyph({ name, className = "w-4" }: { name: keyof typeof GLYPHS; className?: string }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden className={className} fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      {GLYPHS[name]}
    </svg>
  );
}

// Small enough for two across a phone, three on a tablet and four on a laptop, so it carries the
// cover photo and the few facts people compare on; the rest of the photos are in the booking sheet
// it opens. The arrow button stretches over the whole card, so a tap anywhere reserves. With dates
// in the bar it prices the trip; without them, the day rate and how low it goes.
function VehicleCard({ car, days, withDriver, onReserve }: { car: Vehicle; days: number | null; withDriver: boolean; onReserve: () => void }) {
  const trip = days ? quote(car, days, withDriver) : null;
  const cover = car.photos[0];
  return (
    <article className="group relative flex h-full flex-col overflow-hidden rounded-[1.25rem] bg-white ring-1 ring-bark/10 transition-shadow duration-500 hover:shadow-[0_24px_50px_-30px_rgba(62,36,20,0.55)] has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-canopy">
      <div className="relative aspect-[3/2] overflow-hidden bg-[#efe8dc]">
        {cover ? (
          <Image
            src={cover.src}
            alt={cover.alt}
            fill
            sizes="(min-width: 1280px) 18rem, (min-width: 768px) 30vw, 50vw"
            quality={85}
            placeholder={cover.blur ? "blur" : "empty"}
            blurDataURL={cover.blur}
            className="object-cover transition-transform duration-[1200ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.045]"
          />
        ) : (
          <p className="absolute inset-0 grid place-items-center text-xs text-bark/40">Photos on the way</p>
        )}

        {(car.fourByFour || car.driverOnly) && (
          <p className="pointer-events-none absolute left-2 top-2 flex gap-1 text-[10px] font-semibold text-bark">
            {car.fourByFour && (
              <span className="inline-flex items-center gap-1 rounded-md bg-white/90 px-1.5 py-0.5 backdrop-blur-sm">
                <Glyph name="terrain" className="w-3 text-canopy" />
                4x4
              </span>
            )}
            {car.driverOnly && <span className="rounded-md bg-ember px-1.5 py-0.5">Driver included</span>}
          </p>
        )}
        {car.photos.length > 1 && (
          <span className="pointer-events-none absolute right-2 top-2 rounded-md bg-black/40 px-1.5 py-0.5 text-[10px] tabular-nums text-white backdrop-blur-sm">
            {car.photos.length} photos
          </span>
        )}
        {/* above the stretched button, so the credit stays a link of its own */}
        {cover?.credit && (
          <a
            href={cover.credit.source}
            target="_blank"
            rel="noopener noreferrer"
            className="absolute bottom-1.5 right-2 z-10 max-w-[85%] text-right text-[9px] leading-tight text-white/80 [text-shadow:0_1px_3px_rgba(0,0,0,0.75)] hover:text-white hover:underline"
          >
            Photo: {cover.credit.author} · {cover.credit.license}
          </a>
        )}
      </div>

      <div className="flex flex-1 flex-col px-3.5 pb-3.5 pt-3 sm:px-4 sm:pb-4">
        {/* non-breaking hyphens, so a narrow card wraps "Mercedes-Benz C-Class" at a space and not at "Mercedes-" */}
        <h3 className="text-balance font-display text-[1.05rem] leading-tight tracking-[-0.01em] sm:text-[1.2rem]">{car.model.replaceAll("-", "‑")}</h3>
        <p className="mt-0.5 truncate text-xs text-bark/55">{car.kind}</p>

        <ul aria-label="What it comes with" className="mt-2.5 flex flex-wrap gap-x-3 gap-y-1 text-xs text-bark/75">
          <li className="inline-flex items-center gap-1">
            <Glyph name="seats" className="w-3.5 text-canopy" />
            {car.seats} + driver
          </li>
          <li className="inline-flex items-center gap-1">
            <Glyph name="gearbox" className="w-3.5 text-canopy" />
            {car.gearbox === "Automatic" ? "Auto" : car.gearbox}
          </li>
          <li className="inline-flex items-center gap-1">
            <Glyph name="fuel" className="w-3.5 text-canopy" />
            {car.fuel}
          </li>
        </ul>

        <div className="mt-auto pt-3.5">
          <div className="flex items-end justify-between gap-2 border-t border-bark/10 pt-3">
            {trip && days ? (
              <p className="min-w-0 leading-tight">
                <span className="block text-[11px] text-bark/50">
                  {daysLabel(days)}
                  {trip.driver > 0 && " + driver"}
                </span>
                {/* re-keyed so a new total lands with a small lift when the dates or driving change */}
                <motion.span
                  key={trip.total}
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="block whitespace-nowrap font-display text-[1.15rem] tabular-nums sm:text-[1.3rem]"
                >
                  {kes(trip.total)}
                </motion.span>
                {trip.saved > 0 && (
                  <span className="block text-[11px] text-canopy">
                    {trip.band === "week" ? "Weekly" : "Monthly"} rate, {kes(trip.saved)} off
                  </span>
                )}
              </p>
            ) : (
              <p className="min-w-0 leading-tight">
                <span className="whitespace-nowrap">
                  <span className="font-display text-[1.15rem] tabular-nums sm:text-[1.3rem]">{kes(car.rates.day)}</span>
                  <span className="text-xs text-bark/50">/day</span>
                </span>
                <span className="block text-[11px] text-bark/50">{kes(car.rates.month)} at 30+ days</span>
              </p>
            )}
            {/* on phones the circle gives its room to the price; the button still covers the card */}
            <button
              type="button"
              onClick={onReserve}
              aria-label={`Reserve the ${car.model}`}
              className="grid shrink-0 place-items-center rounded-full text-canopy transition-colors duration-300 after:absolute after:inset-0 focus-visible:outline-none sm:size-8 sm:bg-canopy/10 sm:group-hover:bg-canopy sm:group-hover:text-shell"
            >
              <span aria-hidden className="hidden transition-transform duration-300 group-hover:translate-x-0.5 sm:inline">
                →
              </span>
            </button>
          </div>
        </div>
      </div>
    </article>
  );
}

// The search bar up top, the fleet under it, and the booking sheet that opens from any card. They
// share one trip, so dates typed in the bar are already filled in when a car is reserved.
export default function HireDesk({ fleet }: { fleet: Vehicle[] }) {
  const [trip, setTrip] = useState<Trip>({ place: "", from: "", until: "", driving: "Self-drive" });
  const [searched, setSearched] = useState(false);
  const [group, setGroup] = useState<Group>("all");
  const [picked, setPicked] = useState<Vehicle | null>(null);
  // `animate` rather than whileInView, so the first deal of cards hangs off one trigger and staggers
  const list = useRef<HTMLUListElement>(null);
  const seen = useInView(list, { once: true, amount: 0.05 });

  // one flat grid, cheapest first as getFleet sorts it; the classes only filter it
  const classes = VEHICLE_GROUPS.map(([key, name, line]) => ({ key, name, line, count: fleet.filter((car) => car.group === key).length })).filter(
    ({ count }) => count > 0,
  );
  const current = classes.find(({ key }) => key === group);
  const shown = current ? fleet.filter((car) => car.group === current.key) : fleet;
  const days = hireDays(trip);
  const withDriver = trip.driving === "With a driver";
  const edit = (key: "place" | "from" | "until") => (event: ChangeEvent<HTMLInputElement>) => setTrip({ ...trip, [key]: event.target.value });

  function search(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSearched(true);
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    document.getElementById("fleet")?.scrollIntoView({ behavior: still ? "auto" : "smooth", block: "start" });
  }

  const cell = "bg-white px-5 py-3.5 transition-colors focus-within:bg-[#fffdf8]";
  const cellLabel = "flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.16em] text-bark/50";
  const input = "mt-1 w-full bg-transparent text-[15px] text-bark outline-none placeholder:text-bark/35";

  return (
    <MotionConfig reducedMotion="user">
      <form onSubmit={search} aria-label="Your trip" className="relative z-10 mx-auto -mt-12 max-w-7xl px-5 md:px-10 lg:-mt-16">
        <div className="grid animate-arrive gap-px overflow-hidden rounded-[1.75rem] bg-[#e8e0d3] shadow-[0_30px_70px_-35px_rgba(62,36,20,0.55)] ring-1 ring-[#e8e0d3] [animation-delay:520ms] motion-reduce:animate-none sm:grid-cols-2 lg:grid-cols-[1.45fr_1fr_1fr_auto_auto]">
          <label className={`${cell} sm:col-span-2 lg:col-span-1`}>
            <span className={cellLabel}>
              <Glyph name="pin" className="w-3.5" />
              Pick-up
            </span>
            <input value={trip.place} onChange={edit("place")} placeholder="JKIA, a hotel, an address…" className={input} />
          </label>
          <label className={cell}>
            <span className={cellLabel}>
              <Glyph name="calendar" className="w-3.5" />
              From
            </span>
            <input type="date" value={trip.from} onChange={edit("from")} className={input} />
          </label>
          <label className={cell}>
            <span className={cellLabel}>
              <Glyph name="calendar" className="w-3.5" />
              Until
            </span>
            <input type="date" min={trip.from || undefined} value={trip.until} onChange={edit("until")} className={input} />
          </label>
          <fieldset className={`${cell} py-3 sm:col-span-2 lg:col-span-1`}>
            <legend className="sr-only">Driving</legend>
            <DrivingToggle value={trip.driving} onChange={(next) => setTrip({ ...trip, driving: next })} className="h-full items-center" />
          </fieldset>
          <div className="bg-white p-2.5 sm:col-span-2 lg:col-span-1">
            <button
              type="submit"
              className="group flex h-full w-full items-center justify-center gap-2 rounded-[1.25rem] bg-canopy px-6 py-3.5 text-sm font-semibold text-shell transition-colors hover:bg-thicket focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-canopy"
            >
              Show cars
              <span aria-hidden className="transition-transform duration-300 group-hover:translate-y-0.5">
                ↓
              </span>
            </button>
          </div>
        </div>
      </form>

      <section id="fleet" aria-labelledby="fleet-title" className="mx-auto max-w-7xl scroll-mt-28 px-5 pt-20 md:px-10 md:pt-24">
        <div className="grid gap-y-5 lg:grid-cols-12 lg:items-end lg:gap-x-10">
          <div className="lg:col-span-7">
            <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-canopy">The fleet</p>
            <h2 id="fleet-title" className="mt-4 text-balance font-display text-[clamp(2rem,4vw,3.2rem)] leading-[1.02] tracking-[-0.02em]">
              {/* each row is a model, with several of most of them on the road, so it counts models */}
              {fleet.length} models, <em className="text-canopy">one for every road.</em>
            </h2>
          </div>
          <p className="max-w-md text-pretty text-bark/65 lg:col-span-4 lg:col-start-9 lg:pb-1.5">
            Priced by the day, for less a day from a week and less again from a month. Put your dates in the bar above to see what your trip comes to.
          </p>
        </div>

        {/* a swipeable strip on phones, where seven pills would wrap into a wall */}
        <div
          role="group"
          aria-label="Vehicle class"
          className="-mx-5 mt-10 flex gap-2 overflow-x-auto px-5 py-1.5 [scrollbar-width:none] md:mx-0 md:flex-wrap md:overflow-visible md:px-0 [&::-webkit-scrollbar]:hidden"
        >
          {[{ key: "all" as const, name: "All", count: fleet.length }, ...classes].map(({ key, name, count }) => {
            const on = group === key;
            return (
              <button
                key={key}
                type="button"
                aria-pressed={on}
                onClick={() => setGroup(key)}
                className={`shrink-0 whitespace-nowrap rounded-full px-4 py-2 text-sm transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-canopy ${
                  on ? "bg-bark text-shell" : "bg-white text-bark/70 ring-1 ring-bark/15 hover:text-bark hover:ring-bark/35"
                }`}
              >
                {name}
                <span className={`ml-1.5 tabular-nums ${on ? "text-shell/55" : "text-bark/40"}`}>{count}</span>
              </button>
            );
          })}
        </div>

        {/* what the picked class is for, which the old per-class headings used to say */}
        <AnimatePresence mode="wait" initial={false}>
          <motion.p
            key={group}
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, transition: { duration: 0.12 } }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="mt-4 max-w-xl text-pretty text-sm text-bark/60"
          >
            {current ? current.line : "Every vehicle, cheapest first. Tap one to see all its photos and reserve it."}
          </motion.p>
        </AnimatePresence>

        <div role="status">
          {searched && (
            <p className="mt-6 inline-flex flex-wrap items-center gap-x-2 gap-y-1 rounded-full bg-canopy/10 px-4 py-2 text-sm text-canopy">
              <Glyph name="calendar" className="mr-0.5 w-4" />
              {[
                trip.from ? `${shortDate(trip.from)} – ${trip.until ? shortDate(trip.until) : "return open"}` : "Dates to follow",
                days ? daysLabel(days) : "",
                trip.driving,
                trip.place,
              ]
                .filter(Boolean)
                .map((part, i) => (
                  <Fragment key={part}>
                    {i > 0 && (
                      <span aria-hidden className="text-canopy/40">
                        ·
                      </span>
                    )}
                    <span>{part}</span>
                  </Fragment>
                ))}
            </p>
          )}
        </div>

        {/* Cards deal in once, staggered, when the grid scrolls into view. After that a class change
            shrinks away the cards that leave and slides the ones that stay into their new places. */}
        <motion.ul
          ref={list}
          initial="off"
          animate={seen ? "on" : "off"}
          variants={{ off: {}, on: { transition: { staggerChildren: 0.05 } } }}
          className="relative mt-7 grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-3 xl:grid-cols-4"
        >
          <AnimatePresence mode="popLayout">
            {shown.map((car) => (
              <motion.li
                key={car.slug}
                layout
                variants={{ off: { opacity: 0, y: 28 }, on: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] } } }}
                exit={{ opacity: 0, scale: 0.94, transition: { duration: 0.18 } }}
                transition={{ layout: { duration: 0.45, ease: [0.22, 1, 0.36, 1] } }}
              >
                <VehicleCard car={car} days={days} withDriver={withDriver} onReserve={() => setPicked(car)} />
              </motion.li>
            ))}
          </AnimatePresence>
        </motion.ul>

        <p className="mt-10 max-w-xl text-pretty text-bark/65">
          Not sure which one fits?{" "}
          <a
            href={whatsapp("Hi Myles, I need a vehicle but I'm not sure which one. There are … of us, heading to …")}
            target="_blank"
            rel="noopener noreferrer"
            className="font-medium text-canopy underline decoration-canopy/30 underline-offset-4 transition-colors hover:decoration-canopy"
          >
            Tell us how many of you and where you’re going
          </a>{" "}
          and we’ll suggest one.
        </p>
      </section>

      <BookingSheet car={picked} trip={trip} onTrip={setTrip} onClose={() => setPicked(null)} />
    </MotionConfig>
  );
}
