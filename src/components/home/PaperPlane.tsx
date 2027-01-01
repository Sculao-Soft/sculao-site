import type { CSSProperties } from "react";

/** O voo, nas medidas da fotografia (354 x 643): sai de trás da folha, dá uma volta e passa por trás da cabeça. */
const FLIGHT =
  "M400 96C372 30 318 8 292 40S306 104 326 74 286 8 196 14 40 58 -52 24";

/** Um avião feito de uma folha do caderno, com o rasto a tracejado. */
export function PaperPlane() {
  return (
    <svg
      className="hero-flight"
      viewBox="0 0 354 643"
      aria-hidden="true"
      style={{ "--flight": `path("${FLIGHT}")` } as CSSProperties}
    >
      <mask id="flight-trail" maskUnits="userSpaceOnUse" x="-140" y="-60" width="560" height="260">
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
