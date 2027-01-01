import type { CSSProperties } from "react";

/** O voo, à escala da fotografia (408 x 643): sai de trás da folha, dá uma volta e passa por trás da cabeça. */
const FLIGHT =
  "M454 96C426 30 372 8 346 40S360 104 380 74 340 8 250 14 94 58 2 24";

/** Um avião feito de uma folha do caderno, com o rasto a tracejado. */
export function PaperPlane() {
  return (
    <svg
      className="hero-flight"
      viewBox="0 0 408 643"
      aria-hidden="true"
      style={{ "--flight": `path("${FLIGHT}")` } as CSSProperties}
    >
      <mask id="flight-trail" maskUnits="userSpaceOnUse" x="-86" y="-60" width="560" height="260">
        <path className="hero-flight-trail" d={FLIGHT} pathLength={1} />
      </mask>
      <path
        d={FLIGHT}
        fill="none"
        stroke="#fff"
        strokeWidth={2.5}
        strokeLinecap="round"
        strokeDasharray="1 9"
        mask="url(#flight-trail)"
      />
      <g className="hero-plane">
        <path d="M34 0L-34 -25L-20 0Z" fill="#fffdfa" />
        <path d="M34 0L-20 0L-28 20Z" fill="#fff" />
        <path d="M34 0L-20 0L-22 10Z" fill="#e6d8c6" />
      </g>
    </svg>
  );
}
