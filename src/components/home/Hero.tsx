"use client";

import { useRef } from "react";
import { Icon } from "@/components/ui/Icon";
import { LinkButton } from "@/components/ui/LinkButton";
import { site } from "@/config/site";
import { demoUrl } from "@/lib/whatsapp";
import { HeroHeadline } from "./HeroHeadline";
import { RollStage } from "./RollStage";
import { useRollCall } from "./useRollCall";

/**
 * A chamada, como no post e no motion de Ano Novo: a bola cai no lugar da
 * letra, a folha rasgada entra e o lápis marca quem está presente.
 */
export function Hero() {
  const stageRef = useRef<HTMLDivElement>(null);
  const { active, present, started, call } = useRollCall(stageRef);

  return (
    <section className="hero" data-called={started ? active : undefined}>
      <div className="hero-copy">
        <HeroHeadline />
        <div className="hero-text">
          <p>
            Alunos, professores, propinas e notas num só sistema, no computador
            da sua escola.
          </p>
          <LinkButton href={demoUrl}>
            <Icon name="whatsapp" />
            Pedir demonstração
          </LinkButton>
          <p className="hero-note">WhatsApp {site.whatsapp.label}</p>
        </div>
      </div>

      <div className="hero-paper">
        <div className="hero-sheet" aria-hidden="true">
          <div />
          <div />
        </div>
        <RollStage
          stageRef={stageRef}
          active={active}
          present={present}
          started={started}
          onCall={call}
        />
      </div>
    </section>
  );
}
