import emblem from "@/public/brand/myles-emblem.png";

// The emblem in one flat colour, cut from the artwork's own transparency, for running faint behind
// a section. Tint and place it from outside: a text colour sets the ink, a width sets the size.
export default function LogoWatermark({ className = "" }: { className?: string }) {
  return (
    <span
      aria-hidden
      className={`block bg-current mask-contain mask-center mask-no-repeat ${className}`}
      style={{ maskImage: `url(${emblem.src})`, aspectRatio: `${emblem.width} / ${emblem.height}` }}
    />
  );
}
