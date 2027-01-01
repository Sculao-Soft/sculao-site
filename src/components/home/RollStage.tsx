import { useEffect, useRef, type KeyboardEvent, type RefObject } from "react";
import { Pencil } from "./Pencil";
import { ROLL } from "./roll";

interface RollStageProps {
  stageRef: RefObject<HTMLDivElement | null>;
  active: number;
  present: ReadonlySet<number>;
  started: boolean;
  onCall: (index: number) => void;
}

/** O computador, as pessoas que se levantam atrás dele e a lista da chamada. */
export function RollStage({
  stageRef,
  active,
  present,
  started,
  onCall,
}: RollStageProps) {
  const listRef = useRef<HTMLDivElement>(null);
  const pencilRef = useRef<HTMLDivElement>(null);

  // Leva a ponta do lápis ao quadrado de quem está a ser chamado.
  useEffect(() => {
    const list = listRef.current;
    const pencil = pencilRef.current;
    if (!list || !pencil) return;
    const point = () => {
      const box = list.querySelectorAll("[data-box]")[active];
      const from = list.getBoundingClientRect();
      const to = box.getBoundingClientRect();
      const x = to.left - from.left + to.width / 2;
      const y = to.top - from.top + to.height / 2;
      pencil.style.translate = `${x}px ${y}px`;
    };
    point();
    const observer = new ResizeObserver(point);
    observer.observe(list);
    return () => observer.disconnect();
  }, [active]);

  function onKeyDown(event: KeyboardEvent) {
    const last = ROLL.length - 1;
    const next = {
      ArrowRight: active === last ? 0 : active + 1,
      ArrowLeft: active === 0 ? last : active - 1,
      Home: 0,
      End: last,
    }[event.key];
    if (next === undefined) return;
    event.preventDefault();
    onCall(next);
    listRef.current?.querySelectorAll<HTMLElement>("[role=tab]")[next].focus();
  }

  return (
    <div ref={stageRef} className="hero-stage">
      {/* Atalho para quem usa o rato: os botões da lista fazem o mesmo. */}
      <div className="hero-people" aria-hidden="true">
        {ROLL.map(({ id, photo, corner, answer }, index) => (
          <div
            key={id}
            className="hero-person"
            data-up={started && index === active}
            onClick={() => onCall(index)}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={photo.src}
              width={photo.width}
              height={photo.height}
              alt=""
              data-corner={corner}
            />
            <span className="hero-answer">{answer}</span>
          </div>
        ))}
      </div>

      <div className="hero-monitor">
        <div className="hero-screen">
          {ROLL.map(({ id, screen }, index) => (
            <div
              key={id}
              id={`ecra-${id}`}
              role="tabpanel"
              aria-labelledby={`chamada-${id}`}
              aria-hidden={index !== active}
              data-active={index === active}
            >
              <picture>
                <source media="(min-width: 640px)" srcSet={screen.wide.src} />
                <img
                  src={screen.narrow.src}
                  width={screen.narrow.width}
                  height={screen.narrow.height}
                  alt={screen.alt}
                  fetchPriority={index === 0 ? "high" : "low"}
                />
              </picture>
            </div>
          ))}
        </div>
        <div className="hero-stand" />
      </div>

      <div
        ref={listRef}
        role="tablist"
        aria-label="O que o Sculão organiza"
        className="hero-roll"
        onKeyDown={onKeyDown}
      >
        {ROLL.map(({ id, name }, index) => (
          <button
            key={id}
            type="button"
            role="tab"
            id={`chamada-${id}`}
            aria-controls={`ecra-${id}`}
            aria-selected={index === active}
            tabIndex={index === active ? 0 : -1}
            data-present={present.has(index)}
            onClick={() => onCall(index)}
          >
            <span aria-hidden="true" className="hero-number">
              {index + 1}
            </span>
            {name}
            <svg data-box viewBox="0 0 24 24" aria-hidden="true">
              <path d="M6.5 12.6 10.6 16.6 18 8" pathLength={1} />
            </svg>
          </button>
        ))}
        <div ref={pencilRef} className="hero-pencil">
          <Pencil key={active} />
        </div>
      </div>
    </div>
  );
}
