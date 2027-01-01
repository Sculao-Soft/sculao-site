"use client";

import { useRef, useState, type CSSProperties } from "react";
import { useInView } from "motion/react";
import { BrandMark } from "@/components/brand/BrandMark";
import { AgtMark } from "@/components/ui/AgtMark";
import { Icon } from "@/components/ui/Icon";
import { PERIODS, type Period } from "./periods";

/** Quem trabalha na escola, e o que está a fazer. */
const ROOMS: readonly { who: Period["key"]; name: string; doing: string }[] = [
  { who: "secretaria", name: "Secretaria", doing: "Matrículas" },
  { who: "tesouraria", name: "Tesouraria", doing: "Propinas" },
  { who: "sala", name: "Professores", doing: "Notas" },
  { who: "direccao", name: "Direcção", doing: "Painel" },
];

const INVOICES = [0, 1, 2];

/** A pessoa, recortada da mesma fotografia da folha: não pesa mais nada. */
function Portrait({ who }: { who: Period["key"] }) {
  const person = PERIODS.find(({ key }) => key === who)?.person;
  if (!person) return null;
  const { photo, face } = person;
  const scale = 100 / (face.side * 1.3);
  return (
    <span className="room-photo">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={photo.src}
        width={photo.width}
        height={photo.height}
        alt=""
        loading="lazy"
        style={{
          width: `${photo.width * scale}%`,
          left: `${50 - face.x * scale}%`,
          top: `${47 - face.y * scale}%`,
        }}
      />
    </span>
  );
}

/**
 * O visitante desliga a internet: os quatro postos continuam, à volta do Sculão,
 * e só as facturas ficam à espera do caminho para a AGT.
 */
export function SchoolNetwork() {
  const ref = useRef<HTMLDivElement>(null);
  const seen = useInView(ref, { amount: 0.5 });
  const [online, setOnline] = useState(true);
  return (
    <div ref={ref} className="network" data-online={online} data-seen={seen}>
      <ul className="network-rooms">
        {ROOMS.map(({ who, name, doing }, index) => (
          <li key={who} data-period={who} style={{ "--i": index } as CSSProperties}>
            <Portrait who={who} />
            <p>
              {/* Montar de novo faz o visto voltar a cair: o trabalho continua. */}
              <span key={String(online)} className="room-tick">
                <Icon name="tick" size={16} strokeWidth={3} />
              </span>
              <strong>{name}</strong>
              <span>{doing}</span>
            </p>
          </li>
        ))}
        <li className="network-main" aria-hidden="true">
          <BrandMark size={96} />
        </li>
      </ul>

      <div className="network-outside">
        <div className="network-top">
          <p role="status">
            {online
              ? "As facturas seguem logo para a AGT."
              : "Só as facturas esperam. Seguem quando a internet voltar."}
          </p>
          <button
            type="button"
            role="switch"
            aria-checked={online}
            onClick={() => setOnline(!online)}
          >
            Internet
            <span aria-hidden="true" />
          </button>
        </div>
        <div className="network-road" aria-hidden="true">
          <span className="network-cable" />
          {INVOICES.map((index) => (
            <i key={index} style={{ "--i": index } as CSSProperties} />
          ))}
          <AgtMark />
        </div>
      </div>
    </div>
  );
}
