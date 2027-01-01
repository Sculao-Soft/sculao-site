"use client";

import { useRef } from "react";
import { Reveal } from "@/components/motion/Reveal";
import { RiseTitle } from "@/components/motion/RiseTitle";
import { Icon, type IconName } from "@/components/ui/Icon";
import { ROLL } from "./roll";
import { RollStage } from "./RollStage";
import { useRollCall } from "./useRollCall";

/** O resto do sistema, que não cabe nas quatro pessoas. */
const MORE: readonly { icon: IconName; title: string; text: string }[] = [
  { icon: "cash", title: "Fecho de caixa", text: "Por operador e por forma de pagamento." },
  { icon: "document", title: "Declarações e guias", text: "Com o logótipo e os dados da escola." },
  { icon: "accounts", title: "Uma conta para cada um", text: "A escola decide o que cada função vê e faz." },
  { icon: "audit", title: "Registo de alterações", text: "Fica escrito quem mudou o quê, e quando." },
];

/** A chamada: quem trabalha na escola levanta-se e mostra o que o Sculão lhe faz. */
export function Features() {
  const stageRef = useRef<HTMLDivElement>(null);
  const { active, present, started, call } = useRollCall(stageRef);

  return (
    <section id="funcionalidades" className="section">
      <RiseTitle text="Quatro trabalhos," label="um só sistema." />
      <Reveal className="section-lead" delay={0.15}>
        <p>
          Secretaria, professores, tesouraria e direcção trabalham com os mesmos
          dados. Escolha um nome e veja o ecrã dele.
        </p>
      </Reveal>

      <div className="roll" data-called={started ? active : undefined}>
        <RollStage
          stageRef={stageRef}
          active={active}
          present={present}
          started={started}
          onCall={call}
        />
        <div className="roll-work">
          {ROLL.map(({ id, work }, index) => (
            <div
              key={id}
              id={`trabalho-${id}`}
              role="tabpanel"
              aria-labelledby={`chamada-${id}`}
              data-active={index === active}
            >
              <h3>{work.title}</h3>
              <p>{work.text}</p>
              <ul>
                {work.points.map((point) => (
                  <li key={point}>
                    <Icon name="tick" strokeWidth={2.4} />
                    {point}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      <ul className="more">
        {MORE.map(({ icon, title, text }, index) => (
          <Reveal as="li" key={title} delay={index * 0.08}>
            <Icon name={icon} size={26} />
            <h3>{title}</h3>
            <p>{text}</p>
          </Reveal>
        ))}
      </ul>
    </section>
  );
}
