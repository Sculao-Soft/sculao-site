"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { AnimatePresence } from "motion/react";
import * as m from "motion/react-m";
import { Logo } from "@/components/brand/Logo";
import { Icon } from "@/components/ui/Icon";
import { LinkButton } from "@/components/ui/LinkButton";
import { site } from "@/config/site";
import { demoUrl } from "@/lib/whatsapp";

/** A secção que está a meio do ecrã. */
function useCurrentSection() {
  const [current, setCurrent] = useState<string | null>(null);
  useEffect(() => {
    const visible = new Set<string>();
    const observer = new IntersectionObserver(
      (entries) => {
        for (const { target, isIntersecting } of entries) {
          if (isIntersecting) visible.add(target.id);
          else visible.delete(target.id);
        }
        setCurrent(site.nav.find(({ id }) => visible.has(id))?.id ?? null);
      },
      { rootMargin: "-45% 0px -50%" }
    );
    for (const { id } of site.nav) {
      const section = document.getElementById(id);
      if (section) observer.observe(section);
    }
    return () => observer.disconnect();
  }, []);
  return current;
}

/** O risco a lápis por baixo da secção em que se está. */
const PencilLine = () => (
  <svg viewBox="0 0 100 8" preserveAspectRatio="none" aria-hidden="true">
    <path d="M2 5.5C18 2.5 34 2 52 3.6S84 6 98 2.8" />
  </svg>
);

/** Uma folha por cima da página: acompanha a leitura e diz onde se está. */
export function SiteHeader() {
  const current = useCurrentSection();
  const [open, setOpen] = useState(false);
  const toggleRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = ({ key }: KeyboardEvent) => {
      if (key !== "Escape") return;
      setOpen(false);
      toggleRef.current?.focus();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open]);

  return (
    <header className="site-header">
      <div className="site-bar">
        <Link
          href="/"
          className="inline-flex min-h-11 items-center"
          onClick={() => setOpen(false)}
        >
          <Logo />
        </Link>

        <nav aria-label="Secções" className="site-nav">
          {site.nav.map(({ id, label }) => (
            <Link
              key={id}
              href={`/#${id}`}
              aria-current={current === id ? "location" : undefined}
            >
              {label}
              <PencilLine />
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-1.5">
          <LinkButton size="md" href={demoUrl}>
            <span className="sm:hidden">Pedir demo</span>
            <span className="hidden sm:inline">Pedir demonstração</span>
          </LinkButton>
          <button
            ref={toggleRef}
            type="button"
            className="site-toggle"
            aria-expanded={open}
            aria-controls="menu"
            aria-label={open ? "Fechar o menu" : "Abrir o menu"}
            onClick={() => setOpen(!open)}
          >
            <Icon name={open ? "close" : "menu"} size={24} strokeWidth={1.8} />
          </button>
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <m.div
            id="menu"
            className="site-menu"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.32, ease: [0.16, 1, 0.3, 1] }}
          >
            <nav aria-label="Menu">
              {site.nav.map(({ id, label }, index) => (
                <m.div
                  key={id}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.06 + index * 0.05 }}
                >
                  <Link href={`/#${id}`} onClick={() => setOpen(false)}>
                    {label}
                  </Link>
                </m.div>
              ))}
            </nav>
            <p>
              <a href={demoUrl}>
                <Icon name="whatsapp" />
                {site.whatsapp.label}
              </a>
              <a href={site.social.tiktok}>
                <Icon name="tiktok" />
                TikTok
              </a>
            </p>
          </m.div>
        )}
      </AnimatePresence>
    </header>
  );
}
