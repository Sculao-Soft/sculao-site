"use client";

import * as m from "motion/react-m";
import { Reveal } from "@/components/motion/Reveal";
import { RiseTitle } from "@/components/motion/RiseTitle";
import { AgtMark } from "@/components/ui/AgtMark";
import { Icon } from "@/components/ui/Icon";
import { DashboardScreen } from "./DashboardScreen";

/** A pergunta que o director faz todos os meses, e o lápis a mostrar a resposta. */
export function DirectionPanel() {
  return (
    <section className="section panel">
      <div>
        <RiseTitle text="Quanto falta receber?" label="Está aqui." />
        <Reveal className="section-lead" delay={0.15}>
          <p>
            A direcção abre o painel e vê o que entrou, o que está fora do prazo
            e os últimos 12 meses. Sem pedir contas a ninguém.
          </p>
        </Reveal>
      </div>

      <m.div
        className="panel-stage"
        initial="hidden"
        whileInView="shown"
        viewport={{ once: true, amount: 0.4 }}
      >
        <m.div
          data-reveal
          className="laptop"
          variants={{
            hidden: { opacity: 0, y: 80 },
            shown: {
              opacity: 1,
              y: 0,
              transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] },
            },
          }}
        >
          <div className="laptop-lid">
            <DashboardScreen />
          </div>
          <div className="laptop-base" />
        </m.div>

        <m.div
          data-reveal
          className="panel-float"
          variants={{
            hidden: { opacity: 0, scale: 0.4, y: 40 },
            shown: {
              opacity: 1,
              scale: 1,
              y: 0,
              transition: { type: "spring", stiffness: 240, damping: 17, delay: 2 },
            },
          }}
        >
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
        </m.div>
      </m.div>
    </section>
  );
}
