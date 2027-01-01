import {
  ArrowDown02Icon,
  Cancel01Icon,
  Menu09Icon,
  MinusSignIcon,
  MoneyReceive01Icon,
  PlusSignIcon,
  Tick02Icon,
  TiktokIcon,
  WhatsappIcon,
} from "@hugeicons/core-free-icons";
import { HugeiconsIcon } from "@hugeicons/react";

/** Os ícones do site, todos da biblioteca da aplicação (Hugeicons). */
const ICONS = {
  arrowDown: ArrowDown02Icon,
  close: Cancel01Icon,
  menu: Menu09Icon,
  minus: MinusSignIcon,
  money: MoneyReceive01Icon,
  plus: PlusSignIcon,
  tick: Tick02Icon,
  tiktok: TiktokIcon,
  whatsapp: WhatsappIcon,
} as const;

export type IconName = keyof typeof ICONS;

interface IconProps {
  name: IconName;
  size?: number;
  strokeWidth?: number;
  className?: string;
}

/** Sempre decorativo: o texto ao lado, ou o `aria-label`, é que diz o que é. */
export function Icon({ name, size = 20, strokeWidth = 1.6, className }: IconProps) {
  return (
    <HugeiconsIcon
      icon={ICONS[name]}
      size={size}
      strokeWidth={strokeWidth}
      className={className}
      aria-hidden="true"
    />
  );
}
