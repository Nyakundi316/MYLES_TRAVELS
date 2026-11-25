import type { Metadata } from "next";
import { CONTACT } from "../../site";
import HireDesk from "./hire-desk";

export const metadata: Metadata = {
  title: "Car hire in Nairobi",
  description:
    "Self-drive and chauffeur-driven car hire from Nairobi: Land Cruisers, Prado, HiAce tour vans, Coaster buses, Mercedes C-Class and Nissan Sylphy. Daily, weekly and long-term.",
};

// Straight from the services list in the company profile.
const WAYS_TO_HIRE = [
  ["Self-drive", "Take the keys and go. By the day, the week or the month."],
  ["With a driver", "Chauffeur-driven for airport runs, business days or the whole trip."],
  ["Safari-ready", "Land Cruisers, tour vans, Prado and Coasters kitted for the parks."],
  ["Events & long-term", "Weddings, conferences and launches, or hire that runs for months."],
] as const;

export default function CarHirePage() {
  return (
    <section className="flex-1 bg-[#fbf8f2] text-bark">
      <div className="mx-auto max-w-7xl px-5 pb-24 pt-16 md:px-10 md:pb-32 md:pt-24">
        <div className="grid gap-8 md:grid-cols-12 md:items-end">
          <div className="md:col-span-7">
            <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-canopy">Myles car hire</p>
            <h1 className="mt-5 text-balance font-display text-[clamp(2.4rem,5.5vw,4.8rem)] leading-[0.95] tracking-[-0.03em]">
              Car hire, <em className="text-canopy">with or without a driver.</em>
            </h1>
          </div>
          <div className="text-pretty text-bark/75 md:col-span-4 md:col-start-9 md:pb-2">
            <p>Clean, insured, properly serviced vehicles out of Nairobi. Pick one, give us your dates, and we’ll confirm it.</p>
            <p className="mt-4 text-sm">
              Need one today?{" "}
              <a href={CONTACT.tel} className="font-medium tabular-nums text-canopy underline underline-offset-4">
                {CONTACT.phone}
              </a>
            </p>
          </div>
        </div>

        <ul className="mt-14 grid gap-x-10 gap-y-7 border-y border-bark/15 py-8 sm:grid-cols-2 lg:grid-cols-4">
          {WAYS_TO_HIRE.map(([title, line]) => (
            <li key={title}>
              <h2 className="font-display text-xl">{title}</h2>
              <p className="mt-1.5 text-sm text-bark/65">{line}</p>
            </li>
          ))}
        </ul>

        <HireDesk />
      </div>
    </section>
  );
}
