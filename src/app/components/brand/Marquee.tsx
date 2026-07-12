import { cn } from "../ui/utils";

/** Faixa horizontal de marcas em loop contínuo (CSS animation). */
export function Marquee({
  items,
  className,
}: {
  items: string[];
  className?: string;
}) {
  const doubled = [...items, ...items];
  return (
    <div className={cn("relative overflow-hidden", className)}>
      <div className="flex w-max animate-[sm-marquee_28s_linear_infinite] gap-800">
        {doubled.map((item, i) => (
          <span
            key={`${item}-${i}`}
            className="font-condensed uppercase tracking-[0.05em] text-[1.6rem] whitespace-nowrap text-slate-500"
          >
            {item}
          </span>
        ))}
      </div>
      <style>{`
        @keyframes sm-marquee {
          from { transform: translateX(0); }
          to { transform: translateX(-50%); }
        }
      `}</style>
    </div>
  );
}
