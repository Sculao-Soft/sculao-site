import {
  ArrowDown02Icon,
  Audit01Icon,
  Cancel01Icon,
  Cashier02Icon,
  ComputerIcon,
  DatabaseBackupIcon,
  Doc01Icon,
  FileExportIcon,
  Invoice01Icon,
  Location01Icon,
  Menu09Icon,
  MinusSignIcon,
  MoneyReceive01Icon,
  PlusSignIcon,
  PrinterIcon,
  SchoolReportCardIcon,
  SentIcon,
  StudentsIcon,
  TeacherIcon,
  Tick02Icon,
  TiktokIcon,
  UserShield01Icon,
  Wallet01Icon,
  WhatsappIcon,
  WifiOffIcon,
} from "@hugeicons/core-free-icons";
import { HugeiconsIcon } from "@hugeicons/react";

/** Os ícones do site, todos da biblioteca da aplicação (Hugeicons). */
const ICONS = {
  accounts: UserShield01Icon,
  arrowDown: ArrowDown02Icon,
  audit: Audit01Icon,
  backup: DatabaseBackupIcon,
  cash: Cashier02Icon,
  close: Cancel01Icon,
  computer: ComputerIcon,
  document: Doc01Icon,
  export: FileExportIcon,
  invoice: Invoice01Icon,
  menu: Menu09Icon,
  minus: MinusSignIcon,
  money: MoneyReceive01Icon,
  offline: WifiOffIcon,
  pin: Location01Icon,
  plus: PlusSignIcon,
  printer: PrinterIcon,
  report: SchoolReportCardIcon,
  send: SentIcon,
  students: StudentsIcon,
  teacher: TeacherIcon,
  tick: Tick02Icon,
  tiktok: TiktokIcon,
  wallet: Wallet01Icon,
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
