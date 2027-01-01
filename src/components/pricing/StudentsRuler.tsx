import type { CSSProperties, KeyboardEvent } from "react";
import { kwanzas, LAST_TIER, pricing, thousands } from "@/config/pricing";

/** Onde a régua começa, onde muda de preço e onde acaba. */
const STOPS = [50, ...pricing.tiers.map(({ upTo }) => upTo), 3_000];
const LENGTH = STOPS.length - 1;

/** Cada escalão ocupa a mesma distância, seja de 300 ou de 1.200 alunos. */
export function studentsAt(position: number): number {
  const index = Math.min(Math.floor(position), LENGTH - 1);
  const from = STOPS[index];
  const students = from + (STOPS[index + 1] - from) * (position - index);
  return Math.round(students / 10) * 10;
}

export function positionOf(students: number): number {
  const index = STOPS.findLastIndex((stop) => students >= stop);
  if (index < 0) return 0;
  if (index >= LENGTH) return LENGTH;
  return index + (students - STOPS[index]) / (STOPS[index + 1] - STOPS[index]);
}

const KEYS: Record<string, number> = {
  ArrowRight: 10,
  ArrowUp: 10,
  ArrowLeft: -10,
  ArrowDown: -10,
  PageUp: 100,
  PageDown: -100,
};

interface StudentsRulerProps {
  students: number;
  position: number;
  /** A bola foi arrastada. */
  onMove: (position: number) => void;
  /** As setas do teclado andam de dez em dez alunos. */
  onStep: (students: number) => void;
}

/** A bola rola pela régua; cada troço é um escalão, com o seu preço. */
export function StudentsRuler({
  students,
  position,
  onMove,
  onStep,
}: StudentsRulerProps) {
  const tier = pricing.tiers.findIndex(({ upTo }) => students <= upTo);

  const onKeyDown = (event: KeyboardEvent) => {
    const step = KEYS[event.key];
    if (!step) return;
    event.preventDefault();
    onStep(Math.min(Math.max(students + step, STOPS[0]), STOPS[LENGTH]));
  };

  return (
    <div className="ruler" style={{ "--at": position / LENGTH } as CSSProperties}>
      <input
        type="range"
        aria-label="Número de alunos"
        aria-valuetext={`${thousands(students)} alunos`}
        min={0}
        max={LENGTH}
        step="any"
        value={position}
        onChange={({ target }) => onMove(target.valueAsNumber)}
        onKeyDown={onKeyDown}
      />
      <dl>
        {pricing.tiers.map(({ upTo, monthly }, index) => (
          <div key={upTo} data-current={index === tier}>
            <dt>até {thousands(upTo)}</dt>
            <dd>{kwanzas(monthly)}</dd>
          </div>
        ))}
        <div data-current={tier < 0}>
          <dt>mais de {thousands(LAST_TIER.upTo)}</dt>
          <dd>proposta</dd>
        </div>
      </dl>
    </div>
  );
}
