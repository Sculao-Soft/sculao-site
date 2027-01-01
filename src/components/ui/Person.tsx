"use client";

import type { StaticImageData } from "next/image";
import * as m from "motion/react-m";

interface PersonProps {
  photo: StaticImageData;
  alt: string;
  answer: string;
}

/**
 * Quem responde: a fotografia sem fundo, a bola da marca por trás e o que a
 * pessoa diz, carimbado quando chega a meio do ecrã. O lugar e o tamanho são de
 * cada secção, nas variáveis de `.person` (`day.css`).
 */
export function Person({ photo, alt, answer }: PersonProps) {
  return (
    <div className="person">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={photo.src}
        width={photo.width}
        height={photo.height}
        alt={alt}
        loading="lazy"
      />
      <m.p
        data-reveal
        className="answer"
        initial={{ opacity: 0, scale: 1.5, rotate: 8 }}
        whileInView={{ opacity: 1, scale: 1, rotate: 0 }}
        viewport={{ once: true, margin: "0px 0px -40% 0px" }}
        transition={{ type: "spring", stiffness: 260, damping: 19 }}
      >
        {answer}
      </m.p>
    </div>
  );
}
