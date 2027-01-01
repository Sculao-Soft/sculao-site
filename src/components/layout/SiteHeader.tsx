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

/** O risco a lápis por baixo da ligação. */
const PencilLine = () => (
  <svg viewBox="0 0 100 8" preserveAspectRatio="none" aria-hidden="true">
    <path d="M2 5.5C18 2.5 34 2 52 3.6S84 6 98 2.8" />
  </svg>
);

interface SiteHeaderProps {
  /** `hero`: por cima do laranja, com o logótipo de uma só cor. */
  tone?: "hero" | "page";
}

export function SiteHeader({ tone = "page" }: SiteHeaderProps) {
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
    <header className="site-header" data-tone={tone}>
      <a href="#conteudo" className="skip-link">
        Saltar para o conteúdo
      </a>
      <div className="site-bar">
        <Link href="/" className="inline-flex min-h-11 items-center">
          <Logo tone={tone === "hero" ? "mono" : "color"} />
        </Link>

        <nav aria-label="Secções" className="site-nav">
          {site.nav.map(({ id, label }) => (
            <Link key={id} href={`/#${id}`}>
              {label}
              <PencilLine />
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-1 sm:gap-2 lg:gap-14">
          <a href={site.social.tiktok} className="site-tiktok">
            <Icon name="tiktok" size={19} />
            {site.social.tiktok.split("/").at(-1)}
          </a>
          <LinkButton variant="outline" size="md" href={demoUrl}>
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
            <Icon name={open ? "close" : "menu"} size={26} strokeWidth={2} />
          </button>
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <m.div
            id="menu"
            className="site-menu"
            initial={{ y: "-100%" }}
            animate={{ y: 0 }}
            exit={{ y: "-105%" }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
          >
            <nav aria-label="Menu">
              {site.nav.map(({ id, label }) => (
                <Link key={id} href={`/#${id}`} onClick={() => setOpen(false)}>
                  {label}
                </Link>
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
