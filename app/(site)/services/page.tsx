import type { Metadata } from "next";
import Link from "next/link";
import * as motion from "motion/react-client";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Domestic and international tour packages, private and group safaris, airport transfers, corporate travel management, hotel reservations and travel consultancy.",
};

// Vehicle hire, safari vehicles and event rentals live on /car-hire.
const SERVICES: { title: string; line: string; chips?: string[] }[] = [
  { title: "Tour packages", line: "Domestic and international. Beach, bush, lakes and mountains, or a city break across the border." },
  {
    title: "Private & group safaris",
    line: "Your own vehicle and driver-guide, or share the drive with a small group.",
    chips: ["Maasai Mara", "Mount Kenya", "Tsavo", "Chalbi"],
  },
  { title: "Airport transfers & chauffeurs", line: "Meet-and-greet at arrivals, hotel runs, and a driver for the day when you need one." },
  { title: "Corporate & executive travel", line: "Executive cars, staff transport, and travel managed end to end for teams on the move." },
  { title: "Hotel reservations & travel advice", line: "Lodges, camps and city hotels booked, plus straight answers on routes, seasons and parks." },
];

export default function ServicesPage() {
  return (
    <section className="flex-1 bg-[radial-gradient(ellipse_at_18%_12%,var(--color-canopy),var(--color-thicket)_58%,#081408)] text-dusk">
      <div className="mx-auto grid max-w-7xl gap-y-14 px-5 pb-24 pt-16 md:grid-cols-12 md:gap-x-10 md:px-10 md:pb-32 md:pt-24">
        <div className="md:col-span-4">
          <div className="md:sticky md:top-28">
            <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-sage">What we do</p>
            <h1 className="mt-5 text-balance font-display text-[clamp(2.2rem,4vw,3.6rem)] leading-[1] tracking-[-0.02em]">
              Tours, safaris, and everything around them.
            </h1>
            <p className="mt-6 max-w-sm text-dusk/70">
              One call covers the flight pickup, the safari and the hotel. Mix and match, or let us plan the lot.
            </p>
            <Link
              href="/contact"
              className="group mt-8 inline-flex items-center gap-2 border-b border-sage/50 pb-1 text-sm font-medium text-sage hover:border-sage"
            >
              Ask about a trip
              <span aria-hidden className="transition-transform group-hover:translate-x-1">→</span>
            </Link>
          </div>
        </div>

        <div className="md:col-span-7 md:col-start-6">
          <motion.ol
            initial="off"
            animate="on"
            variants={{ off: {}, on: { transition: { staggerChildren: 0.07, delayChildren: 0.15 } } }}
          >
            {SERVICES.map((service, i) => (
              <motion.li
                key={service.title}
                variants={{ off: { opacity: 0, x: 32 }, on: { opacity: 1, x: 0 } }}
                transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                className="group grid grid-cols-[2.5rem_1fr] gap-x-4 border-t border-white/12 py-6 last:border-b md:grid-cols-[3.5rem_1fr] md:py-7"
              >
                <span className="pt-1.5 font-mono text-xs tabular-nums text-sage/70">{String(i + 1).padStart(2, "0")}</span>
                <div>
                  <h2 className="font-display text-[1.45rem] leading-tight transition-colors group-hover:text-sage md:text-[1.7rem]">
                    {service.title}
                  </h2>
                  <p className="mt-2 max-w-lg text-[0.95rem]/relaxed text-dusk/65">{service.line}</p>
                  {service.chips && (
                    <ul className="mt-4 flex flex-wrap gap-2">
                      {service.chips.map((chip) => (
                        <li key={chip} className="rounded-full bg-white/8 px-3 py-1 text-xs text-dusk/85 ring-1 ring-white/15">
                          {chip}
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              </motion.li>
            ))}
          </motion.ol>

          <div className="mt-12 flex flex-col gap-5 rounded-3xl bg-sage p-7 text-thicket sm:flex-row sm:items-center sm:justify-between md:p-8">
            <div>
              <h2 className="font-display text-2xl leading-tight">Just need a vehicle?</h2>
              <p className="mt-1.5 text-sm text-thicket/75">Self-drive or with a driver, from a Sylphy to a 4x4 or a Coaster. Car hire has its own desk.</p>
            </div>
            <Link
              href="/car-hire"
              className="shrink-0 self-start rounded-full bg-thicket px-5 py-3 text-sm font-medium text-dusk transition-colors hover:bg-canopy sm:self-auto"
            >
              Open car hire →
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
