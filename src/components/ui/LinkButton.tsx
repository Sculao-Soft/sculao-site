import type { ComponentProps } from "react";

const VARIANTS = {
  // Texto escuro: branco sobre este laranja não se lê bem (2,2:1).
  primary: "bg-brand text-ink-primary hover:bg-brand-hover",
  secondary:
    "border border-border-default bg-surface-canvas text-ink-primary hover:bg-surface-chrome",
} as const;

interface LinkButtonProps extends ComponentProps<"a"> {
  variant?: keyof typeof VARIANTS;
}

/** Ligação para fora do site, com aspecto de botão. */
export function LinkButton({
  variant = "primary",
  className = "",
  ...props
}: LinkButtonProps) {
  return (
    <a
      {...props}
      className={`inline-flex min-h-12 items-center justify-center gap-2 rounded-[8px] px-5 text-[16px] font-medium tracking-[-0.01em] transition-colors ${VARIANTS[variant]} ${className}`}
    />
  );
}
