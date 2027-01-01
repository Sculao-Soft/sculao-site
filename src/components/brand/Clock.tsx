"use client";

import type { MotionValue } from "motion/react";
import { useTransform } from "motion/react";
import * as m from "motion/react-m";
import { BrandMark } from "./BrandMark";

/**
 * O relógio da escola. Os quatro pontos do símbolo estão nas 12, 3, 6 e 9:
 * só lhe faltavam os ponteiros.
 */
export function Clock({ minutes }: { minutes: MotionValue<number> }) {
  const hour = useTransform(minutes, (value) => value * 0.5);
  const minute = useTransform(minutes, (value) => value * 6);
  return (
    <span className="clock" aria-hidden="true">
      <BrandMark size={64} />
      <m.i className="clock-hour" style={{ rotate: hour }} />
      <m.i className="clock-minute" style={{ rotate: minute }} />
    </span>
  );
}
