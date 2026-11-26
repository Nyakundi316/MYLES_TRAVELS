"use client";

import { Fragment, useRef, useState, type ChangeEvent, type FormEvent, type ReactNode } from "react";
import Image from "next/image";
import { AnimatePresence, MotionConfig, motion, useInView } from "motion/react";
import { FLEET, VEHICLE_GROUPS, kes, quote, whatsapp, type Vehicle } from "../../site";
import BookingSheet, { DrivingToggle, daysLabel, hireDays, shortDate, type Trip } from "./booking-sheet";
import { FLEET_PHOTOS } from "./fleet-photos";

const GROUPS = [["all", "All"], ...VEHICLE_GROUPS] as const;
type Group = (typeof GROUPS)[number][0];

// Drawn on the same 24 grid and 1.5 stroke as the rest of the site's line icons.
const GLYPHS = {
  seats: (
    <>
      <circle cx="9" cy="8" r="3" />
      <path d="M3.5 19.5c.5-3.2 2.7-5 5.5-5s5 1.8 5.5 5M15.6 5.4a3 3 0 0 1 0 5.2M17.6 14.8c1.6.7 2.6 2.3 2.9 4.7" />
    </>
  ),
  bags: (
    <>
      <rect x="4.5" y="7.5" width="15" height="12" rx="2" />
      <path d="M9 7.5V5.5A1.5 1.5 0 0 1 10.5 4h3A1.5 1.5 0 0 1 15 5.5v2M9.5 11v5M14.5 11v5" />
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

function Spec({ glyph, children }: { glyph: keyof typeof GLYPHS; children: ReactNode }) {
  return (
    <li className="inline-flex items-center gap-1.5 rounded-full bg-[#f4efe6] px-2.5 py-1.5">
      <Glyph name={glyph} className="w-3.5 text-canopy" />
      {children}
    </li>
  );
}

// With dates in the bar the card prices the whole trip; without them it shows the day rate and how
// low it goes, so the per-day pricing reads before anyone has picked a date.
function VehicleCard({ car, days, withDriver, onReserve }: { car: Vehicle; days: number | null; withDriver: boolean; onReserve: () => void }) {
  const photo = FLEET_PHOTOS[car.slug];
  const trip = days ? quote(car, days, withDriver) : null;
  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-[1.75rem] bg-white ring-1 ring-bark/10 transition-shadow duration-500 hover:shadow-[0_28px_60px_-32px_rgba(62,36,20,0.5)]">
      <div className="relative aspect-[3/2] overflow-hidden bg-[#efe8dc]">
        <Image
          src={photo.src}
          alt={photo.alt}
          fill
          sizes="(min-width: 1024px) 26rem, (min-width: 640px) 50vw, 100vw"
          placeholder="blur"
          className="object-cover transition-transform duration-[1200ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.045]"
        />
        <span className="absolute left-3.5 top-3.5 rounded-full bg-black/35 px-3 py-1.5 text-[10px] font-semibold uppercase tracking-[0.16em] text-dusk ring-1 ring-white/20 backdrop-blur-md">
          {car.kind}
        </span>
        <a
          href={photo.credit.source}
          target="_blank"
          rel="noopener noreferrer"
          className="absolute bottom-2 right-3 text-[10px] text-white/80 [text-shadow:0_1px_3px_rgba(0,0,0,0.75)] hover:text-white hover:underline"
        >
          Photo: {photo.credit.author} · {photo.credit.license}
        </a>
      </div>

      <div className="flex flex-1 flex-col px-5 pb-5 pt-4 sm:px-6 sm:pb-6">
        <h3 className="font-display text-[1.6rem] leading-tight tracking-[-0.01em]">{car.model}</h3>
        <p className="mt-1 text-pretty text-sm text-bark/60">{car.goodFor}</p>

        <ul aria-label="What it comes with" className="mb-5 mt-4 flex flex-wrap gap-1.5 text-[13px] text-bark/75">
          <Spec glyph="seats">{car.seats} + driver</Spec>
          {!!car.bags && <Spec glyph="bags">{car.bags === 1 ? "1 bag" : `${car.bags} bags`}</Spec>}
          <Spec glyph="gearbox">{car.gearbox}</Spec>
          <Spec glyph="fuel">{car.fuel}</Spec>
          {car.fourByFour && <Spec glyph="terrain">4x4</Spec>}
          {car.driverOnly && <li className="rounded-full bg-ember/20 px-2.5 py-1.5 text-bark">Comes with a driver</li>}
        </ul>

        <div className="mt-auto flex items-end justify-between gap-4 border-t border-bark/10 pt-4">
          {trip && days ? (
            <p className="leading-tight">
              <span className="block text-[11px] text-bark/50">
                {daysLabel(days)} at {kes(trip.rate)}
                {trip.driver > 0 && " + driver"}
              </span>
              {/* re-keyed so a new total lands with a small lift when the dates or driving change */}
              <motion.span key={trip.total} initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} className="block font-display text-2xl tabular-nums">
                {kes(trip.total)}
              </motion.span>
              {trip.saved > 0 && (
                <span className="block text-[11px] text-canopy">
                  {trip.band === "week" ? "Weekly" : "Monthly"} rate, {kes(trip.saved)} off
                </span>
              )}
            </p>
          ) : (
            <p className="leading-tight">
              <span className="block text-[11px] uppercase tracking-[0.14em] text-bark/45">Per day</span>
              <span className="block font-display text-2xl tabular-nums">{kes(car.rates.day)}</span>
              <span className="block text-[11px] text-bark/50">{kes(car.rates.month)} a day for 30+ days</span>
            </p>
          )}
          <button
            type="button"
            onClick={onReserve}
            aria-label={`Reserve the ${car.model}`}
            className="group/reserve inline-flex shrink-0 items-center gap-2 rounded-full bg-canopy py-2 pl-4 pr-2 text-sm font-semibold text-shell transition-colors hover:bg-thicket focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-canopy"
          >
            Reserve
            <span aria-hidden className="grid size-7 place-items-center rounded-full bg-shell/15 transition-transform duration-300 group-hover/reserve:translate-x-0.5">
              →
            </span>
          </button>
        </div>
      </div>
    </article>
  );
}

// The search bar up top, the fleet under it, and the booking sheet that opens from any card. They
// share one trip, so dates typed in the bar are already filled in when a car is reserved.
export default function HireDesk() {
  const [trip, setTrip] = useState<Trip>({ place: "", from: "", until: "", driving: "Self-drive" });
  const [searched, setSearched] = useState(false);
  const [group, setGroup] = useState<Group>("all");
  const [picked, setPicked] = useState<Vehicle | null>(null);
  // `animate` rather than whileInView: cards that come back after a filter change pick the state up
  // from the list, so they fade in too instead of staying invisible.
  const grid = useRef<HTMLUListElement>(null);
  const gridSeen = useInView(grid, { once: true, amount: 0.1 });

  const shown = group === "all" ? FLEET : FLEET.filter((car) => car.group === group);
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
        <div className="flex flex-wrap items-end justify-between gap-x-10 gap-y-6">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-canopy">The fleet</p>
            <h2 id="fleet-title" className="mt-4 text-balance font-display text-[clamp(2rem,4vw,3.2rem)] leading-[1.02] tracking-[-0.02em]">
              {FLEET.length} vehicles, <em className="text-canopy">one for every road.</em>
            </h2>
            <p className="mt-4 max-w-md text-pretty text-bark/65">
              Priced by the day, for less a day from a week and less again from a month. Put your dates in the bar above to see what your trip comes to.
            </p>
          </div>
          <div role="group" aria-label="Vehicle type" className="flex flex-wrap gap-2">
            {GROUPS.map(([key, name]) => {
              const on = group === key;
              const count = key === "all" ? FLEET.length : FLEET.filter((car) => car.group === key).length;
              return (
                <button
                  key={key}
                  type="button"
                  aria-pressed={on}
                  onClick={() => setGroup(key)}
                  className={`rounded-full px-4 py-2 text-sm transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-canopy ${
                    on ? "bg-bark text-shell" : "bg-white text-bark/70 ring-1 ring-bark/15 hover:text-bark hover:ring-bark/35"
                  }`}
                >
                  {name}
                  <span className={`ml-1.5 tabular-nums ${on ? "text-shell/55" : "text-bark/40"}`}>{count}</span>
                </button>
              );
            })}
          </div>
        </div>

        <div role="status">
          {searched && (
            <p className="mt-7 inline-flex flex-wrap items-center gap-x-2 gap-y-1 rounded-full bg-canopy/10 px-4 py-2 text-sm text-canopy">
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

        <motion.ul
          ref={grid}
          initial="off"
          animate={gridSeen ? "on" : "off"}
          variants={{ off: {}, on: { transition: { staggerChildren: 0.08 } } }}
          className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3"
        >
          <AnimatePresence mode="popLayout">
            {shown.map((car) => (
              <motion.li
                key={car.slug}
                layout
                variants={{ off: { opacity: 0, y: 32 }, on: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] } } }}
                exit={{ opacity: 0, scale: 0.95, transition: { duration: 0.2 } }}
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
