"use client";

import * as m from "motion/react-m";

interface RiseTitleProps {
  text: string;
  /** Fim da frase, na etiqueta inclinada das artes. */
  label?: string;
}

/** Título de secção: as palavras sobem uma a uma e a etiqueta cai carimbada. */
export function RiseTitle({ text, label }: RiseTitleProps) {
  return (
    <h2 className="section-title">
      <m.span
        initial="hidden"
        whileInView="shown"
        viewport={{ once: true, amount: 0.6 }}
        transition={{ staggerChildren: 0.06 }}
      >
        {text.split(" ").map((word, index) => (
          <span key={index}>
            <span className="section-word">
              <m.span
                data-reveal
                // Menos do que isto deixa as pintas dos «i» à vista antes de subir.
                variants={{ hidden: { y: "130%" }, shown: { y: 0 } }}
                transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
              >
                {word}
              </m.span>
            </span>{" "}
          </span>
        ))}
      </m.span>
      {label && (
        <m.span
          data-reveal
          className="section-label"
          initial={{ opacity: 0, scale: 1.55, rotate: 9 }}
          whileInView={{ opacity: 1, scale: 1, rotate: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ type: "spring", stiffness: 260, damping: 19, delay: 0.3 }}
        >
          {label}
        </m.span>
      )}
    </h2>
  );
}
