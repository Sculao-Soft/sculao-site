import { useId } from "react";

interface BrandMarkProps {
  size?: number;
  /** `mono`: recortado na cor do texto, com os pontos transparentes. */
  tone?: "color" | "mono";
}

const DOTS = [
  [16, 10.2],
  [21.8, 16],
  [16, 21.8],
  [10.2, 16],
] as const;

/** O símbolo da aplicação: círculo com quatro pontos (`icon.svg`). */
export function BrandMark({ size = 32, tone = "color" }: BrandMarkProps) {
  const id = useId();
  const dots = DOTS.map(([cx, cy]) => (
    <circle key={`${cx}-${cy}`} cx={cx} cy={cy} r="2.65" />
  ));
  return (
    <svg width={size} height={size} viewBox="0 0 32 32" aria-hidden="true">
      {tone === "mono" ? (
        <>
          <mask id={id}>
            <circle cx="16" cy="16" r="15" fill="#fff" />
            <g fill="#000">{dots}</g>
          </mask>
          <rect width="32" height="32" fill="currentColor" mask={`url(#${id})`} />
        </>
      ) : (
        <>
          <defs>
            <linearGradient
              id={id}
              x1="4"
              y1="2"
              x2="28"
              y2="30"
              gradientUnits="userSpaceOnUse"
            >
              <stop offset="0" stopColor="var(--sc-brand-light)" />
              <stop offset=".55" stopColor="var(--sc-brand-mid)" />
              <stop offset="1" stopColor="var(--sc-brand-end)" />
            </linearGradient>
          </defs>
          <circle cx="16" cy="16" r="15" fill={`url(#${id})`} />
          <g fill="#fff">{dots}</g>
        </>
      )}
    </svg>
  );
}
