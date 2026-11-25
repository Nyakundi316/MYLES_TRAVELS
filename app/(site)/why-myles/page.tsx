import type { Metadata } from "next";
import * as motion from "motion/react-client";
import { CONTACT } from "../../site";

export const metadata: Metadata = {
  title: "Why Myles",
  description:
    "Experienced driver-guides, clean and insured vehicles, tailor-made itineraries, transparent pricing and 24/7 support.",
};

const REASONS = [
  ["Experienced driver-guides", "Professional, patient, and they know which road floods in April."],
  ["Clean, insured, well-serviced vehicles", "Kept in the shape you’d want for a twelve-hour drive."],
  ["Flexible, tailor-made itineraries", "Your dates, your pace, your list. We fill in the logistics."],
  ["Competitive, transparent pricing", "A clear quote up front and a bill that matches it."],
  ["Safety first, always", "A strong commitment to safety and to leaving every client happy."],
] as const;

export default function WhyMylesPage() {
  return (
    <section className="flex-1 bg-sage text-thicket">
      <div className="mx-auto grid max-w-7xl gap-y-16 px-5 pb-24 pt-16 md:grid-cols-12 md:gap-x-10 md:px-10 md:pb-32 md:pt-24">
        <div className="md:col-span-5">
          <h1 className="text-[11px] font-semibold uppercase tracking-[0.2em] text-canopy">Why travel with Myles</h1>
          <motion.p
            initial={{ opacity: 0, scale: 0.86 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ type: "spring", stiffness: 120, damping: 18, delay: 0.1 }}
            className="mt-4 origin-bottom-left font-display text-[clamp(6rem,17vw,12.5rem)] leading-[0.82] tracking-tighter text-canopy"
          >
            24/7
          </motion.p>
          <p className="mt-6 max-w-xs text-lg/snug">Support that picks up. Day, night, or stuck at a park gate.</p>
          <a
            href={CONTACT.tel}
            className="mt-5 inline-block font-mono text-sm tabular-nums underline decoration-canopy/40 underline-offset-4 hover:decoration-canopy"
          >
            {CONTACT.phone}
          </a>
        </div>

        <ul className="md:col-span-6 md:col-start-7 md:pt-10">
          {REASONS.map(([title, line]) => (
            <li key={title} className="flex gap-4 border-t border-thicket/15 py-5 first:border-t-0 first:pt-0">
              <span aria-hidden className="mt-2.5 h-px w-5 shrink-0 bg-canopy" />
              <div>
                <h2 className="font-semibold">{title}</h2>
                <p className="mt-1 text-thicket/70">{line}</p>
              </div>
            </li>
          ))}
        </ul>

        <blockquote className="border-l-2 border-canopy pl-6 md:col-span-9 md:col-start-3 md:mt-6 md:pl-10">
          <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-canopy">Our commitment</p>
          <p className="mt-4 text-pretty font-display text-[clamp(1.4rem,2.4vw,2rem)] italic leading-snug">
            Exceptional travel, high safety standards, and sustainable tourism that benefits local communities and conserves the
            environment we drive through.
          </p>
        </blockquote>
      </div>
    </section>
  );
}
