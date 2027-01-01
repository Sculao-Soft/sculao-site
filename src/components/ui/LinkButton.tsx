import type { ComponentProps } from "react";

const VARIANTS = {
  ink: "bg-ink-primary text-ink-inverse hover:bg-[#35333b]",
  brand: "bg-brand text-ink-primary hover:bg-brand-light",
  outline:
    "border-2 border-ink-primary text-ink-primary hover:bg-ink-primary hover:text-ink-inverse",
} as const;

const SIZES = {
  md: "min-h-11 px-4 text-[15px]",
  lg: "min-h-13 px-6 text-[17px]",
} as const;

interface LinkButtonProps extends ComponentProps<"a"> {
  variant?: keyof typeof VARIANTS;
  size?: keyof typeof SIZES;
}

/** Ligação para fora do site, com aspecto de botão. */
export function LinkButton({
  variant = "ink",
  size = "lg",
  className = "",
  ...props
}: LinkButtonProps) {
  return (
    <a
      {...props}
      className={`inline-flex items-center justify-center gap-2 rounded-[10px] font-medium tracking-[-0.01em] whitespace-nowrap transition-[background-color,scale] active:scale-[0.98] ${VARIANTS[variant]} ${SIZES[size]} ${className}`}
    />
  );
}
