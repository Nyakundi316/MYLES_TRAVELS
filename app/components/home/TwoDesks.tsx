import Link from "next/link";
import * as motion from "motion/react-client";
import { getFleet } from "../../fleet";
import { VEHICLE_GROUPS, kes } from "../../site";

// Two kinds of visitor land on the home page: people planning a trip, and people who only need a
// vehicle. Same company, two desks, so each gets its own half instead of sharing one list.
const TRIP_DESK = [
  "Tour packages, at home and across the border",
  "Private and small-group safaris",
  "Airport transfers and chauffeurs",
  "Corporate and executive travel",
  "Hotel bookings and straight travel advice",
];

// The panels sit in the site's 80rem column; a spread shadow, clipped to the outer side only,
// carries each colour out to its edge of the screen without a scrollbar or a seam.
const bleedLeft = "lg:[box-shadow:0_0_0_100vmax_var(--color-thicket)] lg:[clip-path:inset(0_0_0_-100vmax)]";
const bleedRight = "lg:[box-shadow:0_0_0_100vmax_var(--color-sage)] lg:[clip-path:inset(0_-100vmax_0_0)]";

export default async function TwoDesks() {
  const fleet = await getFleet();
  return (
    <section aria-label="Tours or car hire" className="overflow-x-clip">
      <div className="mx-auto grid max-w-7xl lg:grid-cols-12">
        <div className={`bg-thicket px-5 pb-20 pt-24 text-dusk md:px-10 lg:col-span-7 lg:py-28 lg:pr-16 ${bleedLeft}`}>
          <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-sage">Tours &amp; safaris</p>
          <h2 className="mt-5 max-w-xl text-balance font-display text-[clamp(2rem,3.6vw,3.2rem)] leading-[1.02] tracking-[-0.02em]">
            From the arrivals hall to the last game drive, <em className="text-sage">one call.</em>
          </h2>
          <p className="mt-5 max-w-md text-dusk/65">The flight pickup, the safari, the hotel either side. Book one piece or hand us the whole trip.</p>

          <ol className="mt-10 grid max-w-2xl gap-x-10 sm:grid-cols-2">
            {TRIP_DESK.map((line, i) => (
              <li key={line} className="flex gap-4 border-t border-white/12 py-4 text-dusk/85">
                <span className="pt-0.5 font-mono text-xs tabular-nums text-sage/70">{String(i + 1).padStart(2, "0")}</span>
                {line}
              </li>
            ))}
          </ol>

          <div className="mt-10 flex flex-wrap items-center gap-x-7 gap-y-4">
            <Link
              href="/contact"
              className="rounded-full bg-dusk px-5 py-3 text-sm font-medium text-ink transition-colors hover:bg-ember focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-dusk"
            >
              Plan a trip
            </Link>
            <Link
              href="/services"
              className="group inline-flex items-center gap-2 border-b border-sage/50 pb-1 text-sm font-medium text-sage transition-colors hover:border-sage"
            >
              Every service
              <span aria-hidden className="transition-transform group-hover:translate-x-1">
                →
              </span>
            </Link>
          </div>
        </div>

        <div className={`bg-sage px-5 py-20 text-thicket md:px-10 lg:col-span-5 lg:py-28 lg:pl-12 ${bleedRight}`}>
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.35 }}
            transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          >
            <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-canopy">Car hire</p>
            <h2 className="mt-5 text-balance font-display text-[clamp(2rem,3.6vw,3.2rem)] leading-[1.02] tracking-[-0.02em]">Or just take the keys.</h2>
            <p className="mt-4 max-w-sm text-thicket/75">Self-drive or with a driver, by the day, the week or the month.</p>

            {/* the fleet by type rather than car by car, so the list holds its size as vehicles are added */}
            <ul className="mt-8 border-t border-thicket/15">
              {VEHICLE_GROUPS.map(([group, name]) => {
                const cars = fleet.filter((car) => car.group === group);
                if (!cars.length) return null;
                return (
                  <li key={group} className="border-b border-thicket/15 py-4">
                    <p className="flex items-baseline justify-between gap-4">
                      <span className="font-display text-[1.3rem] leading-snug">{name}</span>
                      <span className="shrink-0 text-sm tabular-nums">
                        <span className="text-thicket/60">from </span>
                        {kes(Math.min(...cars.map((car) => car.rates.day)))}
                        <span className="text-thicket/60">/day</span>
                      </span>
                    </p>
                    <p className="mt-1 text-pretty text-sm text-thicket/65">{cars.map((car) => car.model.replace(/^(Toyota|Nissan|Mercedes-Benz|Mazda|Lexus|BMW) /, "")).join(", ")}</p>
                  </li>
                );
              })}
            </ul>

            <Link
              href="/car-hire"
              className="group mt-9 inline-flex items-center gap-2 rounded-full bg-thicket px-5 py-3 text-sm font-medium text-dusk transition-colors hover:bg-canopy focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-thicket"
            >
              Open car hire
              <span aria-hidden className="transition-transform group-hover:translate-x-1">
                →
              </span>
            </Link>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
