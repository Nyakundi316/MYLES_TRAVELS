"use client";

import { useState, type FormEvent } from "react";
import { CONTACT, mailto } from "../../site";

// Vehicle-only requests go through the car hire page instead.
const NEEDS = ["Safari", "Tour package", "Airport transfer", "Corporate travel", "Hotel booking or advice", "Something else"];

const field =
  "mt-2 w-full rounded-xl bg-white/6 px-4 py-3 text-dusk ring-1 ring-white/15 outline-none transition placeholder:text-dusk/35 focus:bg-white/10 focus:ring-2 focus:ring-sage";

export default function EnquiryForm() {
  const [sent, setSent] = useState(false);

  function compose(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const get = (key: string) => String(data.get(key) ?? "").trim();
    const need = get("need");

    const lines = [`Name: ${get("name")}`, `Reach me on: ${get("reach")}`, `Looking for: ${need}`];
    if (get("when")) lines.push(`When: ${get("when")}`);
    if (get("people")) lines.push(`Travellers: ${get("people")}`);
    const notes = get("notes");
    const body = notes ? `${lines.join("\n")}\n\n${notes}` : lines.join("\n");

    const subject = `${need} enquiry from ${get("name")}`;
    window.location.href = mailto(subject, body);
    setSent(true);
  }

  return (
    <form onSubmit={compose} className="rounded-3xl bg-white/4 p-6 ring-1 ring-white/10 backdrop-blur-sm sm:p-8">
      <div className="grid gap-5 sm:grid-cols-2">
        <label className="text-sm text-dusk/80">
          Your name
          <input name="name" required autoComplete="name" className={field} />
        </label>
        <label className="text-sm text-dusk/80">
          Phone or email
          <input name="reach" required autoComplete="email" className={field} />
        </label>

        <label className="text-sm text-dusk/80 sm:col-span-2">
          What do you need?
          <select name="need" required defaultValue="Safari" className={`${field} appearance-none`}>
            {NEEDS.map((need) => (
              <option key={need} className="bg-thicket">
                {need}
              </option>
            ))}
          </select>
        </label>

        <label className="text-sm text-dusk/80">
          When
          <input name="when" placeholder="e.g. 12–18 Aug" className={field} />
        </label>
        <label className="text-sm text-dusk/80">
          How many travelling
          <input name="people" type="number" min={1} inputMode="numeric" placeholder="2" className={field} />
        </label>

        <label className="text-sm text-dusk/80 sm:col-span-2">
          Anything else
          <textarea
            name="notes"
            rows={4}
            placeholder="Where you’d like to go, flight times, the vehicle you have in mind…"
            className={`${field} resize-y`}
          />
        </label>
      </div>

      <div className="mt-7 flex flex-wrap items-center gap-x-5 gap-y-3">
        <button
          type="submit"
          className="rounded-full bg-sage px-6 py-3 text-sm font-semibold text-thicket transition-colors hover:bg-shell focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sage"
        >
          Send enquiry
        </button>
        <p aria-live="polite" className="text-xs text-dusk/55">
          {sent ? (
            <>
              Your mail app should have opened. Nothing happened? Email{" "}
              <a href={`mailto:${CONTACT.email}`} className="underline underline-offset-2">
                {CONTACT.email}
              </a>
            </>
          ) : (
            "Opens your email app with everything filled in."
          )}
        </p>
      </div>
    </form>
  );
}
