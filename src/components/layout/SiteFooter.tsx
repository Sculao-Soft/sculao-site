import Link from "next/link";
import { Logo } from "@/components/brand/Logo";
import { Icon } from "@/components/ui/Icon";
import { site } from "@/config/site";
import { demoUrl } from "@/lib/whatsapp";

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div>
        <Logo tone="mono" />
        <p>Gestão escolar feita em Angola.</p>
      </div>
      <nav aria-label="Rodapé">
        {site.nav.map(({ id, label }) => (
          <Link key={id} href={`/#${id}`}>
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
          {site.social.tiktok.split("/").at(-1)}
        </a>
      </p>
    </footer>
  );
}
