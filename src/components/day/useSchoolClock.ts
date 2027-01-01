import { useCallback, useEffect, useState, type RefObject } from "react";
import { useMotionValue, useMotionValueEvent, useScroll } from "motion/react";
import { DAY_ENDS, PERIODS } from "./periods";

const HOURS = [...PERIODS.map(({ starts }) => starts), DAY_ENDS];

/**
 * O tempo passa com a descida da página: cada folha chega à barra à hora a que
 * começa. As marcas ficam fora das folhas porque estas prendem ao alto do ecrã.
 */
export function useSchoolClock(dayRef: RefObject<HTMLElement | null>) {
  const { scrollY } = useScroll();
  const minutes = useMotionValue(HOURS[0]);
  /** A folha aberta, ou `null` antes do primeiro tempo. */
  const [now, setNow] = useState<number | null>(null);

  const read = useCallback(() => {
    const day = dayRef.current;
    if (!day) return;
    const bar = day.querySelector<HTMLElement>(".day-bar")?.offsetHeight ?? 0;
    const tops = Array.from(
      day.querySelectorAll(".day-mark"),
      (mark) => mark.getBoundingClientRect().top - bar
    );
    const open = tops.findLastIndex((top) => top <= 1);
    if (open < 0) minutes.set(HOURS[0]);
    else if (open === tops.length - 1) minutes.set(HOURS[open]);
    else {
      const passed = Math.max(0, -tops[open] / (tops[open + 1] - tops[open]));
      minutes.set(HOURS[open] + (HOURS[open + 1] - HOURS[open]) * passed);
    }
    // O separador muda quando a folha nova já ocupa metade do ecrã.
    const half = tops
      .slice(0, PERIODS.length)
      .findLastIndex((top) => top <= window.innerHeight * 0.45);
    setNow(half < 0 ? null : half);
  }, [dayRef, minutes]);

  useMotionValueEvent(scrollY, "change", read);
  useEffect(() => {
    window.addEventListener("resize", read);
    return () => window.removeEventListener("resize", read);
  }, [read]);

  return { minutes, now };
}
