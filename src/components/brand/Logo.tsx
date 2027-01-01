import { site } from "@/config/site";
import { BrandMark } from "./BrandMark";

interface LogoProps {
  /** `mono`: uma só cor, a do texto à volta, para fundos de cor. */
  tone?: "color" | "mono";
}

export function Logo({ tone = "color" }: LogoProps) {
  return (
    <span
      className={`inline-flex items-center gap-2.5 ${tone === "color" ? "text-ink-primary" : ""}`}
    >
      <BrandMark size={36} tone={tone} />
      <span className="text-[24px] font-semibold tracking-[-0.025em]">
        {site.name}
      </span>
    </span>
  );
}
