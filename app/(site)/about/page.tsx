import type { Metadata } from "next";
import * as motion from "motion/react-client";
import LogoWatermark from "../../components/LogoWatermark";

export const metadata: Metadata = {
  title: "About us",
  description:
    "Myles Tours and Travel Safaris & Rentals is a Kenya-based travel company offering tours, safaris and vehicle rental across Kenya and East Africa.",
};

export default function AboutPage() {
  return (
    <section className="relative flex-1 overflow-hidden bg-shell text-bark">
      {/* the profile runs a faint logo behind every page; same idea, pushed off the edge */}
      <LogoWatermark className="pointer-events-none absolute -right-[18vw] top-16 w-[72vw] max-w-[1100px] text-canopy/7" />

      <div className="relative mx-auto grid max-w-7xl gap-y-12 px-5 pb-24 pt-16 md:grid-cols-12 md:gap-x-8 md:px-10 md:pb-32 md:pt-28">
        <div className="md:col-span-8 lg:col-span-7">
          <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-canopy">Who we are</p>
          <motion.h1
            initial={{ opacity: 0, y: 28 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
            className="mt-5 text-balance font-display text-[clamp(2.3rem,5vw,4.4rem)] leading-[0.98] tracking-[-0.02em] [font-variation-settings:'SOFT'_50]"
          >
            From the arrivals hall to the Mara, <em className="text-canopy">and everywhere in between.</em>
          </motion.h1>
        </div>

        <p className="max-w-md text-pretty text-[1.05rem]/relaxed text-bark/80 md:col-span-4 md:col-start-9 md:self-end">
          Myles Tours and Travel Safaris &amp; Rentals is a Kenya-based travel company running tours, safaris and vehicle hire for local and
          international travellers. Reliable, comfortable and memorable trips across Kenya and the wider East African region.
        </p>

        <dl className="grid gap-10 border-t border-bark/15 pt-10 sm:grid-cols-2 md:col-span-10 md:col-start-3 md:mt-8 md:gap-16">
          <div>
            <dt className="font-display text-2xl italic text-canopy">Vision</dt>
            <dd className="mt-3 text-pretty text-bark/80">
              To become a leading and trusted travel, safari, and vehicle rental company in Africa, recognized for excellence, reliability, and
              customer satisfaction.
            </dd>
          </div>
          <div className="sm:pt-14">
            <dt className="font-display text-2xl italic text-canopy">Mission</dt>
            <dd className="mt-3 text-pretty text-bark/80">
              To provide customized, affordable, and high-standard travel, safari, and car rental services while promoting responsible tourism
              and long-term client relationships.
            </dd>
          </div>
        </dl>
      </div>
    </section>
  );
}
