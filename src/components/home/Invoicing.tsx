"use client";

import { useRef } from "react";
import { useScroll, useSpring, useTransform } from "motion/react";
import * as m from "motion/react-m";
import { Reveal } from "@/components/motion/Reveal";
import { RiseTitle } from "@/components/motion/RiseTitle";
import { AgtMark } from "@/components/ui/AgtMark";
import { Icon, type IconName } from "@/components/ui/Icon";
import { site } from "@/config/site";
import { Receipt } from "./Receipt";

const STEPS: readonly { icon: IconName; title: string; text: string }[] = [
  {
    icon: "money",
    title: "A tesouraria recebe",
    text: "Numerário, Multicaixa, transferência ou depósito.",
  },
  {
    icon: "printer",
    title: "Sai a factura-recibo",
    text: "Em talão, com o QR, no momento do pagamento.",
  },
  {
    icon: "send",
    title: "Segue para a AGT",
    text: "Se a AGT não responder, o Sculão volta a tentar sozinho.",
  },
  {
    icon: "export",
    title: "O mês fecha com o SAF-T",
    text: "O ficheiro fica pronto para entregar ao contabilista.",
  },
];

/** A facturação: o talão sai da impressora à medida que se desce a página. */
export function Invoicing() {
  const printerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: printerRef,
    offset: ["start 0.85", "start 0.42"],
  });
  const progress = useSpring(scrollYProgress, { stiffness: 140, damping: 26 });
  const y = useTransform(progress, [0, 1], ["-88%", "0%"]);

  return (
    <section id="factura-electronica" className="section invoicing">
      <div className="invoicing-copy">
        <RiseTitle text="A propina entra," label="a factura sai." tone="brand" />
        <Reveal className="section-lead" delay={0.15}>
          <p>
            A factura electrónica faz parte do Sculão. No mesmo ecrã em que
            recebe a propina, emite a factura-recibo e comunica-a à AGT.
          </p>
        </Reveal>

        <ol className="steps">
          {STEPS.map(({ icon, title, text }, index) => (
            <Reveal as="li" key={title} from="left" delay={index * 0.1}>
              <span className="steps-icon">
                <Icon name={icon} size={22} />
              </span>
              <div>
                <h3>{title}</h3>
                <p>{text}</p>
              </div>
            </Reveal>
          ))}
        </ol>

        <p className="invoicing-note">
          {site.agtValidation && `Programa validado pela AGT: ${site.agtValidation}. `}
          A factura electrónica é obrigatória desde 1 de Janeiro de 2027 nos
          regimes geral e simplificado do IVA. Confirme o regime da sua escola com
          o contabilista.
        </p>
      </div>

      <div ref={printerRef} className="printer">
        <div className="printer-body" aria-hidden="true">
          <i />
        </div>
        <div className="printer-paper">
          <m.div style={{ y }} data-reveal>
            <Receipt />
          </m.div>
        </div>
        <Reveal from="stamp" delay={0.35} className="printer-status">
          <div className="paper-card">
            <AgtMark className="text-[1rem]" />
            <p>
              <strong>Comunicada à AGT</strong>
              Factura-recibo aceite
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
