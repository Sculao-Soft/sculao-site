"use client";

import { useRef, type CSSProperties } from "react";
import { useScroll, useSpring, type MotionStyle } from "motion/react";
import * as m from "motion/react-m";
import papers from "@/assets/images/dia/secretaria-papelada.webp";
import { PERIODS } from "@/components/day/periods";
import { RiseTitle } from "@/components/motion/RiseTitle";
import { usePinnedNotes } from "./usePinnedNotes";

/**
 * As perguntas de todos os dias, espalhadas pela papelada. Ao descer, arrumam-se
 * por cima dos separadores que lhes respondem; onde cada uma começa está em
 * `asks.css`. Duas vêm do hero (`usePinnedNotes`).
 */
export function EverydayQuestions() {
  const sectionRef = useRef<HTMLElement>(null);
  const listRef = useRef<HTMLOListElement>(null);
  const fall = usePinnedNotes(listRef);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["end end", "end 0.6"],
  });
  const order = useSpring(scrollYProgress, { stiffness: 130, damping: 26 });

  return (
    <section ref={sectionRef} id="todos-os-dias" className="asks">
      <div className="asks-copy">
        <RiseTitle text="Todos os dias, as mesmas perguntas." />
        <p className="section-lead">
          Cada resposta custa uma procura nos papéis, no Excel ou na memória de
          alguém. Veja um dia de aulas em que estão todas à mão.
        </p>
      </div>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        className="asks-person"
        src={papers.src}
        width={papers.width}
        height={papers.height}
        alt="Secretária da escola com as mãos na cabeça, entre duas torres de pastas e papéis."
        loading="lazy"
      />
      <m.ol
        ref={listRef}
        className="asks-notes"
        style={{ "--order": order, "--fall": fall } as MotionStyle}
      >
        {PERIODS.map(({ key, id, question }, index) => (
          <li key={key} data-period={key} style={{ "--i": index } as CSSProperties}>
            <a href={`#${id}`} className="note">
              {question}
            </a>
          </li>
        ))}
      </m.ol>
    </section>
  );
}
