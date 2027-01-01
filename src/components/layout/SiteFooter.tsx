import { Icon } from "@/components/ui/Icon";
import { site } from "@/config/site";

export function SiteFooter() {
  return (
    <footer className="border-t border-border-chrome">
      <div className="mx-auto flex w-full max-w-6xl flex-wrap items-center justify-between gap-x-6 gap-y-2 px-5 py-5 text-[14px] text-ink-secondary sm:px-8">
        <p>{site.name}. Feito em Angola.</p>
        <a
          href={site.social.tiktok}
          className="inline-flex min-h-11 items-center gap-2 hover:text-ink-primary"
        >
          <Icon name="tiktok" size={18} />
          TikTok
        </a>
      </div>
    </footer>
  );
}
