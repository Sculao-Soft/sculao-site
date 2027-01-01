import { site } from "@/config/site";
import { BrandMark } from "./BrandMark";

export function Logo() {
  return (
    <span className="inline-flex items-center gap-2.5">
      <BrandMark size={34} />
      <span className="text-[22px] font-semibold tracking-[-0.025em] text-ink-primary">
        {site.name}
      </span>
    </span>
  );
}
