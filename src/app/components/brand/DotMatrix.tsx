import { cn } from "../ui/utils";

/** Textura dot-matrix / halftone gerada via radial-gradient. Assinatura visual do sistema. */
export function DotMatrix({
  className,
  color = "rgba(159,179,192,0.35)",
  size = 10,
  dot = 1.4,
}: {
  className?: string;
  color?: string;
  size?: number;
  dot?: number;
}) {
  return (
    <div
      aria-hidden
      className={cn("pointer-events-none", className)}
      style={{
        backgroundImage: `radial-gradient(${color} ${dot}px, transparent ${dot}px)`,
        backgroundSize: `${size}px ${size}px`,
      }}
    />
  );
}
