import { ImageWithFallback } from "../figma/ImageWithFallback";
import { cn } from "../ui/utils";

/** Crop de imagem em forma pill/definida, com wash frio slate — imagem fragmentada em colagem. */
export function PillImage({
  src,
  alt,
  className,
  imgClassName,
  rounded = "pill",
  desaturate = false,
}: {
  src: string;
  alt: string;
  className?: string;
  imgClassName?: string;
  rounded?: "pill" | "none";
  desaturate?: boolean;
}) {
  return (
    <div
      className={cn(
        "overflow-hidden bg-slate-300",
        rounded === "pill" ? "rounded-[999px]" : "rounded-none",
        className,
      )}
    >
      <ImageWithFallback
        src={src}
        alt={alt}
        className={cn(
          "w-full h-full object-cover",
          desaturate && "grayscale-[35%] contrast-[1.05]",
          imgClassName,
        )}
      />
    </div>
  );
}
