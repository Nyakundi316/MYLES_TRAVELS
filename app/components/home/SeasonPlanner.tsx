"use client";

import { useState, useSyncExternalStore } from "react";
import Link from "next/link";
import { AnimatePresence, motion, type Variants } from "motion/react";

// Rain is 0–3 and deliberately rough: inland Kenya, the Mara and Nairobi mostly. The coast runs
// a few weeks behind and is at its wettest in May. Months are 0-based so they index straight in.
const CALENDAR = [
  { name: "January", rain: 1, weather: "Hot and dry", note: "Dry, hot and clear. The best weeks of the year on Mount Kenya, and the sea at Diani is at its calmest." },
  { name: "February", rain: 1, weather: "Hot and dry", note: "Still dry, and the parks go quiet between the holiday crowds and the rains. Good climbing on the mountain." },
  { name: "March", rain: 2, weather: "Long rains begin", note: "The long rains usually arrive late in the month. Green, quieter, and the last good beach weeks before the wet." },
  { name: "April", rain: 3, weather: "Long rains", note: "The wettest month. Some camps close and the Mara’s black-cotton tracks turn heavy, but lodge rates are at their lowest." },
  { name: "May", rain: 2, weather: "Long rains easing", note: "The rains ease off towards the end of the month. Lush, empty parks inland, though the coast is at its wettest." },
  { name: "June", rain: 0, weather: "Cool and dry", note: "The dry season starts. The grass shortens, game gets easier to spot, and Amboseli’s elephants gather at the swamps." },
  { name: "July", rain: 0, weather: "Cool and dry", note: "The herds start crossing into the Mara from the Serengeti. Dry, busy, and worth booking early." },
  { name: "August", rain: 0, weather: "Dry", note: "Peak river crossings in the Mara, and Mount Kenya’s second dry window opens. Book both early." },
  { name: "September", rain: 0, weather: "Dry, warming up", note: "The migration is still in the Mara while the crowds thin out. The mountain is still very climbable." },
  { name: "October", rain: 1, weather: "Warm, mostly dry", note: "The last of the herds before they drift south. The short rains can show up in the final week." },
  { name: "November", rain: 2, weather: "Short rains", note: "The short rains: afternoon showers, green hills, and the Mara mostly to yourself." },
  { name: "December", rain: 1, weather: "Short rains easing", note: "The showers ease by mid-month and the coast fills up for the holidays. Book Diani early." },
];

const SEASONS = [
  { label: "The migration, Maasai Mara", chip: "Migration · Mara", months: [6, 7, 8, 9], tone: "bg-ember" },
  { label: "Climbing Mount Kenya", chip: "Climbing · Mt Kenya", months: [0, 1, 7, 8], tone: "bg-[#71858f]" },
  { label: "Beach weather, Diani", chip: "Beach · Diani", months: [11, 0, 1, 2], tone: "bg-reef" },
  { label: "Kilimanjaro views, Amboseli", chip: "Kilimanjaro · Amboseli", months: [0, 1, 5, 6, 7, 8, 9], tone: "bg-bark/70" },
  { label: "Green season, quiet parks", chip: "Green season", months: [3, 4, 10], tone: "bg-canopy" },
];

// Consecutive months as [first, last] runs, so Dec–Mar draws as two pieces that meet at the year end.
const runsOf = (months: number[]) =>
  [...months]
    .sort((a, b) => a - b)
    .reduce<[number, number][]>((runs, m) => {
      const last = runs.at(-1);
      if (last && m === last[1] + 1) last[1] = m;
      else runs.push([m, m]);
      return runs;
    }, []);

const RAIN_HEIGHT = ["h-[14%]", "h-[38%]", "h-[68%]", "h-full"];
const RAIN_TONE = ["bg-bark/15", "bg-reef/35", "bg-reef/60", "bg-reef"];

// What month it is only exists in the browser; the server render stays on August so the
// prerendered page never depends on the clock.
const noop = () => () => {};
const thisMonth = () => new Date().getMonth();

const bars: Variants = { off: {}, on: { transition: { staggerChildren: 0.045 } } };
const grow: Variants = {
  off: { scaleY: 0 },
  on: { scaleY: 1, transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] } },
};

export default function SeasonPlanner() {
  const now = useSyncExternalStore(noop, thisMonth, () => 7);
  const [picked, setPicked] = useState<number | null>(null);
  const month = picked ?? now;
  const { name, weather, note } = CALENDAR[month];
  const goodFor = SEASONS.filter((s) => s.months.includes(month));

  return (
    <section aria-labelledby="seasons-title" className="bg-[#fbf8f2] text-bark">
      <div className="mx-auto max-w-7xl px-5 pb-20 pt-24 md:px-10 md:pb-28 md:pt-32">
        <div className="grid gap-y-6 md:grid-cols-12 md:gap-x-10">
          <div className="md:col-span-7">
            <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-canopy">When to go</p>
            <h2
              id="seasons-title"
              className="mt-5 text-balance font-display text-[clamp(2.2rem,4.6vw,4rem)] leading-[0.98] tracking-[-0.02em]"
            >
              There’s no bad month. <em className="text-canopy">Just different trips.</em>
            </h2>
          </div>
          <p className="max-w-sm text-pretty text-bark/75 md:col-span-4 md:col-start-9 md:pt-12">
            The Mara is best when the herds are in, the mountain when the sky is clear, the coast when the sea is calm. Pick a month to
            see what’s on.
          </p>
        </div>

        <div className="mt-14 grid gap-10 md:mt-16 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-8">
            <div className="md:grid md:grid-cols-[10.5rem_minmax(0,1fr)] md:gap-x-5">
              {/* row labels, desktop only; phones get a legend under the chart instead */}
              <div aria-hidden className="hidden text-xs text-bark/60 md:block">
                <p className="flex h-28 items-end pb-1 leading-snug">
                  Rain,
                  <br />
                  roughly
                </p>
                <p className="h-9" />
                {SEASONS.map((s) => (
                  <p key={s.label} className="flex h-7 items-center gap-2 truncate">
                    <span className={`size-2 shrink-0 rounded-full ${s.tone}`} />
                    {s.label}
                  </p>
                ))}
              </div>

              <div className="relative">
                {/* the picked month's column, gliding between months */}
                <motion.div
                  aria-hidden
                  initial={false}
                  animate={{ x: `${month * 100}%` }}
                  transition={{ type: "spring", stiffness: 320, damping: 34 }}
                  className="absolute inset-y-0 left-0 w-[calc(100%/12)] rounded-xl bg-bark/[0.06] ring-1 ring-bark/10"
                />

                <motion.div
                  role="group"
                  aria-label="Months"
                  initial="off"
                  whileInView="on"
                  viewport={{ once: true, amount: 0.4 }}
                  variants={bars}
                  className="relative grid grid-cols-12"
                >
                  {CALENDAR.map((m, i) => (
                    <button
                      key={m.name}
                      type="button"
                      onClick={() => setPicked(i)}
                      aria-pressed={i === month}
                      aria-label={`${m.name}: ${m.weather}`}
                      className="group flex flex-col items-center rounded-xl pt-3 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-canopy"
                    >
                      <span className="flex h-25 w-full items-end justify-center px-[22%]">
                        <motion.span
                          variants={grow}
                          className={`block w-full origin-bottom rounded-t-md transition-colors ${RAIN_HEIGHT[m.rain]} ${RAIN_TONE[m.rain]} group-hover:brightness-90`}
                        />
                      </span>
                      <span
                        className={`flex h-9 items-center text-[11px] tabular-nums transition-colors ${
                          i === month ? "font-semibold text-bark" : "text-bark/55 group-hover:text-bark"
                        }`}
                      >
                        {m.name.slice(0, 3)}
                      </span>
                    </button>
                  ))}
                </motion.div>

                <div aria-hidden className="relative">
                  {SEASONS.map((s) => (
                    <div key={s.label} className="grid h-7 grid-cols-12 items-center">
                      {runsOf(s.months).map(([first, last]) => (
                        <span
                          key={first}
                          style={{ gridColumn: `${first + 1} / ${last + 2}` }}
                          className={`mx-[3px] h-2.5 rounded-full ${s.tone} ${s.months.includes(month) ? "" : "opacity-45"} transition-opacity`}
                        />
                      ))}
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <ul className="mt-6 flex flex-wrap gap-x-5 gap-y-2 text-xs text-bark/65 md:hidden">
              {SEASONS.map((s) => (
                <li key={s.label} className="flex items-center gap-2">
                  <span className={`size-2 rounded-full ${s.tone}`} />
                  {s.label}
                </li>
              ))}
            </ul>
          </div>

          <div aria-live="polite" className="rounded-3xl bg-white p-7 shadow-[0_30px_60px_-34px_rgba(62,36,20,0.35)] ring-1 ring-bark/8 lg:col-span-4 lg:self-start">
            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={month}
                initial={{ opacity: 0, x: 14 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -10 }}
                transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
              >
                {/* wraps so a long month like December can push the badge under it on a narrow card */}
                <div className="flex flex-wrap items-start justify-between gap-x-4 gap-y-2">
                  <h3 className="font-display text-[2.2rem] leading-none">{name}</h3>
                  {month === now && (
                    <span className="mt-1 shrink-0 rounded-full bg-canopy/10 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.14em] text-canopy">
                      This month
                    </span>
                  )}
                </div>
                <p className="mt-2 text-xs font-medium uppercase tracking-[0.16em] text-bark/50">{weather}</p>
                <p className="mt-5 text-pretty text-bark/80">{note}</p>
                <p className="mt-6 text-[11px] font-semibold uppercase tracking-[0.16em] text-bark/45">Good for</p>
                <ul className="mt-2.5 flex flex-wrap gap-2">
                  {goodFor.map((s) => (
                    <li key={s.chip} className="flex items-center gap-2 rounded-full bg-[#f6f2ea] px-3 py-1.5 text-xs text-bark/85 ring-1 ring-bark/10">
                      <span className={`size-1.5 rounded-full ${s.tone}`} />
                      {s.chip}
                    </li>
                  ))}
                </ul>
                <Link
                  href="/contact"
                  className="group mt-8 inline-flex items-center gap-2 text-sm font-medium text-canopy underline decoration-canopy/30 underline-offset-4 transition-colors hover:decoration-canopy"
                >
                  Plan a {name} trip
                  <span aria-hidden className="transition-transform group-hover:translate-x-1">
                    →
                  </span>
                </Link>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
