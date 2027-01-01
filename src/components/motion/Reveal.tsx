"use client";

import type { ReactNode } from "react";
import * as m from "motion/react-m";

/** As entradas do motion de Ano Novo: sobe, desliza, cai carimbado, cresce. */
const FROM = {
  up: { opacity: 0, y: 36 },
  left: { opacity: 0, x: -56 },
  right: { opacity: 0, x: 56 },
  stamp: { opacity: 0, scale: 1.55, rotate: 9 },
  pop: { opacity: 0, scale: 0.6 },
} as const;

const SPRING = { type: "spring", stiffness: 260, damping: 19 } as const;
const GLIDE = { duration: 0.75, ease: [0.16, 1, 0.3, 1] } as const;

interface RevealProps {
  children: ReactNode;
  from?: keyof typeof FROM;
  /** Segundos de espera, para entrar a seguir ao vizinho. */
  delay?: number;
  className?: string;
  as?: "div" | "li" | "span";
}

/** Aparece uma vez, quando chega ao ecrã. */
export function Reveal({
  children,
  from = "up",
  delay = 0,
  className,
  as = "div",
}: RevealProps) {
  const Tag = m[as];
  const transition = from === "stamp" || from === "pop" ? SPRING : GLIDE;
  return (
    <Tag
      data-reveal
      className={className}
      initial={FROM[from]}
      whileInView={{ opacity: 1, x: 0, y: 0, scale: 1, rotate: 0 }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{ ...transition, delay }}
    >
      {children}
    </Tag>
  );
}
