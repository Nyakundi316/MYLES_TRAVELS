"use client";

import Image from "next/image";
import { useEffect, useRef, useState, type ChangeEvent, type FormEvent } from "react";
import { mailto, whatsapp, type Vehicle } from "../../site";
import { FLEET_PHOTOS } from "./fleet-photos";

export const DRIVING = ["Self-drive", "With a driver"] as const;
export type Driving = (typeof DRIVING)[number];
export type Trip = { place: string; from: string; until: string; driving: Driving };

// Counted the way the desk quotes it: the 12th to the 15th is three days, same-day is one.
export function hireDays({ from, until }: Pick<Trip, "from" | "until">) {
  if (!from || !until) return null;
  const nights = Math.round((Date.parse(until) - Date.parse(from)) / 86_400_000);
  return nights < 0 ? null : Math.max(1, nights);
}

export const shortDate = (iso: string) => new Date(`${iso}T12:00`).toLocaleDateString("en-GB", { day: "numeric", month: "short" });

// Two-way switch. `lockTo` pins it for vehicles that only go out with one of our drivers.
export function DrivingToggle({
  value,
  onChange,
  lockTo,
  className = "",
}: {
  value: Driving;
  onChange: (next: Driving) => void;
  lockTo?: Driving;
  className?: string;
}) {
  const current = lockTo ?? value;
  return (
    <div className={`grid grid-cols-2 gap-1 rounded-full bg-[#efe8dc] p-1 ${className}`}>
      {DRIVING.map((option) => {
        const on = current === option;
        const blocked = !!lockTo && lockTo !== option;
        return (
          <label
            key={option}
            className={`rounded-full px-3 py-2 text-center text-sm font-medium whitespace-nowrap transition-colors has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-canopy ${
              on ? "bg-white text-bark shadow-[0_2px_8px_-3px_rgba(62,36,20,0.35)]" : "text-bark/55"
            } ${blocked ? "cursor-not-allowed opacity-40" : "cursor-pointer hover:text-bark"}`}
          >
            <input type="radio" name="driving" value={option} checked={on} disabled={blocked} onChange={() => onChange(option)} className="sr-only" />
            {option}
          </label>
        );
      })}
    </div>
  );
}

const label = "block text-sm text-bark/75";
const field =
  "mt-1.5 w-full rounded-xl bg-white px-3.5 py-2.5 text-[15px] text-bark ring-1 ring-bark/12 outline-none transition placeholder:text-bark/35 focus:ring-2 focus:ring-canopy";

const SENT_NOTE = {
  whatsapp: "WhatsApp opened in a new tab with your request written out. Press send there and we’ll confirm the car and the price.",
  email: "Your email app should have opened with the request filled in. Send it and we’ll confirm the car and the price.",
};

export default function BookingSheet({
  car,
  trip,
  onTrip,
  onClose,
}: {
  car: Vehicle | null;
  trip: Trip;
  onTrip: (next: Trip) => void;
  onClose: () => void;
}) {
  const sheet = useRef<HTMLDialogElement>(null);
  // Holds on to the last vehicle so the sheet still has something to show while it slides away.
  const [shown, setShown] = useState(car);
  const [sent, setSent] = useState<keyof typeof SENT_NOTE | null>(null);
  if (car && car !== shown) {
    setShown(car);
    setSent(null);
  }

  useEffect(() => {
    const dialog = sheet.current;
    if (!dialog) return;
    if (car && !dialog.open) dialog.showModal();
    if (!car && dialog.open) dialog.close();
  }, [car]);

  const driving: Driving = shown?.driverOnly ? "With a driver" : trip.driving;
  const days = hireDays(trip);
  const edit = (key: "place" | "from" | "until") => (event: ChangeEvent<HTMLInputElement>) => onTrip({ ...trip, [key]: event.target.value });

  function send(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!shown) return;
    const data = new FormData(event.currentTarget);
    const get = (key: string) => String(data.get(key) ?? "").trim();
    const day = (iso: string) => new Date(`${iso}T12:00`).toLocaleDateString("en-GB", { weekday: "short", day: "numeric", month: "short", year: "numeric" });

    const lines = [
      `Car hire request: ${shown.model} (${shown.kind})`,
      `Driving: ${driving}`,
      `Pick-up: ${day(trip.from)}${get("time") ? ` at ${get("time")}` : ""}, ${trip.place}`,
      `Return: ${day(trip.until)}${days ? ` (${days} ${days === 1 ? "day" : "days"})` : ""}`,
      "",
      `Name: ${get("name")}`,
      `Reach me on: ${get("reach")}`,
    ];
    if (get("notes")) lines.push("", get("notes"));
    const text = lines.join("\n");

    const via = (event.nativeEvent as SubmitEvent).submitter?.getAttribute("value") === "email" ? "email" : "whatsapp";
    if (via === "email") window.location.href = mailto(`Car hire request: ${shown.model}, ${trip.from} to ${trip.until}`, text);
    else window.open(whatsapp(text), "_blank", "noopener,noreferrer");
    setSent(via);
  }

  const photo = shown ? FLEET_PHOTOS[shown.slug] : null;

  return (
    <dialog
      ref={sheet}
      aria-labelledby="sheet-title"
      onClose={onClose}
      // a click that lands on the dialog itself, not its contents, came from the dimmed backdrop
      onClick={(event) => {
        if (event.target === event.currentTarget) event.currentTarget.close();
      }}
      className="hire-sheet m-0 mt-auto max-h-[92dvh] w-full max-w-none overflow-y-auto overscroll-contain rounded-t-[1.75rem] bg-[#fbf8f2] p-0 text-bark shadow-[0_-24px_60px_-24px_rgba(0,0,0,0.45)] sm:mt-0 sm:ml-auto sm:h-dvh sm:max-h-none sm:w-[31rem] sm:rounded-none sm:rounded-l-[1.75rem]"
    >
      {shown && photo && (
        <div className="flex min-h-full flex-col">
          <div className="relative h-44 shrink-0 sm:h-56">
            <Image src={photo.src} alt="" fill sizes="(min-width: 640px) 31rem, 100vw" className="object-cover" />
            <div aria-hidden className="absolute inset-0 bg-linear-to-t from-black/45 to-black/0 to-55%" />
            <button
              type="button"
              onClick={() => sheet.current?.close()}
              aria-label="Close"
              className="absolute right-3.5 top-3.5 grid size-10 place-items-center rounded-full bg-black/35 text-white ring-1 ring-white/25 backdrop-blur-md transition-colors hover:bg-black/55 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
              <svg viewBox="0 0 24 24" aria-hidden className="w-4" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round">
                <path d="M6 6l12 12M18 6 6 18" />
              </svg>
            </button>
            <div className="absolute inset-x-6 bottom-4 text-dusk sm:inset-x-7">
              <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-dusk/75">{shown.kind}</p>
              <h2 id="sheet-title" className="mt-1 font-display text-[1.9rem] leading-none">
                {shown.model}
              </h2>
            </div>
          </div>

          <form onSubmit={send} className="flex flex-1 flex-col gap-5 p-6 sm:p-7">
            <p className="text-sm text-bark/60">
              {days ? `${days} ${days === 1 ? "day" : "days"} · ` : ""}
              {driving} · {shown.seats} passengers + driver
            </p>

            <fieldset>
              <legend className={label}>Driving</legend>
              <DrivingToggle
                value={trip.driving}
                onChange={(next) => onTrip({ ...trip, driving: next })}
                lockTo={shown.driverOnly ? "With a driver" : undefined}
                className="mt-1.5"
              />
              {shown.driverOnly && <p className="mt-2 text-xs text-bark/55">This one always goes out with one of our drivers.</p>}
            </fieldset>

            <div className="grid grid-cols-2 gap-3">
              <label className={label}>
                Pick-up date
                <input type="date" required value={trip.from} onChange={edit("from")} className={field} />
              </label>
              <label className={label}>
                Return date
                <input type="date" required min={trip.from || undefined} value={trip.until} onChange={edit("until")} className={field} />
              </label>
            </div>

            <div className="grid grid-cols-[1fr_7.5rem] gap-3">
              <label className={label}>
                Pick-up place
                <input required value={trip.place} onChange={edit("place")} placeholder="JKIA, a hotel, an address…" className={field} />
              </label>
              <label className={label}>
                Time
                <input type="time" name="time" className={field} />
              </label>
            </div>

            <div className="grid gap-3 sm:grid-cols-2">
              <label className={label}>
                Your name
                <input name="name" required autoComplete="name" className={field} />
              </label>
              <label className={label}>
                Phone or email
                <input name="reach" required autoComplete="email" className={field} />
              </label>
            </div>

            <label className={label}>
              Anything else
              <textarea name="notes" rows={3} placeholder="Passengers, a child seat, where you’re heading…" className={`${field} resize-y`} />
            </label>

            <div className="mt-auto pt-2">
              <button
                type="submit"
                value="whatsapp"
                className="flex w-full items-center justify-center gap-2.5 rounded-full bg-[#25d366] px-5 py-3.5 text-sm font-semibold text-[#052e16] transition-colors hover:bg-[#4ae085] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-canopy"
              >
                <svg viewBox="0 0 24 24" aria-hidden className="w-[18px]" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round">
                  <path d="M4.5 19.5 5.6 16A7.8 7.8 0 1 1 8.4 18.6z" />
                  <path d="M9.3 9.2c.2 1.9 1.6 3.4 3.5 4.1l.9-.9 1.6.7v1.2c-3 .3-6.6-2.9-6.9-6l1.3-.1.6 1z" strokeWidth="1.2" />
                </svg>
                Send the request on WhatsApp
              </button>
              <button type="submit" value="email" className="mt-2 w-full rounded-full py-2.5 text-sm font-medium text-bark/70 transition-colors hover:text-bark">
                Email it instead
              </button>
              <p aria-live="polite" className="mt-2 text-center text-xs text-pretty text-bark/55">
                {sent ? SENT_NOTE[sent] : "Nothing is booked until we’ve confirmed the car and the price with you."}
              </p>
            </div>
          </form>
        </div>
      )}
    </dialog>
  );
}
