import Link from "next/link";
import * as motion from "motion/react-client";
import LogoWatermark from "../LogoWatermark";
import { CarHireLink } from "../SiteHeader";
import { CONTACT } from "../../site";

// The last thing before the footer is the ask, so the reassurance sits right beside it: what
// actually happens after someone writes in. Every promise here is one the site already makes.
const NEXT_STEPS = [
  ["You tell us where, when and how many.", "By phone, any hour, or through the enquiry form. A rough idea is fine."],
  ["We come back with a plan and a clear quote.", "Lodges, the vehicle and the driver-guide, priced up front, and a bill that matches it."],
  ["We book it, then meet you at arrivals.", "Camps, huts and hotels confirmed, and a driver-guide waiting for you at JKIA."],
] as const;

export default function StartPlanning() {
  return (
    <section
      aria-labelledby="start-title"
      className="relative overflow-hidden bg-[#07160d] bg-[radial-gradient(ellipse_at_8%_115%,rgba(44,106,47,0.55),transparent_55%)] text-dusk"
    >
      <LogoWatermark className="pointer-events-none absolute -right-[14vw] -top-12 w-[62vw] max-w-[900px] text-sage/[0.045]" />

      <div className="relative mx-auto grid max-w-7xl gap-y-16 px-5 py-24 md:grid-cols-12 md:gap-x-10 md:px-10 md:py-36">
        <div className="md:col-span-7">
          <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-sage">Plan a trip</p>
          <motion.h2
            id="start-title"
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.6 }}
            transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
            className="mt-5 text-balance font-display text-[clamp(2.4rem,5.4vw,4.8rem)] leading-[0.95] tracking-[-0.025em] [font-variation-settings:'SOFT'_40]"
          >
            A rough idea <em className="text-sage">is enough to start.</em>
          </motion.h2>
          <p className="mt-6 max-w-md text-pretty text-dusk/70">
            Your dates, how many of you, roughly where. We’ll come back with a plan and a clear quote, and sort out the rest from there.
          </p>
          <div className="mt-9 flex flex-wrap items-center gap-x-5 gap-y-4">
            <Link
              href="/contact"
              className="rounded-full bg-dusk px-6 py-3.5 text-sm font-semibold text-ink transition-colors hover:bg-ember focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-dusk"
            >
              Plan my trip
            </Link>
            <CarHireLink className="px-5 py-3.5" />
          </div>

          <div className="mt-14">
            <p className="text-[11px] uppercase tracking-[0.16em] text-dusk/50">Or call, 24/7</p>
            <a
              href={CONTACT.tel}
              className="mt-2 inline-block font-display text-[clamp(1.8rem,3.4vw,2.6rem)] leading-none tabular-nums transition-colors hover:text-sage"
            >
              {CONTACT.phone}
            </a>
          </div>
        </div>

        <div className="md:col-span-5 md:col-start-8 md:pt-3 lg:col-span-4 lg:col-start-9">
          <h3 className="text-[11px] font-semibold uppercase tracking-[0.2em] text-sage">What happens next</h3>
          <ol className="mt-7">
            {NEXT_STEPS.map(([title, line], i) => (
              <li key={title} className="relative grid grid-cols-[2.25rem_minmax(0,1fr)] gap-x-3 pb-9 last:pb-0">
                {i < NEXT_STEPS.length - 1 && <span aria-hidden className="absolute bottom-1 left-[0.86rem] top-9 w-px bg-white/15" />}
                <span className="grid size-7 place-items-center rounded-full bg-sage font-mono text-[11px] text-thicket">{i + 1}</span>
                <div>
                  <p className="font-medium leading-snug">{title}</p>
                  <p className="mt-1.5 text-sm/relaxed text-dusk/60">{line}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
