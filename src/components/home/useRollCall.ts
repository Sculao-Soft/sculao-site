import { useCallback, useEffect, useRef, useState, type RefObject } from "react";
import { ROLL } from "./roll";

/** Tempo para a folha entrar e as pessoas se sentarem (ver `hero.css`). */
const INTRO_MS = 1900;
const TURN_MS = 2300;

/**
 * Faz a chamada uma vez, quando o ecrã está à vista, e pára na última pessoa.
 * Se o visitante escolher alguém, a chamada passa a ser dele.
 */
export function useRollCall(stage: RefObject<HTMLElement | null>) {
  const [active, setActive] = useState(0);
  /** Quem já respondeu. Vazio até a chamada começar. */
  const [present, setPresent] = useState<ReadonlySet<number>>(new Set());
  const timer = useRef<number | undefined>(undefined);

  const answer = useCallback((index: number) => {
    setActive(index);
    setPresent((current) => new Set(current).add(index));
  }, []);

  const call = useCallback(
    (index: number) => {
      window.clearTimeout(timer.current);
      timer.current = -1;
      answer(index);
    },
    [answer]
  );

  useEffect(() => {
    const element = stage.current;
    if (!element) return;
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const mountedAt = performance.now();

    function turn(index: number) {
      answer(index);
      if (index + 1 < ROLL.length) {
        timer.current = window.setTimeout(() => turn(index + 1), TURN_MS);
      }
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        observer.disconnect();
        if (timer.current !== undefined) return;
        if (still) return setPresent(new Set(ROLL.keys()));
        const wait = Math.max(200, INTRO_MS - (performance.now() - mountedAt));
        timer.current = window.setTimeout(() => turn(0), wait);
      },
      { threshold: 0.45 }
    );
    observer.observe(element);
    return () => {
      observer.disconnect();
      window.clearTimeout(timer.current);
      timer.current = undefined;
    };
  }, [answer, stage]);

  return { active, present, started: present.size > 0, call };
}
