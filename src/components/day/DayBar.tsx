import type { MotionValue } from "motion/react";
import { useTransform } from "motion/react";
import * as m from "motion/react-m";
import { Clock } from "@/components/brand/Clock";
import { Icon } from "@/components/ui/Icon";
import { PERIODS } from "./periods";

interface DayBarProps {
  minutes: MotionValue<number>;
  /** A folha aberta, ou `null` antes do primeiro tempo. */
  now: number | null;
}

/** O horário: um separador por tempo e o relógio, presos ao alto do ecrã. */
export function DayBar({ minutes, now }: DayBarProps) {
  const time = useTransform(minutes, (value) => {
    const whole = Math.round(value);
    return `${String(Math.floor(whole / 60)).padStart(2, "0")}h${String(whole % 60).padStart(2, "0")}`;
  });
  return (
    <nav className="day-bar" aria-label="Horário do dia">
      <ol>
        {PERIODS.map(({ key, id, slot, short, place }, index) => (
          <li key={key}>
            <a
              href={`#${id}`}
              className="day-tab"
              data-period={key}
              data-done={now !== null && index < now}
              aria-current={index === now ? "true" : undefined}
            >
              <span className="font-semibold lg:hidden" aria-hidden="true">
                {short}
              </span>
              {slot && <span className="day-slot max-lg:sr-only">{slot}</span>}
              <strong className="max-lg:sr-only">{place}</strong>
              <Icon name="tick" size={18} strokeWidth={2.8} />
            </a>
          </li>
        ))}
      </ol>
      <p className="day-clock">
        <m.span aria-hidden="true">{time}</m.span>
        {/* Montar de novo a cada tempo é o que o faz tocar. */}
        <Clock key={now} minutes={minutes} />
      </p>
    </nav>
  );
}
