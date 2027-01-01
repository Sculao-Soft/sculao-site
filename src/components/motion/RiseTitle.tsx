"use client";

import * as m from "motion/react-m";
import { Reveal } from "./Reveal";

interface RiseTitleProps {
  text: string;
  /** Fim da frase, na etiqueta inclinada das artes. */
  label?: string;
  tone?: "ink" | "brand";
  className?: string;
}

/** Título de secção: as palavras sobem uma a uma e a etiqueta cai carimbada. */
export function RiseTitle({
  text,
  label,
  tone = "ink",
  className = "",
}: RiseTitleProps) {
  const words = text.split(" ");
  return (
    <h2 className={`section-title ${className}`}>
      <m.span
        initial="hidden"
        whileInView="shown"
        viewport={{ once: true, amount: 0.6 }}
        transition={{ staggerChildren: 0.06 }}
      >
        {words.map((word, index) => (
          <span key={index}>
            <span className="section-word">
              <m.span
                data-reveal
                variants={{ hidden: { y: "110%" }, shown: { y: 0 } }}
                transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
              >
                {word}
              </m.span>
            </span>{" "}
          </span>
        ))}
      </m.span>
      {label && (
        <Reveal
          as="span"
          from="stamp"
          delay={0.3}
          className={`section-label section-label-${tone}`}
        >
          {label}
        </Reveal>
      )}
    </h2>
  );
}
