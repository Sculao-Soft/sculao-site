"use client";

import { useRef, useState } from "react";
import { AnimatePresence, useInView } from "motion/react";
import * as m from "motion/react-m";
import { AgtMark } from "@/components/ui/AgtMark";
import { Icon } from "@/components/ui/Icon";
import { Receipt } from "./Receipt";

const MONTHS = [
  "Janeiro",
  "Fevereiro",
  "Março",
  "Abril",
  "Maio",
  "Junho",
  "Julho",
] as const;

/** Segundos que o talão leva a sair. */
const PRINT = 1.3;

/** O balcão: o visitante recebe uma propina e a factura-recibo sai da impressora. */
export function CashDesk() {
  const printerRef = useRef<HTMLDivElement>(null);
  // Espera que haja ecrã por baixo da impressora, para se ver o papel a sair.
  const seen = useInView(printerRef, { once: true, margin: "0px 0px -35% 0px" });
  const [paid, setPaid] = useState(0);
  const month = MONTHS[paid % MONTHS.length];

  return (
    <div className="desk">
      <div className="desk-front" aria-hidden="true" />
      <div ref={printerRef} className="desk-printer" aria-hidden="true">
        <i />
      </div>
      <div className="desk-paper">
        <AnimatePresence initial={false}>
          <m.div
            key={paid}
            data-reveal
            initial={{ y: "-101%" }}
            animate={{ y: seen ? "0%" : "-101%" }}
            exit={{
              y: "118%",
              rotate: 7,
              transition: { duration: 0.45, ease: [0.5, 0, 0.9, 0.5] },
            }}
            transition={{ duration: PRINT, ease: "linear", delay: paid ? 0.2 : 0.35 }}
          >
            <Receipt number={paid + 1} month={month} />
          </m.div>
        </AnimatePresence>
      </div>

      <div className="desk-side">
        <m.div
          key={paid}
          data-reveal
          className="paper-card"
          initial={{ opacity: 0, scale: 1.45, rotate: 9 }}
          animate={seen ? { opacity: 1, scale: 1, rotate: 0 } : undefined}
          transition={{
            type: "spring",
            stiffness: 260,
            damping: 19,
            delay: PRINT + (paid ? 0.2 : 0.35),
          }}
        >
          <AgtMark className="text-[1rem]" />
          <p>
            <strong>Comunicada à AGT</strong>
            Propina de {month}
          </p>
        </m.div>
        <button type="button" className="desk-button" onClick={() => setPaid(paid + 1)}>
          <Icon name="money" size={22} />
          Receber outra propina
        </button>
      </div>
      <p role="status" className="sr-only">
        {paid > 0 && `Factura-recibo de ${month} emitida e comunicada à AGT.`}
      </p>
    </div>
  );
}
