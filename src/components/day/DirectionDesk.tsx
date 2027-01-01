"use client";

import * as m from "motion/react-m";
import { DashboardScreen } from "./DashboardScreen";

/** O computador da direcção: o gráfico cresce e o lápis marca o que falta receber. */
export function DirectionDesk() {
  return (
    <m.div
      className="panel-stage"
      initial="hidden"
      whileInView="shown"
      viewport={{ once: true, amount: 0.7 }}
    >
      <div className="laptop">
        <div className="laptop-lid">
          <DashboardScreen />
        </div>
        <div className="laptop-base" />
      </div>
    </m.div>
  );
}
