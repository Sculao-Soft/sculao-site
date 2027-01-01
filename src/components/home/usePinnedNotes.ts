import { useEffect, type RefObject } from "react";
import { useMotionValue, useScroll, useSpring, useTransform } from "motion/react";

/** Posição na página sem contar com as transformações. */
function place(element: HTMLElement) {
  let x = 0;
  let y = 0;
  let node: HTMLElement | null = element;
  while (node) {
    x += node.offsetLeft;
    y += node.offsetTop;
    node = node.offsetParent as HTMLElement | null;
  }
  return { x, y };
}

/**
 * Dois recados começam colados no hero, nos lugares marcados com `data-pin`, e
 * descem com a página até à secretária. Devolve a queda: 0 no hero, 1 em baixo.
 */
export function usePinnedNotes(listRef: RefObject<HTMLElement | null>) {
  const { scrollY } = useScroll();
  /** Quanto se desce até eles pousarem. */
  const reach = useMotionValue(1);
  const fall = useTransform(() =>
    Math.min(1, Math.max(0, scrollY.get() / reach.get()))
  );

  useEffect(() => {
    const list = listRef.current;
    const section = list?.closest("section");
    if (!list || !section) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const measure = () => {
      reach.set(Math.max(1, place(section).y * 0.9));
      document.querySelectorAll<HTMLElement>("[data-pin]").forEach((pin) => {
        const note = list.querySelector<HTMLElement>(
          `[data-period="${pin.dataset.pin}"]`
        );
        if (!note) return;
        const from = place(pin);
        const to = place(note);
        note.style.setProperty("--pin-x", `${from.x - to.x}px`);
        note.style.setProperty("--pin-y", `${from.y - to.y}px`);
        note.dataset.pinned = "";
      });
    };
    const observer = new ResizeObserver(measure);
    observer.observe(document.body);
    return () => observer.disconnect();
  }, [listRef, reach]);

  return useSpring(fall, { stiffness: 170, damping: 28 });
}
