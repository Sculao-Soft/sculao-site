"use client";

import { useState } from "react";
import { AnimatePresence } from "motion/react";
import * as m from "motion/react-m";
import treasurer from "@/assets/images/dia/tesoureiro-admirado.webp";
import { RiseTitle } from "@/components/motion/RiseTitle";
import { Icon } from "@/components/ui/Icon";
import { LinkButton } from "@/components/ui/LinkButton";
import { Person } from "@/components/ui/Person";
import { kwanzas, monthlyPrice, pricing, thousands } from "@/config/pricing";
import { whatsappUrl } from "@/lib/whatsapp";
import { positionOf, studentsAt, StudentsSlider } from "./StudentsSlider";

const INCLUDED = [
  "Utilizadores sem limite",
  "Matrículas e turmas",
  "Propinas e multas",
  "Factura electrónica",
  "Notas e pautas",
  "Declarações e guias",
  "Cópias de segurança",
  "Apoio pelo WhatsApp",
] as const;

const MONTHS_FREE = 12 - pricing.monthsPaidYearly;

/** O preço: um cartão só. A escola diz quantos alunos tem e vê quanto paga. */
export function Pricing() {
  const [students, setStudents] = useState(420);
  /** O que está escrito no campo, que fica vazio enquanto a pessoa o apaga. */
  const [typed, setTyped] = useState("420");
  const [position, setPosition] = useState(() => positionOf(420));
  const [yearly, setYearly] = useState(false);

  const monthly = monthlyPrice(students);
  const total = monthly && monthly * (yearly ? pricing.monthsPaidYearly : 1);

  const write = (value: string) => {
    const digits = value.replace(/\D/g, "").slice(0, 5);
    setTyped(digits);
    if (!Number(digits)) return;
    setStudents(Number(digits));
    setPosition(positionOf(Number(digits)));
  };
  const move = (next: number) => {
    write(String(studentsAt(next)));
    // A bola fica onde o dedo a deixou, sem saltar para a dezena certa.
    setPosition(next);
  };

  return (
    <section id="precos" className="section pricing">
      <div className="pricing-copy">
        <p className="note">Quanto custa o Sculão?</p>
        <RiseTitle text="A escola também paga propina." label="A nossa é pequena." />
      </div>

      <div className="pricing-stage">
        <Person
          photo={treasurer}
          alt="O tesoureiro, espantado com o preço, de mão no peito."
          answer="Só isto?"
        />
        <div className="price-card">
          <p className="price-students">
            <label htmlFor="alunos">Quantos alunos tem a escola?</label>
            <input
              id="alunos"
              name="alunos"
              inputMode="numeric"
              autoComplete="off"
              value={typed}
              onChange={({ target }) => write(target.value)}
              onBlur={() => setTyped(String(students))}
            />
          </p>
          <StudentsSlider
            students={students}
            position={position}
            onMove={move}
            onStep={(next) => write(String(next))}
          />

          <fieldset className="price-period">
            <legend className="sr-only">Como quer pagar</legend>
            {[false, true].map((value) => (
              <label key={String(value)}>
                <input
                  type="radio"
                  name="periodo"
                  checked={yearly === value}
                  onChange={() => setYearly(value)}
                />
                {value ? "Por ano" : "Por mês"}
              </label>
            ))}
          </fieldset>

          <div aria-live="polite">
            <p className="price-value">
              <AnimatePresence mode="popLayout" initial={false}>
                <m.span
                  key={total}
                  initial={{ y: "60%", opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  exit={{ y: "-60%", opacity: 0 }}
                  transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
                >
                  {total ? kwanzas(total) : "Falamos"}
                </m.span>
              </AnimatePresence>
            </p>
            <p className="price-detail">
              {!total
                ? "Fazemos uma proposta para a sua escola."
                : yearly
                  ? `por ano, com ${MONTHS_FREE} meses de oferta`
                  : "por mês, com tudo incluído"}
            </p>
          </div>

          <LinkButton
            variant="brand"
            className="w-full"
            href={whatsappUrl(
              `Olá, Sculão. A minha escola tem ${thousands(students)} alunos e quero ver a DEMO.`
            )}
          >
            <Icon name="whatsapp" />
            Pedir demonstração
          </LinkButton>
        </div>
      </div>

      <div className="pricing-included">
        <ul>
          {INCLUDED.map((item) => (
            <li key={item}>
              <Icon name="tick" strokeWidth={2.4} />
              {item}
            </li>
          ))}
        </ul>
        <p>
          Preço de lançamento, garantido {pricing.launchMonths} meses. Acresce o IVA,
          quando se aplica. Instalação, formação e dados antigos à parte.
        </p>
      </div>
    </section>
  );
}
