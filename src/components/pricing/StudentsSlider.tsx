import type { CSSProperties, KeyboardEvent } from "react";
import { pricing, thousands } from "@/config/pricing";

/** Onde a linha começa, onde muda de preço e onde acaba. */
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

interface StudentsSliderProps {
  students: number;
  position: number;
  /** A bola foi arrastada. */
  onMove: (position: number) => void;
  /** As setas do teclado andam de dez em dez alunos. */
  onStep: (students: number) => void;
}

/** A bola da marca rola pela linha; os números são onde o preço muda. */
export function StudentsSlider({
  students,
  position,
  onMove,
  onStep,
}: StudentsSliderProps) {
  const onKeyDown = (event: KeyboardEvent) => {
    const step = KEYS[event.key];
    if (!step) return;
    event.preventDefault();
    onStep(Math.min(Math.max(students + step, STOPS[0]), STOPS[LENGTH]));
  };

  return (
    <div className="slider" style={{ "--at": position / LENGTH } as CSSProperties}>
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
      <p className="slider-stops" aria-hidden="true">
        {pricing.tiers.map(({ upTo }, index) => (
          <span key={upTo} style={{ "--stop": (index + 1) / LENGTH } as CSSProperties}>
            {thousands(upTo)}
          </span>
        ))}
      </p>
    </div>
  );
}
