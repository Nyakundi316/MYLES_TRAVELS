// Stand-in for the logo's flat-topped acacia until the real artwork is dropped into /public.
export default function AcaciaMark({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 64 48" aria-hidden className={className} fill="currentColor">
      <ellipse cx="32" cy="14.5" rx="28" ry="4.6" />
      <ellipse cx="13" cy="12" rx="9" ry="4.8" />
      <ellipse cx="24.5" cy="8.6" rx="9.5" ry="5.4" />
      <ellipse cx="38" cy="8" rx="10.5" ry="5.6" />
      <ellipse cx="50.5" cy="11" rx="9" ry="4.8" />
      <g fill="none" stroke="currentColor" strokeLinecap="round">
        <path d="M31.5 47.5c.7-6.5.5-12.5-1.3-18.5" strokeWidth="2.6" />
        <path d="M30.4 30.5C27 27 22.5 23 17 17.5M30.6 32c2.8-5 6.8-10 12.4-14.6M30.2 27c0-3.4 1-6.8 3.2-10M33.2 22.5c3.3-1.2 7.2-3 10.8-5.2M25.5 25c-1.6-2.4-2.2-5-1.8-7.8" strokeWidth="1.5" />
      </g>
    </svg>
  );
}
