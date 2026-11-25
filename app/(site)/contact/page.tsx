import type { Metadata } from "next";
import Link from "next/link";
import { CONTACT } from "../../site";
import EnquiryForm from "./enquiry-form";

export const metadata: Metadata = {
  title: "Contact & enquiries",
  description: `Plan a safari, tour, airport transfer or hotel stay with Myles. Call ${CONTACT.phone}, any hour, or send an enquiry.`,
};

export default function ContactPage() {
  return (
    <section className="flex-1 bg-[#07160d] bg-[radial-gradient(ellipse_at_85%_0%,rgba(44,106,47,0.55),transparent_55%)] text-dusk">
      <div className="mx-auto grid max-w-7xl gap-y-14 px-5 pb-24 pt-16 md:grid-cols-12 md:gap-x-10 md:px-10 md:pb-32 md:pt-24">
        <div className="md:col-span-5">
          <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-sage">Plan a trip</p>
          <h1 className="mt-5 text-balance font-display text-[clamp(2.3rem,4.6vw,4rem)] leading-[0.98] tracking-[-0.02em]">
            Tell us where. <em className="text-sage">We’ll sort the how.</em>
          </h1>
          <p className="mt-6 max-w-sm text-dusk/70">
            A safari, a tour, an airport pickup or a hotel. Send the rough idea and we’ll come back with a plan and a clear quote.
          </p>
          <p className="mt-4 text-sm text-dusk/60">
            Just need a vehicle?{" "}
            <Link href="/car-hire" className="font-medium text-sage underline underline-offset-4 hover:text-dusk">
              Go to car hire
            </Link>
          </p>

          <dl className="mt-12 space-y-7">
            <div>
              <dt className="text-[11px] uppercase tracking-[0.16em] text-dusk/50">Call us, 24/7</dt>
              <dd className="mt-1.5">
                <a href={CONTACT.tel} className="font-display text-[clamp(1.7rem,3vw,2.3rem)] tabular-nums leading-none hover:text-sage">
                  {CONTACT.phone}
                </a>
              </dd>
            </div>
            <div>
              <dt className="text-[11px] uppercase tracking-[0.16em] text-dusk/50">Email</dt>
              <dd className="mt-1.5">
                <a
                  href={`mailto:${CONTACT.email}`}
                  className="break-all text-dusk/90 underline decoration-white/25 underline-offset-4 hover:decoration-sage"
                >
                  {CONTACT.email}
                </a>
              </dd>
            </div>
            <div className="flex gap-12">
              <div>
                <dt className="text-[11px] uppercase tracking-[0.16em] text-dusk/50">Based in</dt>
                <dd className="mt-1.5 text-dusk/90">{CONTACT.city}</dd>
              </div>
              <div>
                <dt className="text-[11px] uppercase tracking-[0.16em] text-dusk/50">Covering</dt>
                <dd className="mt-1.5 text-dusk/90">Kenya &amp; East Africa</dd>
              </div>
            </div>
          </dl>
        </div>

        <div className="md:col-span-7 md:col-start-6 lg:col-span-6 lg:col-start-7">
          <EnquiryForm />
        </div>
      </div>
    </section>
  );
}
