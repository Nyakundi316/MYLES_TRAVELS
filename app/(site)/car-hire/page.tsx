import type { Metadata } from "next";
import Image from "next/image";
import { PHOTOS } from "@/app/components/hero/journey";
import { getFleet } from "../../fleet";
import { CONTACT, DRIVER_PER_DAY, kes, whatsapp } from "../../site";
import HireDesk from "./hire-desk";

export const metadata: Metadata = {
  title: "Car hire in Nairobi",
  description:
    "Self-drive and chauffeur-driven car hire from Nairobi: SUVs, Prados and pop-top safari Land Cruisers, luxury 4x4s from the Land Cruiser 300 to the G-Class, Mercedes saloons, vans and Coaster buses, priced by the day with lower rates by the week and the month.",
};

const STEPS = [
  ["Pick a vehicle and your dates", "Use the bar up top, or tap Reserve on the one you like."],
  ["We confirm it and the price", "On WhatsApp, by phone or by email, before anything is booked."],
  ["Collect it, or we bring it", "At JKIA arrivals, your hotel or an address in Nairobi."],
] as const;

// Licence, ID and a deposit are the usual asks for self-drive in Kenya; confirm them with Myles.
const SELF_DRIVE_NEEDS = ["A valid driving licence", "Your national ID or passport", "A refundable deposit, with the amount in your quote"];
const WITH_A_DRIVER = ["Airport runs", "Safaris", "Business days", "Weddings", "Conferences & launches", "Hire that runs for months"];

// "Can I drive myself?" goes first, worked out from the fleet so it names whichever vehicles are driver-only.
const QUESTIONS = [
  ["Will you bring the car to me?", "Tell us where in Nairobi: JKIA arrivals, your hotel or an address. We agree the handover when we confirm the booking."],
  ["Are the vehicles insured?", "Yes. Every vehicle is insured, cleaned and properly serviced before it goes out."],
  ["Can I take one on safari?", "Yes. The pop-top Land Cruisers are built for game drives, and the Prado, Fortuner and Hilux handle the park roads. A driver-guide can come along."],
  ["Do you do weddings, events and long hires?", "Yes: weddings, conferences and launches, or hire that runs for months. Send the dates and how many vehicles you need."],
  [
    "What will it cost?",
    `Each vehicle has a daily rate that drops for hires of 7 days or more, and again from 30. A driver adds ${kes(DRIVER_PER_DAY)} a day. Fuel is extra, and self-drive takes a refundable deposit. Put your dates in and the booking sheet adds it up; nothing is booked until you’ve agreed the exact price with us.`,
  ],
] as const;

export default async function CarHirePage() {
  const hero = PHOTOS.gameDrive;
  const fleet = await getFleet();
  const chauffeured = fleet.filter((car) => car.driverOnly).map((car) => car.model);
  const selfDrive = !chauffeured.length
    ? "Yes, any of them, by the day, the week or the month."
    : chauffeured.length === 1
      ? `Yes, by the day, the week or the month. The one exception is the ${chauffeured[0]}, which always goes out with one of our drivers.`
      : `Yes, by the day, the week or the month. The exceptions are the ${new Intl.ListFormat("en-GB").format(chauffeured)}, which always go out with one of our drivers.`;
  const questions = [["Can I drive myself?", selfDrive], ...QUESTIONS];
  return (
    <div className="flex-1 overflow-x-clip bg-[#fbf8f2] text-bark">
      <section aria-labelledby="hire-title" className="mx-auto grid max-w-7xl gap-y-10 px-5 pt-14 md:px-10 md:pt-20 lg:grid-cols-12 lg:gap-x-10">
        <div className="lg:col-span-5 lg:pb-32 lg:pt-4">
          <p className="animate-arrive text-[11px] font-semibold uppercase tracking-[0.2em] text-canopy motion-reduce:animate-none">Myles car hire · Nairobi</p>
          <h1 id="hire-title" className="mt-5 font-display text-[clamp(2.6rem,5.6vw,5rem)] leading-[0.95] tracking-[-0.03em]">
            <span className="block overflow-hidden pb-1">
              <span className="block animate-rise motion-reduce:animate-none">Car hire,</span>
            </span>
            <span className="block overflow-hidden pb-2">
              <em className="block animate-rise text-canopy [animation-delay:120ms] motion-reduce:animate-none">with or without a driver.</em>
            </span>
          </h1>
          <p className="mt-6 max-w-sm animate-arrive text-pretty text-bark/75 [animation-delay:380ms] motion-reduce:animate-none">
            Clean, insured, properly serviced vehicles out of Nairobi. Pick one, give us your dates, and we’ll confirm it.
          </p>
          <p className="mt-4 animate-arrive text-sm text-bark/60 [animation-delay:460ms] motion-reduce:animate-none">
            Need one today?{" "}
            <a href={CONTACT.tel} className="font-medium tabular-nums text-canopy underline decoration-canopy/30 underline-offset-4 hover:decoration-canopy">
              {CONTACT.phone}
            </a>
          </p>
        </div>

        {/* runs off the right edge of the screen on wide layouts; the page clips the overhang */}
        <figure className="relative lg:col-span-7 lg:-mr-[calc(max(0px,(100vw_-_80rem)/2)_+_2.5rem)]">
          <div className="relative aspect-[4/3] animate-unveil overflow-hidden rounded-[1.75rem] motion-reduce:animate-none sm:aspect-[16/10] lg:aspect-auto lg:h-full lg:min-h-[34rem] lg:rounded-r-none">
            <Image
              src={hero.src}
              alt={hero.alt}
              fill
              sizes="(min-width: 1024px) 62vw, 100vw"
              loading="eager"
              fetchPriority="high"
              placeholder="blur"
              className="object-cover object-[64%_50%]"
            />
          </div>
          <figcaption className="absolute left-4 top-3.5">
            <a
              href={hero.credit.source}
              target="_blank"
              rel="noopener noreferrer"
              className="text-[10px] text-white/80 [text-shadow:0_1px_3px_rgba(0,0,0,0.7)] hover:text-white hover:underline"
            >
              Photo: {hero.credit.author} · {hero.credit.license}
              {hero.credit.edited ? ` · ${hero.credit.edited}` : ""}
            </a>
          </figcaption>
        </figure>
      </section>

      <HireDesk fleet={fleet} />

      <section aria-labelledby="how-title" className="mx-auto grid max-w-7xl gap-y-10 px-5 py-24 md:px-10 md:py-32 lg:grid-cols-12 lg:gap-x-10">
        <div className="lg:col-span-4">
          <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-canopy">How it works</p>
          <h2 id="how-title" className="mt-4 text-balance font-display text-[clamp(2rem,3.6vw,3rem)] leading-[1.02] tracking-[-0.02em]">
            Three steps <em className="text-canopy">to the keys.</em>
          </h2>
        </div>
        <ol className="grid divide-y divide-bark/12 overflow-hidden rounded-[1.75rem] bg-white/60 ring-1 ring-bark/12 sm:grid-cols-3 sm:divide-x sm:divide-y-0 lg:col-span-8">
          {STEPS.map(([title, line], i) => (
            <li key={title} className="p-6 md:p-8">
              <span className="font-mono text-xs tabular-nums text-canopy">0{i + 1}</span>
              <h3 className="mt-8 font-display text-[1.35rem] leading-tight md:mt-12">{title}</h3>
              <p className="mt-2 text-pretty text-sm text-bark/65">{line}</p>
            </li>
          ))}
        </ol>
      </section>

      <section aria-label="Self-drive or with a driver" className="mx-auto grid max-w-7xl gap-4 px-5 md:px-10 lg:grid-cols-12">
        <article className="rounded-[1.75rem] bg-white p-7 ring-1 ring-bark/10 md:p-10 lg:col-span-7">
          <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-canopy">Self-drive</p>
          <h3 className="mt-4 font-display text-[clamp(1.8rem,3vw,2.5rem)] leading-[1.02] tracking-[-0.02em]">Take the keys and go.</h3>
          <p className="mt-3 max-w-md text-pretty text-bark/70">By the day, the week or the month. Bring these when you collect:</p>
          <ul className="mt-8 grid gap-3 sm:grid-cols-3">
            {SELF_DRIVE_NEEDS.map((need, i) => (
              <li key={need} className="rounded-2xl bg-[#f6f2ea] p-4 text-sm leading-snug">
                <span className="mb-7 grid size-8 place-items-center rounded-full bg-white font-mono text-xs text-canopy ring-1 ring-bark/10">{i + 1}</span>
                {need}
              </li>
            ))}
          </ul>
        </article>

        <article className="flex flex-col rounded-[1.75rem] bg-thicket p-7 text-dusk md:p-10 lg:col-span-5">
          <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-sage">With a driver</p>
          <h3 className="mt-4 font-display text-[clamp(1.8rem,3vw,2.5rem)] leading-[1.02] tracking-[-0.02em]">
            Sit back. <em className="text-sage">We know the roads.</em>
          </h3>
          <p className="mt-3 text-pretty text-dusk/70">Chauffeur-driven for one airport run or the whole trip, with driver-guides who know the roads and the parks.</p>
          <ul className="mt-auto flex flex-wrap gap-2 pt-8">
            {WITH_A_DRIVER.map((use) => (
              <li key={use} className="rounded-full px-3.5 py-1.5 text-sm text-dusk/85 ring-1 ring-white/20">
                {use}
              </li>
            ))}
          </ul>
        </article>
      </section>

      <section aria-labelledby="faq-title" className="mx-auto grid max-w-7xl gap-y-10 px-5 py-24 md:px-10 md:py-32 lg:grid-cols-12 lg:gap-x-10">
        <div className="lg:col-span-4">
          <h2 id="faq-title" className="font-display text-[clamp(2rem,3.6vw,3rem)] leading-[1.02] tracking-[-0.02em]">
            Before you book
          </h2>
          <p className="mt-4 max-w-xs text-pretty text-bark/70">Anything not answered here, ask. The phone is answered any hour.</p>
          <div className="mt-7 flex flex-wrap items-center gap-3">
            <a
              href={whatsapp("Hi Myles, I have a question about car hire.")}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-full bg-[#25d366] px-5 py-3 text-sm font-semibold text-[#052e16] transition-colors hover:bg-[#4ae085] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-canopy"
            >
              WhatsApp us
            </a>
            <a href={CONTACT.tel} className="rounded-full px-5 py-3 text-sm font-medium tabular-nums ring-1 ring-bark/20 transition hover:ring-bark/45">
              {CONTACT.phone}
            </a>
          </div>
        </div>

        <div className="border-t border-bark/12 lg:col-span-7 lg:col-start-6">
          {questions.map(([question, answer]) => (
            <details
              key={question}
              className="group border-b border-bark/12 [interpolate-size:allow-keywords] details-content:h-0 details-content:overflow-clip details-content:transition-[height,content-visibility] details-content:duration-300 details-content:transition-discrete open:details-content:h-auto motion-reduce:details-content:transition-none"
            >
              <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-5 font-display text-[1.25rem] leading-snug transition-colors hover:text-canopy [&::-webkit-details-marker]:hidden">
                {question}
                <span
                  aria-hidden
                  className="grid size-8 shrink-0 place-items-center rounded-full font-sans text-lg leading-none ring-1 ring-bark/20 transition-transform duration-300 group-open:rotate-45"
                >
                  +
                </span>
              </summary>
              <p className="max-w-xl pb-6 text-pretty text-bark/70">{answer}</p>
            </details>
          ))}
        </div>
      </section>
    </div>
  );
}
