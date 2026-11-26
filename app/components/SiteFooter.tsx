import Image from "next/image";
import Link from "next/link";
import logo from "@/public/brand/myles-logo.png";
import { BUSINESS, CONTACT, NAV } from "../site";

// Cached so the copyright year doesn't count as request-time data under cacheComponents.
export default async function SiteFooter() {
  "use cache";
  return (
    <footer className="border-t border-white/10 bg-[#050f08] text-dusk/70">
      <div className="mx-auto flex max-w-7xl flex-col gap-12 px-5 pb-10 pt-16 md:flex-row md:justify-between md:px-10">
        {/* the whole logo, lettering and all: its navy and black type only reads on a light card */}
        <Link href="/" className="self-start rounded-2xl bg-dusk p-4">
          <Image src={logo} alt={BUSINESS} sizes="160px" className="w-40" />
        </Link>

        <div className="grid grid-cols-2 gap-x-16 gap-y-2 text-sm sm:grid-cols-[auto_auto]">
          <nav aria-label="Footer" className="flex flex-col gap-2">
            {NAV.map(({ href, label }) => (
              <Link key={href} href={href} className="hover:text-dusk">
                {label}
              </Link>
            ))}
            <Link href="/contact" className="hover:text-dusk">
              Contact
            </Link>
            <Link href="/car-hire" className="mt-2 font-medium text-sage hover:text-dusk">
              Car hire →
            </Link>
          </nav>
          <address className="flex flex-col gap-2 not-italic">
            <a href={CONTACT.tel} className="tabular-nums hover:text-dusk">{CONTACT.phone}</a>
            <a href={`mailto:${CONTACT.email}`} className="break-all hover:text-dusk">{CONTACT.email}</a>
            <span>{CONTACT.city}</span>
          </address>
        </div>
      </div>
      <p className="mx-auto max-w-7xl border-t border-white/5 px-5 py-6 text-xs text-dusk/40 md:px-10">
        © {new Date().getFullYear()} {BUSINESS}. Photos from Wikimedia Commons, credited where they appear.
      </p>
    </footer>
  );
}
