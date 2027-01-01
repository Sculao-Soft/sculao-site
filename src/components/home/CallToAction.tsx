"use client";

import { useRef } from "react";
import { useInView } from "motion/react";
import * as m from "motion/react-m";
import pupil from "@/assets/images/dia/aluna.webp";
import { BallLetter } from "@/components/brand/BallLetter";
import { site } from "@/config/site";
import { demoUrl } from "@/lib/whatsapp";
import { SchoolRecord } from "./SchoolRecord";

const STEPS = [
  "Respondemos e marcamos a hora consigo.",
  "Em 30 minutos, vê o Sculão a funcionar com alunos inventados.",
  "Se gostar, instalamos num computador da escola.",
] as const;

/** A saída: a bola volta a cair, agora no «O» de DEMO, e a Ana despede-se. */
export function CallToAction() {
  const titleRef = useRef<HTMLHeadingElement>(null);
  const seen = useInView(titleRef, { once: true, amount: 0.8 });

  return (
    <section id="demo" className="cta" data-ball={seen ? "fall" : "wait"}>
      <div className="cta-copy">
        <p className="note">Por onde começo?</p>
        <h2 ref={titleRef} className="cta-title">
          <span className="sr-only">Mande DEMO.</span>
          <span aria-hidden="true">
            Mande
            <br />
            DEM
            <BallLetter className="cta-ball" />
          </span>
        </h2>
        <ol className="cta-steps">
          {STEPS.map((step) => (
            <li key={step}>{step}</li>
          ))}
        </ol>
        <p className="cta-number">
          Ou escreva já: <a href={demoUrl}>{site.whatsapp.label}</a>
        </p>
      </div>

      <div className="cta-stage">
        <div className="person">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={pupil.src}
            width={pupil.width}
            height={pupil.height}
            alt="A Ana, de bata branca e mochila, a acenar."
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
            Até amanhã!
          </m.p>
        </div>
        <SchoolRecord />
      </div>
    </section>
  );
}
