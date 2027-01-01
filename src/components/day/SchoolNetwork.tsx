"use client";

import { useRef, useState } from "react";
import { useInView } from "motion/react";
import { BrandMark } from "@/components/brand/BrandMark";
import { AgtMark } from "@/components/ui/AgtMark";
import { PERIODS, type Period } from "./periods";

/** O computador principal, em percentagem do desenho. */
const MAIN = { x: 42, y: 50 } as const;
const AGT = { x: 86, y: 15 } as const;

/** Os quatro pontos do símbolo, aqui os computadores de quem responde no dia. */
const ROOMS: readonly { name: string; who: Period["key"]; x: number; y: number }[] = [
  { name: "Direcção", who: "direccao", x: MAIN.x, y: 15 },
  { name: "Secretaria", who: "secretaria", x: 13, y: MAIN.y },
  { name: "Tesouraria", who: "tesouraria", x: 71, y: MAIN.y },
  { name: "Professores", who: "sala", x: MAIN.x, y: 85 },
];

/** A cara, recortada da mesma fotografia da folha: não pesa mais nada. */
function Portrait({ who }: { who: Period["key"] }) {
  const person = PERIODS.find(({ key }) => key === who)?.person;
  if (!person) return null;
  const { photo, face } = person;
  const scale = 100 / face.side;
  return (
    <span className="network-photo" data-period={who}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={photo.src}
        width={photo.width}
        height={photo.height}
        alt=""
        loading="lazy"
        style={{
          width: `${photo.width * scale}%`,
          left: `${(face.side / 2 - face.x) * scale}%`,
          top: `${(face.side / 2 - face.y) * scale}%`,
        }}
      />
    </span>
  );
}

const at = ({ x, y }: { x: number; y: number }) => ({ left: `${x}%`, top: `${y}%` });

/** O visitante desliga a internet e vê o que pára: só a ligação à AGT. */
export function SchoolNetwork() {
  const ref = useRef<HTMLDivElement>(null);
  const seen = useInView(ref, { amount: 0.5 });
  const [online, setOnline] = useState(true);
  return (
    <div ref={ref} className="network" data-online={online} data-seen={seen}>
      <div className="network-top">
        <p role="status">
          {online
            ? "Com internet, as facturas seguem para a AGT."
            : "Sem internet, a escola continua a trabalhar. Só a AGT espera pela ligação."}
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

      <div className="network-map" aria-hidden="true">
        {/* Montar de novo faz os dados voltarem a andar quando a ligação muda. */}
        <svg key={String(online)} viewBox="0 0 100 100" preserveAspectRatio="none">
          {ROOMS.map(({ name, x, y }) => (
            <g key={name}>
              <path d={`M${MAIN.x} ${MAIN.y}L${x} ${y}`} />
              <path className="network-data" d={`M${x} ${y}L${MAIN.x} ${MAIN.y}`} />
            </g>
          ))}
          <g className="network-outside">
            <path d={`M${MAIN.x} ${MAIN.y}L${AGT.x} ${AGT.y}`} />
            <path
              className="network-data"
              d={`M${MAIN.x} ${MAIN.y}L${AGT.x} ${AGT.y}`}
            />
          </g>
        </svg>
        {ROOMS.map(({ name, who, ...place }) => (
          <p key={name} className="network-node" style={at(place)}>
            <Portrait who={who} />
            <span className="network-name">{name}</span>
          </p>
        ))}
        <p className="network-node network-main" style={at(MAIN)}>
          <BrandMark size={84} />
        </p>
        <p className="network-node network-agt" style={at(AGT)}>
          <AgtMark />
          <span className="network-name">{online ? "Ligada" : "À espera"}</span>
        </p>
      </div>
    </div>
  );
}
