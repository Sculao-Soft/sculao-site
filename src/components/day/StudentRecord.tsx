"use client";

import { useRef, type CSSProperties } from "react";
import { useInView } from "motion/react";
import portrait from "@/assets/images/dia/aluna-retrato.webp";
import { PencilShape } from "@/components/brand/Pencil";
import { STUDENT } from "./periods";

/** Os papéis onde o nome aparece sem ninguém o voltar a escrever. */
const COPIES = [
  "Lista da turma 7ª A",
  "Propina de Janeiro",
  "Pauta do 1.º trimestre",
  "Declaração",
] as const;

/** O lápis preenche a ficha e o nome segue sozinho para os outros papéis. */
export function StudentRecord() {
  const ref = useRef<HTMLDivElement>(null);
  const seen = useInView(ref, { once: true, amount: 0.7 });
  return (
    <div ref={ref} className="record" data-seen={seen}>
      <div className="record-sheet">
        <p className="record-title">Ficha do aluno</p>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={portrait.src}
          width={portrait.width}
          height={portrait.height}
          alt=""
          loading="lazy"
        />
        <dl>
          <div>
            <dt>Nome completo</dt>
            <dd className="record-name">
              <span data-draw>{STUDENT}</span>
              <i aria-hidden="true">
                <svg viewBox="0 0 406 62">
                  <PencilShape />
                </svg>
              </i>
            </dd>
          </div>
          <div>
            <dt>Classe e turma</dt>
            <dd>
              <span data-draw>7.ª, turma A</span>
            </dd>
          </div>
          <div>
            <dt>Encarregada</dt>
            <dd>
              <span data-draw>Teresa Ngola</span>
            </dd>
          </div>
        </dl>
      </div>
      <ul className="record-copies">
        {COPIES.map((title, index) => (
          <li key={title} style={{ "--i": index } as CSSProperties}>
            {title}
            <mark>{STUDENT}</mark>
          </li>
        ))}
      </ul>
    </div>
  );
}
