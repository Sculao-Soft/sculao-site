"use client";

import type { FocusEvent, ReactNode } from "react";
import { Icon } from "@/components/ui/Icon";
import { Person } from "@/components/ui/Person";
import type { Period } from "./periods";

interface SheetProps {
  period: Period;
  /** A parte viva da folha: o que o visitante vê acontecer ou experimenta. */
  children: ReactNode;
}

const clockTime = (minutes: number) =>
  `${String(Math.floor(minutes / 60)).padStart(2, "0")}h${String(minutes % 60).padStart(2, "0")}`;

/** Com o teclado chega-se a botões de uma folha já tapada: volta-se ao começo dela. */
function uncover({ currentTarget: sheet, target }: FocusEvent<HTMLElement>) {
  if (getComputedStyle(sheet).position === "sticky" && target.matches(":focus-visible"))
    sheet.previousElementSibling?.scrollIntoView();
}

/** Uma folha do dossier: a pergunta do recado, a resposta e quem a dá. */
export function Sheet({ period, children }: SheetProps) {
  const { key, place, starts, question, title, text, points, legal, person } = period;
  const titleId = `folha-${key}`;
  return (
    <section
      className="sheet"
      data-period={key}
      aria-labelledby={titleId}
      onFocus={uncover}
    >
      <div className="sheet-in">
        <div className="sheet-copy">
          <p className="sheet-when">
            {clockTime(starts)}, {place}
          </p>
          <p className="note">{question}</p>
          <h3 id={titleId}>{title}</h3>
          <p className="sheet-text">{text}</p>
          <ul className="sheet-points">
            {points.map((point) => (
              <li key={point}>
                <Icon name="tick" strokeWidth={2.4} />
                {point}
              </li>
            ))}
          </ul>
          {legal && <p className="sheet-legal">{legal}</p>}
        </div>
        <div className="sheet-stage">
          {person && (
            <Person photo={person.photo} alt={person.alt} answer={person.answer} />
          )}
          {children}
        </div>
      </div>
    </section>
  );
}
