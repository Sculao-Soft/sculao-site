"use client";

import { useRef, useState } from "react";
import { AnimatePresence, useInView } from "motion/react";
import * as m from "motion/react-m";
import treasurer from "@/assets/images/dia/tesoureiro-admirado.webp";
import { RiseTitle } from "@/components/motion/RiseTitle";
import { Icon } from "@/components/ui/Icon";
import { LinkButton } from "@/components/ui/LinkButton";
import { monthlyPrice, pricing, thousands } from "@/config/pricing";
import { whatsappUrl } from "@/lib/whatsapp";
import { FeeBooklet } from "./FeeBooklet";
import { positionOf, studentsAt, StudentsRuler } from "./StudentsRuler";

const INCLUDED = [
  "Utilizadores sem limite",
  "Alunos, matrículas e turmas",
  "Propinas, multas e fecho de caixa",
  "Factura electrónica e SAF-T",
  "Notas, pautas e boletins",
  "Declarações e guias em PDF ou Word",
  "Cópias de segurança todos os dias",
  "Actualizações e apoio pelo WhatsApp",
] as const;

const MONTHS_FREE = 12 - pricing.monthsPaidYearly;

/** O preço: a escola diz quantos alunos tem e a caderneta carimba-se. */
export function Pricing() {
  const [students, setStudents] = useState(420);
  /** O que está escrito no campo, que fica vazio enquanto a pessoa o apaga. */
  const [typed, setTyped] = useState("420");
  const [position, setPosition] = useState(() => positionOf(420));
  const [yearly, setYearly] = useState(false);
  const bookletRef = useRef<HTMLDivElement>(null);
  const seen = useInView(bookletRef, { once: true, amount: 0.7 });

  const monthly = monthlyPrice(students);
  const total = monthly && monthly * (yearly ? pricing.monthsPaidYearly : 1);
  const perStudent = total && total / (yearly ? 12 : 1) / students;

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
        <RiseTitle
          text="A escola também paga propina."
          label="A nossa é pequena."
          tone="brand"
        />
        <p className="section-lead">
          Sem planos nem módulos: o preço só depende dos alunos.
        </p>

        <p className="pricing-students">
          <label htmlFor="alunos">A minha escola tem</label>{" "}
          <input
            id="alunos"
            inputMode="numeric"
            autoComplete="off"
            value={typed}
            onChange={({ target }) => write(target.value)}
            onBlur={() => setTyped(String(students))}
          />{" "}
          alunos.
        </p>
        <StudentsRuler
          students={students}
          position={position}
          onMove={move}
          onStep={(next) => write(String(next))}
        />

        <div className="pricing-total" aria-live="polite">
          <p className="pricing-value">
            <AnimatePresence mode="popLayout" initial={false}>
              <m.span
                key={total}
                initial={{ y: "60%", opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                exit={{ y: "-60%", opacity: 0 }}
                transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
              >
                {total ? `${thousands(total)} Kz` : "Falamos"}
              </m.span>
            </AnimatePresence>
            {total && <span>{yearly ? "por ano" : "por mês"}</span>}
          </p>
          <p>
            {perStudent
              ? `São cerca de ${thousands(Math.max(1, perStudent))} Kz por aluno, por mês.`
              : "Para uma escola deste tamanho, fazemos-lhe uma proposta."}
          </p>
        </div>

        <fieldset className="pricing-period">
          <legend className="sr-only">Como quer pagar</legend>
          {[false, true].map((value) => (
            <label key={String(value)}>
              <input
                type="radio"
                name="periodo"
                checked={yearly === value}
                onChange={() => setYearly(value)}
              />
              {value ? "O ano inteiro" : "Mês a mês"}
              {value && <strong>{MONTHS_FREE} meses de oferta</strong>}
            </label>
          ))}
        </fieldset>

        <LinkButton
          variant="brand"
          href={whatsappUrl(
            `Olá, Sculão. A minha escola tem ${thousands(students)} alunos e quero ver a DEMO.`
          )}
        >
          <Icon name="whatsapp" />
          Pedir demonstração
        </LinkButton>
      </div>

      <div ref={bookletRef} className="pricing-stage">
        <div className="person">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={treasurer.src}
            width={treasurer.width}
            height={treasurer.height}
            alt="O tesoureiro, espantado com o preço, de mão no peito."
            loading="lazy"
          />
          <m.p
            data-reveal
            className="answer"
            initial={{ opacity: 0, scale: 1.5, rotate: 8 }}
            whileInView={{ opacity: 1, scale: 1, rotate: 0 }}
            viewport={{ once: true, margin: "0px 0px -35% 0px" }}
            transition={{ type: "spring", stiffness: 260, damping: 19 }}
          >
            Só isto?
          </m.p>
        </div>
        <FeeBooklet students={students} monthly={monthly} yearly={yearly} seen={seen} />
      </div>

      <div className="pricing-included">
        <h3>Em qualquer tamanho, o Sculão inteiro</h3>
        <ul>
          {INCLUDED.map((item) => (
            <li key={item}>
              <Icon name="tick" strokeWidth={2.4} />
              {item}
            </li>
          ))}
        </ul>
        <p>
          Preço de lançamento: quem entrar agora mantém-no durante{" "}
          {pricing.launchMonths} meses. Ao valor acresce o IVA, quando se aplica. A
          instalação, a formação e a passagem dos dados antigos combinam-se antes de
          começar.
        </p>
      </div>
    </section>
  );
}
