import * as m from "motion/react-m";
import columns from "@/assets/images/dia/painel-colunas.json";
import narrow from "@/assets/images/dia/painel-estreito.webp";
import wide from "@/assets/images/dia/painel-largo.webp";
import { PencilShape } from "@/components/brand/Pencil";

/** Segundos depois de o computador aparecer (ver `DirectionPanel`). */
const GROW_AT = 0.5;
const PENCIL_AT = 1.3;
const PENCIL_FOR = 0.95;

interface Ring {
  cx: number;
  cy: number;
  rx: number;
  ry: number;
}

/** Volta e meia quarto, sem fechar certo: é feita à mão. */
function ringPoints({ cx, cy, rx, ry }: Ring) {
  return Array.from({ length: 33 }, (_, index) => {
    const turn = -2.3 + (index / 32) * 7;
    const drift = 1 + (index / 32) * 0.1;
    // Duas casas chegam, e assim o servidor e o navegador escrevem o mesmo valor.
    return [cx + Math.cos(turn) * rx * drift, cy + Math.sin(turn) * ry * drift].map(
      (value) => Math.round(value * 100) / 100
    );
  });
}

const VIEWS = [
  // `ring`: o valor «Fora do prazo», em unidades do desenho.
  { id: "wide", bars: columns.wide, width: 160, height: 100, ring: { cx: 110, cy: 34, rx: 11.6, ry: 6 }, pencil: 0.11 },
  { id: "narrow", bars: columns.narrow, width: 133.3, height: 100, ring: { cx: 28, cy: 22.5, rx: 23, ry: 10.5 }, pencil: 0.17 },
] as const;

/**
 * O Painel Geral verdadeiro, com alunos fictícios. As colunas do gráfico são
 * desenhadas por cima, para crescerem, e o lápis marca o que falta receber.
 */
export function DashboardScreen() {
  return (
    <div className="laptop-screen">
      <picture>
        <source media="(min-width: 640px)" srcSet={wide.src} />
        <img
          src={narrow.src}
          width={narrow.width}
          height={narrow.height}
          loading="lazy"
          alt="Painel do Sculão: dinheiro recebido este mês, o que está fora do prazo e um gráfico com o recebido nos últimos 12 meses."
        />
      </picture>
      {VIEWS.map(({ id, bars, width, height, ring, pencil }) => {
        const points = ringPoints(ring);
        const times = points.map((_, index) => index / (points.length - 1));
        return (
          <svg
            key={id}
            data-view={id}
            viewBox={`0 0 ${width} ${height}`}
            preserveAspectRatio="none"
            aria-hidden="true"
          >
            {bars.map(([x, y, w, h], index) => (
              <m.rect
                key={x}
                data-reveal
                x={(x / 100) * width}
                y={(y / 100) * height}
                width={(w / 100) * width}
                height={(h / 100) * height}
                rx={0.5}
                fill="var(--sc-brand)"
                style={{ originY: 1 }}
                variants={{
                  hidden: { scaleY: 0 },
                  shown: {
                    scaleY: 1,
                    transition: {
                      type: "spring",
                      stiffness: 190,
                      damping: 17,
                      delay: GROW_AT + index * 0.055,
                    },
                  },
                }}
              />
            ))}
            <m.path
              d={`M${points.map((point) => point.map((n) => n.toFixed(2)).join(" ")).join("L")}`}
              fill="none"
              stroke="var(--sc-brand-end)"
              strokeWidth={0.75}
              strokeLinecap="round"
              strokeLinejoin="round"
              variants={{
                hidden: { pathLength: 0, opacity: 0 },
                shown: {
                  pathLength: 1,
                  opacity: 1,
                  transition: {
                    pathLength: { duration: PENCIL_FOR, ease: "linear", delay: PENCIL_AT },
                    opacity: { duration: 0.01, delay: PENCIL_AT },
                  },
                },
              }}
            />
            <m.g
              variants={{
                hidden: { x: points[0][0], y: points[0][1], opacity: 0 },
                shown: {
                  x: points.map(([x]) => x),
                  y: points.map(([, y]) => y),
                  opacity: [0, 1, 1, 0],
                  transition: {
                    x: { duration: PENCIL_FOR, ease: "linear", times, delay: PENCIL_AT },
                    y: { duration: PENCIL_FOR, ease: "linear", times, delay: PENCIL_AT },
                    opacity: {
                      duration: PENCIL_FOR + 0.6,
                      times: [0, 0.08, 0.8, 1],
                      delay: PENCIL_AT - 0.12,
                    },
                  },
                },
              }}
            >
              <g transform={`scale(${pencil}) rotate(50) translate(0 -31)`}>
                <PencilShape />
              </g>
            </m.g>
          </svg>
        );
      })}
    </div>
  );
}
