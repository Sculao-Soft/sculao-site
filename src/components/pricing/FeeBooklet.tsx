import { useRef } from "react";
import { AnimatePresence, useInView } from "motion/react";
import * as m from "motion/react-m";
import { pricing, thousands } from "@/config/pricing";

const MONTHS = [
  "Janeiro",
  "Fevereiro",
  "Março",
  "Abril",
  "Maio",
  "Junho",
  "Julho",
  "Agosto",
  "Setembro",
  "Outubro",
  "Novembro",
  "Dezembro",
] as const;

interface FeeBookletProps {
  students: number;
  /** A mensalidade, ou `null` quando é por proposta. */
  monthly: number | null;
  yearly: boolean;
}

/** A caderneta de propinas da escola: um carimbo por mês pago. */
export function FeeBooklet({ students, monthly, yearly }: FeeBookletProps) {
  const ref = useRef<HTMLDivElement>(null);
  /** Os carimbos só caem quando a caderneta está à vista. */
  const seen = useInView(ref, { once: true, amount: 0.5 });
  const stamped = yearly ? MONTHS.length : 1;
  return (
    <div ref={ref} className="booklet">
      <div className="booklet-owner">
        <p className="booklet-title">Caderneta de propinas</p>
        <dl>
          <div>
            <dt>Escola</dt>
            <dd>A sua</dd>
          </div>
          <div>
            <dt>Alunos</dt>
            <dd>{thousands(students)}</dd>
          </div>
        </dl>
      </div>
      <ol className="booklet-months">
        {MONTHS.map((month, index) => {
          const free = yearly && index >= pricing.monthsPaidYearly;
          return (
            <li key={month}>
              <span>{month}</span>
              <span className="booklet-fee">
                {monthly === null ? "…" : thousands(free ? 0 : monthly)}
              </span>
              <AnimatePresence>
                {seen && index < stamped && (
                  <m.strong
                    data-reveal
                    data-free={free}
                    initial={{ opacity: 0, scale: 1.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, transition: { duration: 0.12 } }}
                    transition={{
                      type: "spring",
                      stiffness: 420,
                      damping: 24,
                      delay: index * 0.07,
                    }}
                  >
                    {free ? "Oferta" : "Pago"}
                  </m.strong>
                )}
              </AnimatePresence>
            </li>
          );
        })}
      </ol>
    </div>
  );
}
