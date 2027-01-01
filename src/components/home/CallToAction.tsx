"use client";

import { useRef } from "react";
import { useInView } from "motion/react";
import { BallLetter } from "@/components/brand/BallLetter";
import { Reveal } from "@/components/motion/Reveal";
import { Icon } from "@/components/ui/Icon";
import { LinkButton } from "@/components/ui/LinkButton";
import { site } from "@/config/site";
import { demoUrl } from "@/lib/whatsapp";

/** O fecho: a bola volta a cair, agora no «O» de DEMO. */
export function CallToAction() {
  const titleRef = useRef<HTMLHeadingElement>(null);
  const seen = useInView(titleRef, { once: true, amount: 0.8 });

  return (
    <section className="cta" data-ball={seen ? "fall" : "wait"}>
      <div className="cta-copy">
        <h2 ref={titleRef} className="cta-title">
          <span className="sr-only">Mande DEMO.</span>
          <span aria-hidden="true">
            Mande
            <br />
            DEM
            <BallLetter className="cta-ball" />
          </span>
        </h2>
        <p>
          É a palavra que basta. Mostramos-lhe o Sculão a funcionar e a sua escola
          decide com calma.
        </p>
        <div className="hero-actions">
          <LinkButton href={demoUrl}>
            <Icon name="whatsapp" />
            Abrir o WhatsApp
          </LinkButton>
        </div>
        <p className="cta-number">{site.whatsapp.label}</p>
      </div>

      <div className="chat">
        <Reveal from="pop" className="chat-out">
          <p>Olá, Sculão. Quero ver a DEMO.</p>
        </Reveal>
        <Reveal from="pop" delay={0.9} className="chat-in">
          <p>Olá! Como se chama a escola e quantos alunos tem?</p>
        </Reveal>
        <Reveal from="pop" delay={1.8} className="chat-out">
          <p>Colégio Exemplo, 420 alunos.</p>
        </Reveal>
        <Reveal from="pop" delay={2.7} className="chat-in">
          <p>Quinta-feira às 10h serve-lhe? São 30 minutos.</p>
        </Reveal>
      </div>
    </section>
  );
}
