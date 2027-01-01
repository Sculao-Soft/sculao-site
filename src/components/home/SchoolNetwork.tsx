"use client";

import { useState } from "react";
import { BrandMark } from "@/components/brand/BrandMark";
import { AgtMark } from "@/components/ui/AgtMark";
import { Icon, type IconName } from "@/components/ui/Icon";

/** O computador principal, em percentagem do desenho. */
const MAIN = { x: 42, y: 50 } as const;
const AGT = { x: 86, y: 15 } as const;

/** Os quatro pontos do símbolo, aqui os computadores da escola. */
const ROOMS: readonly { name: string; icon: IconName; x: number; y: number }[] = [
  { name: "Direcção", icon: "accounts", x: MAIN.x, y: 15 },
  { name: "Secretaria", icon: "students", x: 13, y: MAIN.y },
  { name: "Tesouraria", icon: "wallet", x: 71, y: MAIN.y },
  { name: "Professores", icon: "teacher", x: MAIN.x, y: 85 },
];

const at = ({ x, y }: { x: number; y: number }) => ({ left: `${x}%`, top: `${y}%` });

/** O visitante desliga a internet e vê o que pára: só a ligação à AGT. */
export function SchoolNetwork() {
  const [online, setOnline] = useState(true);
  return (
    <div className="network" data-online={online}>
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
        <svg viewBox="0 0 100 100" preserveAspectRatio="none">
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
        {ROOMS.map(({ name, icon, ...place }) => (
          <p key={name} className="network-node" style={at(place)}>
            <span>
              <Icon name={icon} size={24} />
            </span>
            {name}
          </p>
        ))}
        <p className="network-node network-main" style={at(MAIN)}>
          <BrandMark size={84} />
        </p>
        <p className="network-node network-agt" style={at(AGT)}>
          <AgtMark />
          {online ? "Ligada" : "À espera"}
        </p>
      </div>
    </div>
  );
}
