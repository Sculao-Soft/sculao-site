import { Icon, type IconName } from "@/components/ui/Icon";

interface Tile {
  /** Cor e canto redondo, como nas peças da página de entrada da aplicação. */
  className: string;
  icon?: IconName;
}

const TILES: readonly Tile[] = [
  { className: "bg-mosaic-snow rounded-tr-[50%]", icon: "school" },
  { className: "bg-mosaic-peach rounded-bl-[50%]" },
  { className: "bg-mosaic-blue rounded-full", icon: "book" },
  { className: "bg-mosaic-pink rounded-tl-[50%]" },
  { className: "bg-mosaic-mint rounded-full", icon: "graduation" },
  { className: "bg-mosaic-snow rounded-br-[50%]" },
  { className: "bg-mosaic-blue rounded-bl-[50%]", icon: "calendar" },
  { className: "bg-mosaic-snow rounded-full" },
  { className: "bg-mosaic-peach rounded-tl-[50%]", icon: "pencil" },
];

/** Decorativo: os leitores de ecrã passam à frente. */
export function Mosaic() {
  return (
    <div aria-hidden="true" className="grid grid-cols-3">
      {TILES.map(({ className, icon }, index) => (
        <div
          key={index}
          className={`grid aspect-square place-items-center text-ink-primary ${className}`}
        >
          {icon && <Icon name={icon} size={34} strokeWidth={1.4} />}
        </div>
      ))}
    </div>
  );
}
