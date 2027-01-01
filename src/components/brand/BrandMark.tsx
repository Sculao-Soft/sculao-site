import { useId } from "react";

/** O símbolo da aplicação: círculo laranja com quatro pontos (`icon.svg`). */
export function BrandMark({ size = 32 }: { size?: number }) {
  const gradient = useId();
  return (
    <svg width={size} height={size} viewBox="0 0 32 32" aria-hidden="true">
      <defs>
        <linearGradient
          id={gradient}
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
      <circle cx="16" cy="16" r="15" fill={`url(#${gradient})`} />
      <g fill="#fff">
        <circle cx="16" cy="10.2" r="2.65" />
        <circle cx="21.8" cy="16" r="2.65" fillOpacity=".92" />
        <circle cx="16" cy="21.8" r="2.65" />
        <circle cx="10.2" cy="16" r="2.65" fillOpacity=".92" />
      </g>
    </svg>
  );
}
