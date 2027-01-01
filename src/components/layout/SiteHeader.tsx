import Link from "next/link";
import { Logo } from "@/components/brand/Logo";
import { Icon } from "@/components/ui/Icon";
import { LinkButton } from "@/components/ui/LinkButton";
import { site } from "@/config/site";
import { demoUrl } from "@/lib/whatsapp";

interface SiteHeaderProps {
  /** `hero`: por cima do hero, sem fundo próprio. */
  tone?: "page" | "hero";
}

export function SiteHeader({ tone = "page" }: SiteHeaderProps) {
  const overHero = tone === "hero";
  return (
    <header
      className={`flex w-full items-center justify-between gap-4 px-(--page-gutter) py-4 text-ink-primary lg:py-5 ${overHero ? "absolute inset-x-0 top-0 z-10" : ""}`}
    >
      <Link href="/" className="inline-flex min-h-11 items-center">
        <Logo tone={overHero ? "mono" : "color"} />
      </Link>
      <div className="flex items-center gap-2 lg:gap-5">
        <a
          href={site.social.tiktok}
          className="hidden min-h-11 items-center gap-2 text-[15px] font-medium hover:underline hover:underline-offset-4 lg:inline-flex"
        >
          <Icon name="tiktok" size={19} />
          {site.social.tiktok.split("/").at(-1)}
        </a>
        <LinkButton variant="outline" size="md" href={demoUrl}>
          <span className="sm:hidden">Pedir demo</span>
          <span className="hidden sm:inline">Pedir demonstração</span>
        </LinkButton>
      </div>
    </header>
  );
}
