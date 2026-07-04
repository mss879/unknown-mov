/*
  The mark: the circle (endurance loop), the rising form (climb, sunrise),
  the lower cuts (cadence, repeated sessions), the dot (the pause before motion).
  Black on light. White on black. Nothing else.
*/
export default function LogoMark({ className = "h-6 w-6" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 48 48"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <circle cx="24" cy="24" r="20.5" stroke="currentColor" strokeWidth="2.6" />
      <path d="M15 32.5 L30.5 17" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" />
      <path d="M17 37.5 H26" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" />
      <circle cx="33.5" cy="13.8" r="2.7" fill="currentColor" />
    </svg>
  );
}
