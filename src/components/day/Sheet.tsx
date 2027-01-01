"use client";

import type { FocusEvent, ReactNode } from "react";
import * as m from "motion/react-m";
import { Icon } from "@/components/ui/Icon";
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
            <div className="person">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={person.photo.src}
                width={person.photo.width}
                height={person.photo.height}
                alt={person.alt}
                loading="lazy"
              />
              <m.p
                data-reveal
                className="answer"
                initial={{ opacity: 0, scale: 1.5, rotate: 8 }}
                whileInView={{ opacity: 1, scale: 1, rotate: 0 }}
                viewport={{ once: true, margin: "0px 0px -45% 0px" }}
                transition={{ type: "spring", stiffness: 260, damping: 19 }}
              >
                {person.answer}
              </m.p>
            </div>
          )}
          {children}
        </div>
      </div>
    </section>
  );
}
