/** O símbolo no lugar do «o», como no 2027. Os pontos ficam da cor de trás. */
export function BallLetter({ className = "" }: { className?: string }) {
  return (
    <svg className={`ball-letter ${className}`} viewBox="0 0 30 30" aria-hidden="true">
      <circle cx="15" cy="15" r="15" fill="#fff" />
      <g fill="var(--sc-brand-mid)">
        <circle cx="15" cy="9.2" r="2.65" />
        <circle cx="9.2" cy="15" r="2.65" />
        <circle cx="20.8" cy="15" r="2.65" />
        <circle cx="15" cy="20.8" r="2.65" />
      </g>
    </svg>
  );
}
