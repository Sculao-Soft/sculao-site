import { Icon } from "@/components/ui/Icon";
import { site } from "@/config/site";

export function SiteFooter() {
  return (
    <footer className="border-t border-border-chrome">
      <div className="flex w-full flex-wrap items-center justify-between gap-x-6 gap-y-2 px-(--page-gutter) py-5 text-[14px] text-ink-secondary">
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
