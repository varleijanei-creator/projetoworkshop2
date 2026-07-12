import { cn } from "../ui/utils";

/** Rótulo mono [BRACKETED] — a "voz do sistema" (status, coordenadas, metadados). */
export function SectionMeta({
  children,
  className,
  as: Tag = "span",
}: {
  children: React.ReactNode;
  className?: string;
  as?: "span" | "div" | "p";
}) {
  return (
    <Tag
      className={cn(
        "font-mono uppercase tracking-[0.18em] text-[0.7rem] leading-[1.4]",
        className,
      )}
    >
      [{children}]
    </Tag>
  );
}
