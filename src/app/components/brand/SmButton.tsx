import { cn } from "../ui/utils";

type Variant = "solid" | "acid" | "ghost";

interface BaseProps {
  children: React.ReactNode;
  variant?: Variant;
  arrow?: boolean;
  className?: string;
}

const base =
  "inline-flex items-center justify-center gap-200 font-mono uppercase tracking-[0.14em] text-[0.72rem] leading-none px-500 py-300 rounded-none transition-colors cursor-pointer select-none";

const variants: Record<Variant, string> = {
  solid: "bg-ink-900 text-white hover:bg-ink-700 border border-ink-900",
  acid: "bg-acid-400 text-ink-900 hover:bg-acid-400/85 border border-acid-400",
  ghost:
    "bg-transparent text-ink-900 border border-[rgba(11,18,32,0.25)] hover:border-ink-900",
};

/** Botão de marca: sólido / acid / ghost outline, label mono caixa alta + seta →. */
export function SmButton({
  children,
  variant = "solid",
  arrow = true,
  className,
  ...rest
}: BaseProps & React.ButtonHTMLAttributes<HTMLButtonElement>) {
  return (
    <button className={cn(base, variants[variant], className)} {...rest}>
      {children}
      {arrow && <span aria-hidden>→</span>}
    </button>
  );
}

export function SmLink({
  children,
  variant = "solid",
  arrow = true,
  className,
  ...rest
}: BaseProps & React.AnchorHTMLAttributes<HTMLAnchorElement>) {
  return (
    <a className={cn(base, variants[variant], className)} {...rest}>
      {children}
      {arrow && <span aria-hidden>→</span>}
    </a>
  );
}
