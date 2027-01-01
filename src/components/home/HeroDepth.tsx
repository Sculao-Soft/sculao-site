"use client";

import type { PointerEvent, ReactNode } from "react";
import {
  useMotionValue,
  useReducedMotion,
  useSpring,
  type MotionStyle,
} from "motion/react";
import * as m from "motion/react-m";

const SOFT = { stiffness: 120, damping: 18 } as const;

/**
 * Segue o rato e deixa a posição em `--x` e `--y` (de -0,5 a 0,5). Cada peça
 * escolhe no CSS quanto se mexe: a que está mais perto mexe mais.
 */
export function HeroDepth({ children }: { children: ReactNode }) {
  const still = useReducedMotion();
  const pointerX = useMotionValue(0);
  const pointerY = useMotionValue(0);
  const x = useSpring(pointerX, SOFT);
  const y = useSpring(pointerY, SOFT);

  function follow(event: PointerEvent<HTMLElement>) {
    if (still || event.pointerType !== "mouse") return;
    pointerX.set(event.clientX / window.innerWidth - 0.5);
    pointerY.set(event.clientY / window.innerHeight - 0.5);
  }

  function settle() {
    pointerX.set(0);
    pointerY.set(0);
  }

  return (
    <m.section
      className="hero"
      style={{ "--x": x, "--y": y } as MotionStyle}
      onPointerMove={follow}
      onPointerLeave={settle}
    >
      {children}
    </m.section>
  );
}
