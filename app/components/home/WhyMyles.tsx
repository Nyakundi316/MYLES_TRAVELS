import Link from "next/link";
import * as motion from "motion/react-client";
import type { Variants } from "motion/react";
import { CONTACT } from "../../site";

// Line icons, drawn to sit on a 24 grid at 1.5 stroke like the car in the header.
const ICONS = {
  wheel: (
    <>
      <circle cx="12" cy="12" r="8.5" />
      <circle cx="12" cy="12" r="2.2" />
      <path d="M3.8 10.6h6M14.2 10.6h6M12 14.2v6.3" />
    </>
  ),
  shield: (
    <>
      <path d="M12 3.2 5 6v5.4c0 4.4 3 7.6 7 9.4 4-1.8 7-5 7-9.4V6z" />
      <path d="m8.8 12.2 2.3 2.3 4.3-4.6" />
    </>
  ),
  receipt: (
    <>
      <path d="M6 3.5h12v17l-2-1.3-2 1.3-2-1.3-2 1.3-2-1.3-2 1.3z" />
      <path d="M9 8h6M9 11.5h6M9 15h3.5" />
    </>
  ),
};

// Straight from the Why Myles page, trimmed to the three that matter most on a first visit.
const REASONS = [
  { icon: "wheel", title: "Driver-guides who know the roads", line: "Professional, patient, and they know which road floods in April." },
  {
    icon: "shield",
    title: "Clean, insured, serviced vehicles",
    line: "Land Cruisers, Prados, tour vans and Coasters, kept in the shape you’d want for a twelve-hour drive.",
  },
  {
    icon: "receipt",
    title: "A clear quote, and a bill that matches",
    line: "Transparent pricing agreed before anyone sets off. Private or small group, tailor-made around your dates.",
  },
] as const;

const deal: Variants = { off: {}, on: { transition: { staggerChildren: 0.09 } } };
const land: Variants = {
  off: { opacity: 0, scale: 0.94 },
  on: { opacity: 1, scale: 1, transition: { type: "spring", stiffness: 140, damping: 20 } },
};

export default function WhyMyles() {
  return (
    <section aria-labelledby="why-title" className="bg-shell text-bark">
      <div className="mx-auto grid max-w-7xl gap-12 px-5 py-24 md:px-10 md:py-32 lg:grid-cols-12 lg:gap-10">
        <div className="lg:col-span-4">
          <div className="lg:sticky lg:top-28">
            <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-canopy">Why Myles</p>
            <h2
              id="why-title"
              className="mt-5 text-balance font-display text-[clamp(2.2rem,4vw,3.5rem)] leading-[0.98] tracking-[-0.02em] [font-variation-settings:'SOFT'_50]"
            >
              The boring parts, done properly. <em className="text-canopy">So the trip isn’t.</em>
            </h2>
            <p className="mt-6 max-w-sm text-pretty text-bark/75">
              What you’re really paying for on safari is the part you never see: a vehicle that starts, a guide who knows the back road,
              and a quote that doesn’t move.
            </p>
            <Link
              href="/why-myles"
              className="group mt-8 inline-flex items-center gap-2 border-b border-canopy/40 pb-1 text-sm font-medium text-canopy transition-colors hover:border-canopy"
            >
              How we work
              <span aria-hidden className="transition-transform group-hover:translate-x-1">
                →
              </span>
            </Link>
          </div>
        </div>

        <motion.ul
          initial="off"
          whileInView="on"
          viewport={{ once: true, amount: 0.2 }}
          variants={deal}
          className="grid gap-4 sm:grid-cols-2 lg:col-span-8 lg:gap-5"
        >
          {REASONS.map((reason, i) => (
            <motion.li
              key={reason.title}
              variants={land}
              // every other card drops a step, so the pair reads as a stagger rather than a table
              className={`flex min-h-60 flex-col rounded-3xl bg-thicket p-7 text-dusk transition-[translate,box-shadow] duration-500 hover:-translate-y-1.5 hover:shadow-[0_28px_50px_-28px_rgba(16,38,15,0.75)] ${i % 2 ? "sm:mt-12" : ""}`}
            >
              <svg viewBox="0 0 24 24" aria-hidden className="w-8 text-sage" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                {ICONS[reason.icon]}
              </svg>
              <h3 className="mt-auto pt-10 font-display text-[1.55rem] leading-[1.1]">{reason.title}</h3>
              <p className="mt-3 text-pretty text-sm/relaxed text-dusk/65">{reason.line}</p>
            </motion.li>
          ))}

          <motion.li
            variants={land}
            className="flex min-h-60 flex-col rounded-3xl bg-sage p-7 text-thicket transition-[translate,box-shadow] duration-500 hover:-translate-y-1.5 hover:shadow-[0_28px_50px_-28px_rgba(16,38,15,0.5)] sm:mt-12"
          >
            <p className="font-display text-[clamp(4rem,7vw,5.5rem)] leading-[0.8] tracking-tighter text-canopy">24/7</p>
            <h3 className="mt-auto pt-8 font-display text-[1.55rem] leading-[1.1]">Support that picks up</h3>
            <p className="mt-3 text-sm/relaxed text-thicket/70">Day, night, or stuck at a park gate.</p>
            <a href={CONTACT.tel} className="mt-4 self-start font-mono text-sm tabular-nums underline decoration-canopy/40 underline-offset-4 hover:decoration-canopy">
              {CONTACT.phone}
            </a>
          </motion.li>
        </motion.ul>
      </div>
    </section>
  );
}
