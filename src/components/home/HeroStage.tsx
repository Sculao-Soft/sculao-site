"use client";

import type { PointerEvent, ReactNode } from "react";
import {
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
  type MotionValue,
} from "motion/react";
import * as m from "motion/react-m";
import aluno from "@/assets/images/hero/aluno.webp";
import { AgtMark } from "@/components/ui/AgtMark";
import { Icon } from "@/components/ui/Icon";
import { DashboardScreen } from "./DashboardScreen";

const SOFT = { stiffness: 120, damping: 18 } as const;

interface FloatingProps {
  className: string;
  /** Segundos até aparecer. */
  delay: number;
  /** Quanto acompanha o rato, em píxeis: mais perto, mexe mais. */
  depth: number;
  x: MotionValue<number>;
  y: MotionValue<number>;
  children: ReactNode;
}

/** Uma folha solta à frente do computador. */
function Floating({ className, delay, depth, x, y, children }: FloatingProps) {
  const moveX = useTransform(x, (value) => value * depth);
  const moveY = useTransform(y, (value) => value * depth);
  return (
    <m.div className={`hero-float ${className}`} style={{ x: moveX, y: moveY }}>
      <m.div
        data-reveal
        initial={{ opacity: 0, scale: 0.4, y: 40 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ type: "spring", stiffness: 240, damping: 17, delay }}
      >
        {children}
      </m.div>
    </m.div>
  );
}

/** O computador com o painel verdadeiro, quem o usa e o que dele sai. */
export function HeroStage() {
  const still = useReducedMotion();
  const pointerX = useMotionValue(0);
  const pointerY = useMotionValue(0);
  const x = useSpring(pointerX, SOFT);
  const y = useSpring(pointerY, SOFT);
  const rotateY = useTransform(x, (value) => value * 7);
  const rotateX = useTransform(y, (value) => value * -5);

  function follow(event: PointerEvent<HTMLDivElement>) {
    if (still || event.pointerType !== "mouse") return;
    const box = event.currentTarget.getBoundingClientRect();
    pointerX.set((event.clientX - box.left) / box.width - 0.5);
    pointerY.set((event.clientY - box.top) / box.height - 0.5);
  }

  function settle() {
    pointerX.set(0);
    pointerY.set(0);
  }

  return (
    <div className="hero-stage" onPointerMove={follow} onPointerLeave={settle}>
      <m.div
        data-reveal
        className="hero-student"
        aria-hidden="true"
        initial={{ y: "85%", opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ type: "spring", stiffness: 170, damping: 15, delay: 1.5 }}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={aluno.src} width={aluno.width} height={aluno.height} alt="" />
        <m.span
          data-reveal
          className="hero-answer"
          style={{ originX: 1, originY: 1 }}
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ type: "spring", stiffness: 320, damping: 17, delay: 1.95 }}
        >
          Presente!
        </m.span>
      </m.div>

      <m.div
        data-reveal
        className="laptop"
        style={{ rotateX, rotateY, transformPerspective: 1400 }}
        initial={{ x: 420, y: 60, opacity: 0 }}
        animate={{ x: 0, y: 0, opacity: 1 }}
        transition={{
          duration: 0.95,
          ease: [0.16, 1, 0.3, 1],
          delay: 0.7,
          opacity: { duration: 0.15, delay: 0.7 },
        }}
      >
        <div className="laptop-lid">
          <DashboardScreen />
        </div>
        <div className="laptop-base" />
      </m.div>

      <Floating className="hero-float-report" delay={2.3} depth={-16} x={x} y={y}>
        <div className="paper-card">
          <span className="paper-card-icon bg-mosaic-pink">
            <Icon name="report" size={22} />
          </span>
          <p>
            <strong>Pauta da 7ª A</strong>
            Pronta a imprimir
          </p>
        </div>
      </Floating>

      <Floating className="hero-float-invoice" delay={2.7} depth={30} x={x} y={y}>
        <div className="paper-card paper-card-main">
          <span className="paper-card-icon bg-mosaic-peach">
            <Icon name="invoice" size={22} />
          </span>
          <p>
            <strong>Factura-recibo emitida</strong>
            Propina de Janeiro, 25.000,00 Kz
          </p>
          <p className="paper-card-status">
            <AgtMark />
            Comunicada à AGT
            <Icon name="tick" size={18} strokeWidth={2.6} />
          </p>
        </div>
      </Floating>
    </div>
  );
}
