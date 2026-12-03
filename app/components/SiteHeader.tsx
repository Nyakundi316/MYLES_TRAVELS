"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, MotionConfig, motion, useMotionValueEvent, useScroll } from "motion/react";
import emblem from "@/public/brand/myles-emblem.png";
import { BUSINESS, CONTACT, NAV } from "../site";

// The highlight behind whichever nav link is under the pointer. `glide` is false when it was
// hidden, so it reappears on the new link instead of sliding over from the last one.
type Pill = { x: number; width: number; on: boolean; glide: boolean };

const settle = "ease-[cubic-bezier(0.22,1,0.36,1)]";

// `overlay` floats it over the home page, clear above the hero photos; everywhere else it starts
// as a solid bar that sticks. Either way it frosts over as soon as the page moves.
export default function SiteHeader({ overlay = false }: { overlay?: boolean }) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);

  const [scrolled, setScrolled] = useState(false);
  // Over the journey the frost stays thin so the photos read through it. Once the paper-coloured
  // sections slide under, it darkens so the light text keeps its contrast.
  const [pastHero, setPastHero] = useState(false);
  const { scrollY } = useScroll();
  useMotionValueEvent(scrollY, "change", (y) => {
    setScrolled(y > 12);
    if (!overlay) return;
    const hero = document.getElementById("journey");
    setPastHero(!!hero && y > hero.offsetTop + hero.offsetHeight - 80);
  });
  const frosted = scrolled || open;
  const tint = overlay ? (pastHero ? "bg-[#07160d]/72" : "bg-black/25") : "bg-thicket/75";

  const links = useRef(new Map<string, HTMLAnchorElement>());
  const [pill, setPill] = useState<Pill>({ x: 0, width: 0, on: false, glide: false });
  const point = (href: string | null) => {
    const link = href ? links.current.get(href) : undefined;
    setPill((p) => (link ? { x: link.offsetLeft, width: link.offsetWidth, on: true, glide: p.on } : { ...p, on: false }));
  };

  return (
    <MotionConfig reducedMotion="user">
      <header
        className={`${overlay ? "fixed inset-x-0" : "sticky"} top-0 z-50 border-b text-dusk transition-colors duration-500 ${
          overlay && !frosted ? "border-transparent" : "border-white/10"
        } ${overlay || frosted ? "" : "bg-thicket"}`}
      >
        {/* the frost fades in rather than switching on, so the blur never pops */}
        <div
          aria-hidden
          className={`pointer-events-none absolute inset-0 -z-10 shadow-[0_14px_34px_-22px_rgba(0,0,0,0.7)] backdrop-blur-xl backdrop-saturate-150 transition-[opacity,background-color] duration-500 ${tint} ${
            frosted ? "opacity-100" : "opacity-0"
          }`}
        />

        {/* from md up, two equal outer columns keep the nav centred on the page, not between logo and buttons */}
        <div
          className={`flex items-center gap-6 px-5 transition-[padding] duration-500 md:grid md:grid-cols-[1fr_auto_1fr] md:px-10 lg:gap-10 ${
            overlay && !frosted ? "py-5 md:py-7" : "py-3.5 md:py-4"
          }`}
        >
          <Link
            href="/"
            onClick={close}
            aria-label={`${BUSINESS}, home`}
            // the artwork was drawn on white, so it brings a scrap of paper with it onto the dark bar
            className="group shrink-0 justify-self-start rounded-xl bg-dusk px-1.5 py-1 shadow-[0_10px_24px_-12px_rgba(0,0,0,0.8)]"
          >
            <Image src={emblem} alt="" sizes="56px" loading="eager" className="w-14 origin-[28%_90%] motion-safe:group-hover:animate-sway" />
          </Link>

          <nav aria-label="Primary" onMouseLeave={() => point(null)} className="relative hidden items-center text-sm md:flex">
            <motion.span
              aria-hidden
              initial={false}
              animate={{ x: pill.x, width: pill.width, opacity: pill.on ? 1 : 0 }}
              transition={
                pill.glide
                  ? { type: "spring", stiffness: 520, damping: 42, opacity: { duration: 0.15 } }
                  : { duration: 0, opacity: { duration: 0.22 } }
              }
              className="absolute inset-y-0 left-0 rounded-full bg-white/14 ring-1 ring-white/20 backdrop-blur-sm"
            />
            {NAV.map(({ href, label }) => {
              const here = pathname === href;
              return (
                <Link
                  key={href}
                  href={href}
                  ref={(node) => {
                    if (node) links.current.set(href, node);
                    return () => {
                      links.current.delete(href);
                    };
                  }}
                  onMouseEnter={() => point(href)}
                  onFocus={() => point(href)}
                  onBlur={() => point(null)}
                  aria-current={here ? "page" : undefined}
                  className={`relative rounded-full px-3.5 py-2 transition-colors duration-200 hover:text-dusk focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sage/70 ${
                    here ? "text-dusk" : "text-dusk/70"
                  }`}
                >
                  {label}
                  {here && <span aria-hidden className="absolute bottom-0.5 left-1/2 size-1 -translate-x-1/2 rounded-full bg-sage" />}
                </Link>
              );
            })}
          </nav>

          <div className="ml-auto flex items-center gap-3 justify-self-end md:gap-4">
            <a
              href={CONTACT.tel}
              className="group mr-1 hidden items-center gap-2 text-sm tabular-nums text-dusk/80 transition-colors hover:text-dusk lg:inline-flex"
            >
              <svg
                viewBox="0 0 24 24"
                aria-hidden
                className="w-[15px] origin-[55%_45%] motion-safe:group-hover:animate-ring"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.7"
                strokeLinejoin="round"
              >
                <path d="M7.2 3.8 5 4c-.7.1-1.2.7-1.2 1.4.3 7.8 6.9 14.4 14.8 14.8.7 0 1.3-.5 1.4-1.2l.2-2.2c.1-.6-.3-1.1-.9-1.3l-3-.9c-.5-.1-1 0-1.3.4l-1.3 1.4a12.4 12.4 0 0 1-5.1-5.1L10 9.9c.4-.3.5-.8.4-1.3l-.9-3c-.2-.6-.7-1-1.3-.9Z" />
              </svg>
              <span className="bg-[linear-gradient(currentColor,currentColor)] bg-[length:0%_1px] bg-left-bottom bg-no-repeat pb-px transition-[background-size] duration-300 ease-out group-hover:bg-[length:100%_1px]">
                {CONTACT.phone}
              </span>
            </a>
            <CarHireLink
              onClick={close}
              // max-sm:, not `hidden sm:inline-flex`: the link's own inline-flex lands later in the CSS and would win
              className={`px-4 py-2.5 max-sm:hidden ${pathname === "/car-hire" ? "bg-dusk/15 ring-dusk" : ""}`}
            />
            <Link
              href="/contact"
              onClick={close}
              className="group relative overflow-hidden whitespace-nowrap rounded-full bg-dusk px-4 py-2.5 text-sm font-medium text-ink transition-colors duration-300 hover:bg-ember focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-dusk"
            >
              {/* the label rolls up and comes back round with an arrow */}
              <span
                className={`block transition-transform duration-300 ${settle} group-hover:-translate-y-[150%] group-focus-visible:-translate-y-[150%] motion-reduce:transition-none`}
              >
                Plan a trip
              </span>
              <span
                aria-hidden
                className={`absolute inset-0 grid translate-y-[150%] place-items-center transition-transform duration-300 ${settle} group-hover:translate-y-0 group-focus-visible:translate-y-0 motion-reduce:transition-none`}
              >
                Plan a trip →
              </span>
            </Link>
            <button
              type="button"
              onClick={() => setOpen((v) => !v)}
              aria-expanded={open}
              aria-controls="site-menu"
              aria-label={open ? "Close menu" : "Open menu"}
              className="grid size-10 place-items-center rounded-full ring-1 ring-white/25 transition hover:bg-white/10 hover:ring-white/50 md:hidden"
            >
              <span className="relative block h-3 w-4">
                <span className={`absolute left-0 h-px w-4 bg-current transition-transform ${open ? "top-1.5 rotate-45" : "top-0"}`} />
                <span className={`absolute left-0 h-px w-4 bg-current transition-transform ${open ? "top-1.5 -rotate-45" : "top-3"}`} />
              </span>
            </button>
          </div>
        </div>

        <AnimatePresence>
          {open && (
            <motion.nav
              id="site-menu"
              aria-label="Mobile"
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
              className="border-t border-white/10 bg-[#07160d]/45 px-5 pb-7 pt-3 md:hidden"
            >
              {[...NAV, { href: "/contact", label: "Contact" }].map(({ href, label }) => (
                <Link
                  key={href}
                  href={href}
                  onClick={close}
                  aria-current={pathname === href ? "page" : undefined}
                  className={`group flex items-center justify-between border-b border-white/8 py-3.5 font-display text-2xl transition-colors hover:text-sage ${
                    pathname === href ? "text-sage" : ""
                  }`}
                >
                  {label}
                  <span aria-hidden className="-translate-x-2 text-base opacity-0 transition duration-300 group-hover:translate-x-0 group-hover:opacity-100">
                    →
                  </span>
                </Link>
              ))}
              <div className="mt-6 flex items-center justify-between gap-4">
                <CarHireLink onClick={close} className="bg-sage px-5 py-3 text-thicket ring-0 hover:bg-shell" />
                <a href={CONTACT.tel} className="text-sm tabular-nums text-dusk/70 transition-colors hover:text-dusk">
                  {CONTACT.phone}
                </a>
              </div>
            </motion.nav>
          )}
        </AnimatePresence>
      </header>
    </MotionConfig>
  );
}

// Car hire lives on its own page; this is the way in from everywhere else. On hover the car pulls forward.
export function CarHireLink({ className = "", onClick }: { className?: string; onClick?: () => void }) {
  return (
    <Link
      href="/car-hire"
      onClick={onClick}
      className={`group inline-flex items-center gap-2 whitespace-nowrap rounded-full text-sm font-medium ring-1 ring-dusk/45 transition duration-300 hover:bg-dusk/10 hover:ring-dusk/80 ${className}`}
    >
      <svg
        viewBox="0 0 24 14"
        aria-hidden
        className="w-5 transition-transform duration-500 ease-[cubic-bezier(0.34,1.56,0.64,1)] motion-safe:group-hover:translate-x-1"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinejoin="round"
      >
        <path d="M2.5 10.5V7.6c0-.6.4-1 1-1.1l3.2-.7 2.7-3c.4-.4.9-.6 1.4-.6h4.3c.6 0 1.1.3 1.5.7l2.6 2.9 2.4.5c.5.1.9.6.9 1.1v3.1h-2" />
        <path d="M9.4 10.5h5.2M2.5 10.5h1.6" />
        <circle cx="6.8" cy="10.7" r="1.9" />
        <circle cx="17.2" cy="10.7" r="1.9" />
      </svg>
      Car hire
    </Link>
  );
}
