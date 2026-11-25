"use client";

import { useRef, useState, type FormEvent } from "react";
import { motion } from "motion/react";
import { FLEET, mailto } from "../../site";

const DRIVING = ["Self-drive", "With a driver"] as const;

const field =
  "mt-2 w-full rounded-xl bg-[#f6f2ea] px-4 py-3 text-bark ring-1 ring-bark/12 outline-none transition placeholder:text-bark/35 focus:bg-white focus:ring-2 focus:ring-canopy";

export default function HireDesk() {
  const [vehicle, setVehicle] = useState("");
  const [driving, setDriving] = useState<(typeof DRIVING)[number]>("Self-drive");
  const [pickup, setPickup] = useState("");
  const [sent, setSent] = useState(false);
  const form = useRef<HTMLFormElement>(null);

  function choose(model: string) {
    setVehicle(model);
    // On phones the form sits under the list, so bring it up; on desktop it's already beside you.
    const box = form.current?.getBoundingClientRect();
    if (box && (box.top > window.innerHeight * 0.7 || box.bottom < 0)) form.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  function send(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const get = (key: string) => String(data.get(key) ?? "").trim();
    const car = vehicle || "Not sure, please recommend one";

    const lines = [
      `Vehicle: ${car}`,
      `Driving: ${driving}`,
      `Pick-up: ${get("from")}`,
      `Return: ${get("until")}`,
      `Pick-up location: ${get("where")}`,
      "",
      `Name: ${get("name")}`,
      `Reach me on: ${get("reach")}`,
    ];
    if (get("notes")) lines.push("", get("notes"));

    window.location.href = mailto(`Car hire request: ${vehicle || "vehicle to be advised"}, ${get("from")} to ${get("until")}`, lines.join("\n"));
    setSent(true);
  }

  return (
    <div className="mt-16 grid gap-12 lg:grid-cols-12 lg:gap-10">
      <div className="lg:col-span-7">
        <h2 className="text-[11px] font-semibold uppercase tracking-[0.2em] text-bark/50">Pick a vehicle</h2>
        <motion.ul
          initial="off"
          animate="on"
          variants={{ off: {}, on: { transition: { staggerChildren: 0.06, delayChildren: 0.15 } } }}
          className="mt-4 border-t border-bark/15"
        >
          {FLEET.map((car) => {
            const picked = vehicle === car.model;
            return (
              <motion.li key={car.model} variants={{ off: { opacity: 0 }, on: { opacity: 1 } }} className="border-b border-bark/15 py-1.5">
                <button
                  type="button"
                  onClick={() => choose(car.model)}
                  aria-pressed={picked}
                  className={`group grid w-full grid-cols-[1fr_auto] items-center gap-x-4 rounded-xl px-4 py-4 text-left transition-colors focus-visible:outline-2 focus-visible:outline-canopy ${picked ? "bg-canopy text-shell" : "hover:bg-bark/5"}`}
                >
                  <span>
                    <span className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                      <span className="font-display text-[1.35rem] leading-tight md:text-[1.5rem]">{car.model}</span>
                      <span className={`text-[11px] font-medium uppercase tracking-[0.14em] ${picked ? "text-sage" : "text-canopy"}`}>{car.kind}</span>
                    </span>
                    <span className={`mt-1 block text-sm ${picked ? "text-shell/75" : "text-bark/65"}`}>{car.goodFor}</span>
                  </span>
                  <span className={`text-sm font-medium ${picked ? "" : "opacity-50 transition-opacity group-hover:opacity-100"}`}>
                    {picked ? "Selected ✓" : "Select"}
                  </span>
                </button>
              </motion.li>
            );
          })}
        </motion.ul>
        <p className="mt-6 text-sm text-bark/60">Not sure which one fits? Leave it on “Help me choose” and we’ll suggest one.</p>
      </div>

      <form
        ref={form}
        id="book"
        onSubmit={send}
        className="scroll-mt-24 self-start rounded-3xl bg-white p-6 shadow-[0_30px_60px_-30px_rgba(62,36,20,0.3)] ring-1 ring-bark/10 sm:p-8 lg:sticky lg:top-24 lg:col-span-5"
      >
        <h2 className="font-display text-[1.9rem] leading-none">Request a vehicle</h2>
        <p className="mt-2 text-sm text-bark/60">We’ll confirm availability and the price.</p>

        <div className="mt-7 grid gap-5 sm:grid-cols-2">
          <label className="text-sm text-bark/80 sm:col-span-2">
            Vehicle
            <select value={vehicle} onChange={(e) => setVehicle(e.target.value)} className={`${field} appearance-none`}>
              <option value="">Help me choose</option>
              {FLEET.map((car) => (
                <option key={car.model} value={car.model}>
                  {car.model} · {car.kind}
                </option>
              ))}
            </select>
          </label>

          <fieldset className="sm:col-span-2">
            <legend className="text-sm text-bark/80">Driving</legend>
            <div className="mt-2 grid grid-cols-2 gap-1 rounded-xl bg-[#f6f2ea] p-1 ring-1 ring-bark/12">
              {DRIVING.map((option) => (
                <label
                  key={option}
                  className={`cursor-pointer rounded-lg py-2.5 text-center text-sm font-medium transition-colors has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-canopy ${driving === option ? "bg-canopy text-shell" : "text-bark/70 hover:text-bark"}`}
                >
                  <input type="radio" name="driving" value={option} checked={driving === option} onChange={() => setDriving(option)} className="sr-only" />
                  {option}
                </label>
              ))}
            </div>
          </fieldset>

          <label className="text-sm text-bark/80">
            Pick-up date
            <input name="from" type="date" required value={pickup} onChange={(e) => setPickup(e.target.value)} className={field} />
          </label>
          <label className="text-sm text-bark/80">
            Return date
            <input name="until" type="date" required min={pickup || undefined} className={field} />
          </label>

          <label className="text-sm text-bark/80 sm:col-span-2">
            Pick-up location
            <input name="where" required placeholder="JKIA, your hotel, an address in Nairobi…" className={field} />
          </label>

          <label className="text-sm text-bark/80">
            Your name
            <input name="name" required autoComplete="name" className={field} />
          </label>
          <label className="text-sm text-bark/80">
            Phone or email
            <input name="reach" required autoComplete="email" className={field} />
          </label>

          <label className="text-sm text-bark/80 sm:col-span-2">
            Anything else
            <textarea name="notes" rows={3} placeholder="Passengers, child seat, where you’re heading…" className={`${field} resize-y`} />
          </label>
        </div>

        <button
          type="submit"
          className="mt-7 w-full rounded-full bg-canopy px-6 py-3.5 text-sm font-semibold text-shell transition-colors hover:bg-thicket focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-canopy"
        >
          {vehicle ? `Request the ${vehicle.replace(/^(Toyota|Nissan|Mercedes-Benz) /, "")}` : "Send request"}
        </button>
        <p aria-live="polite" className="mt-3 text-center text-xs text-bark/55">
          {sent ? "Your mail app should have opened with the request filled in." : "Opens your email app with everything filled in."}
        </p>
      </form>
    </div>
  );
}
