import type { CSSProperties, ReactNode } from "react";
import menino from "@/assets/images/hero/menino.webp";
import { AgtMark } from "@/components/ui/AgtMark";
import { Icon } from "@/components/ui/Icon";
import { LinkButton } from "@/components/ui/LinkButton";
import { demoUrl } from "@/lib/whatsapp";
import { HeroDepth } from "./HeroDepth";
import { HeroHeadline } from "./HeroHeadline";
import { NotebookDoodles } from "./NotebookDoodles";
import { PaperPlane } from "./PaperPlane";

/** O que pesa na decisão de um director. */
const FACTS: readonly ReactNode[] = [
  <>
    Factura electrónica <AgtMark />
  </>,
  "Funciona sem internet",
  "Feito em Angola",
];

/**
 * A abertura: o aluno sai a correr de trás da folha de papel e deixa-a para
 * trás. As entradas são todas em CSS (`hero.css`).
 */
export function Hero() {
  return (
    <HeroDepth>
      <div className="hero-copy">
        <HeroHeadline />
        <p className="hero-text">
          <strong>Deixe a papelada para trás.</strong> Matrículas, propinas,
          notas e facturas num só sistema.
        </p>
        <div className="hero-actions">
          <LinkButton href={demoUrl}>
            <Icon name="whatsapp" />
            Pedir demonstração
          </LinkButton>
          <LinkButton variant="outline" href="#todos-os-dias">
            <span className="max-lg:sr-only">Ver o que faz</span>
            <Icon name="arrowDown" />
          </LinkButton>
        </div>
      </div>

      <div className="hero-student">
        <PaperPlane />
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={menino.src}
          width={menino.width}
          height={menino.height}
          alt="Aluno de bata branca a correr e a sorrir, de mochila às costas."
          fetchPriority="high"
        />
        <span className="hero-answer" aria-hidden="true">
          Presente!
        </span>
      </div>

      <div className="hero-sheet" aria-hidden="true">
        <div />
        <div />
        <NotebookDoodles />
      </div>

      {/* De onde descem dois dos recados da secção seguinte (`usePinnedNotes`). */}
      <span className="hero-pin" data-pin="intervalo" />
      <span className="hero-pin" data-pin="tesouraria" />

      <ul className="hero-facts">
        {FACTS.map((fact, index) => (
          <li key={index} style={{ "--i": index } as CSSProperties}>
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M6.5 12.6 10.6 16.6 18 8" pathLength={1} />
            </svg>
            <span>{fact}</span>
          </li>
        ))}
      </ul>
    </HeroDepth>
  );
}
