"use client";

import { useState } from "react";
import { AnimatePresence } from "motion/react";
import * as m from "motion/react-m";
import { Icon } from "@/components/ui/Icon";
import { STUDENT } from "./periods";

const CLASSMATES = [
  { name: "Adão Sebastião", mac: 17, test: 10.5 },
  { name: "Beatriz Kapito", mac: 12, test: 12 },
] as const;

const TOP = 20;
const PASS = 10;

/** A conta do Sculão na 7.ª classe: MAC e prova a 50%, e o meio valor sobe. */
const average = (mac: number, test: number) => Math.floor((mac + test) / 2 + 0.5);

const mark = (value: number) => String(value).replace(".", ",");

interface StepperProps {
  name: string;
  value: number;
  onChange: (value: number) => void;
}

function Stepper({ name, value, onChange }: StepperProps) {
  return (
    <div role="group" aria-label={`${name} da Ana`} className="marks-stepper">
      <button
        type="button"
        aria-label={`Baixar: ${name}`}
        disabled={value === 0}
        onClick={() => onChange(value - 1)}
      >
        <Icon name="minus" size={18} strokeWidth={2.4} />
      </button>
      <output>{mark(value)}</output>
      <button
        type="button"
        aria-label={`Subir: ${name}`}
        disabled={value === TOP}
        onClick={() => onChange(value + 1)}
      >
        <Icon name="plus" size={18} strokeWidth={2.4} />
      </button>
    </div>
  );
}

/** A mini-pauta da 7ª A: o visitante muda uma nota e a média acompanha. */
export function MarkSheet() {
  const [mac, setMac] = useState(13);
  const [test, setTest] = useState(16);
  const result = average(mac, test);
  const passed = result >= PASS;

  return (
    <div className="marks">
      <p className="marks-title">
        <strong>Mini-pauta da 7ª A</strong>
        Biologia, 1.º trimestre
      </p>
      <div className="marks-head" aria-hidden="true">
        <span>Aluno</span>
        <span>MAC</span>
        <span>Prova</span>
        <span>Média</span>
      </div>
      <div className="marks-row marks-ana">
        <p>
          <mark>{STUDENT}</mark>
        </p>
        <Stepper name="MAC" value={mac} onChange={setMac} />
        <Stepper name="Prova" value={test} onChange={setTest} />
        <p className="marks-average" data-passed={passed} aria-live="polite">
          <span className="sr-only">Média da Ana: </span>
          <AnimatePresence mode="popLayout" initial={false}>
            <m.span
              key={result}
              initial={{ y: "70%", opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: "-70%", opacity: 0 }}
              transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
            >
              {result}
            </m.span>
          </AnimatePresence>
        </p>
      </div>
      {CLASSMATES.map(({ name, mac: left, test: right }) => (
        <div key={name} className="marks-row" aria-hidden="true">
          <p>{name}</p>
          <p>{mark(left)}</p>
          <p>{mark(right)}</p>
          <p>
            <strong>{average(left, right)}</strong>
          </p>
        </div>
      ))}
    </div>
  );
}
