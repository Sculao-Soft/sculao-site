import type { ReactNode } from "react";
import { AgtMark } from "@/components/ui/AgtMark";
import { Icon } from "@/components/ui/Icon";
import { LinkButton } from "@/components/ui/LinkButton";
import { demoUrl } from "@/lib/whatsapp";
import { HeroHeadline } from "./HeroHeadline";
import { HeroStage } from "./HeroStage";

/** O que pesa na decisão de um director, em três linhas. */
const REASONS: readonly { mark: ReactNode; text: string }[] = [
  { mark: <AgtMark />, text: "Factura electrónica comunicada à AGT" },
  { mark: <Icon name="offline" size={22} />, text: "Funciona mesmo sem internet" },
  { mark: <Icon name="pin" size={22} />, text: "Feito em Angola" },
];

/**
 * A abertura, com a linguagem do post e do motion de Ano Novo: a bola cai no
 * lugar da letra, a folha rasgada entra e o lápis marca o que interessa.
 */
export function Hero() {
  return (
    <section className="hero">
      <div className="hero-copy">
        <HeroHeadline />
        <div className="hero-text">
          <p>
            O Sculão é o sistema de gestão escolar para colégios e escolas de
            Angola. Matrículas, propinas, notas, pautas e factura electrónica num
            só lugar, no computador da sua escola.
          </p>
          <div className="hero-actions">
            <LinkButton href={demoUrl}>
              <Icon name="whatsapp" />
              Pedir demonstração
            </LinkButton>
            <LinkButton variant="outline" href="#funcionalidades">
              Ver o que faz
              <Icon name="arrowDown" />
            </LinkButton>
          </div>
          <ul className="hero-reasons">
            {REASONS.map(({ mark, text }) => (
              <li key={text}>
                {mark}
                {text}
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="hero-paper">
        <div className="hero-sheet" aria-hidden="true">
          <div />
          <div />
        </div>
        <HeroStage />
      </div>
    </section>
  );
}
