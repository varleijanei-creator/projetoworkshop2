import { ImageWithFallback } from "../figma/ImageWithFallback";
import { SectionMeta } from "../brand/SectionMeta";
import { type Motorcycle, formatPreco } from "../../data/motorcycles";

const SELO_STYLES: Record<string, string> = {
  RARO: "bg-acid-400 text-ink-900",
  "NOVO": "bg-cobalt-500 text-white",
  "ÚLTIMA UNIDADE": "bg-signal-500 text-white",
  "RESERVADO": "bg-ink-700 text-white",
  "EDIÇÃO LIMITADA": "bg-acid-400 text-ink-900",
};

export function MotoCard({
  moto,
  onSelect,
}: {
  moto: Motorcycle;
  onSelect?: (m: Motorcycle) => void;
}) {
  return (
    <article className="group border border-[rgba(11,18,32,0.12)] bg-white flex flex-col">
      <div className="relative aspect-[4/3] overflow-hidden bg-slate-300">
        <ImageWithFallback
          src={moto.imagem}
          alt={`${moto.marca} ${moto.modelo}`}
          className="w-full h-full object-cover grayscale-[25%] group-hover:grayscale-0 transition-[filter] duration-500"
        />
        {moto.selo && (
          <span
            className={`absolute top-300 left-300 font-mono uppercase text-[0.62rem] tracking-[0.12em] px-200 py-100 ${
              SELO_STYLES[moto.selo] ?? "bg-ink-900 text-white"
            }`}
          >
            {moto.selo}
          </span>
        )}
        <span className="absolute top-300 right-300 bg-white/85 text-ink-900 font-mono uppercase text-[0.6rem] tracking-[0.1em] px-200 py-100">
          {moto.categoria}
        </span>
      </div>

      <div className="p-400 flex flex-col flex-1">
        <SectionMeta className="text-slate-500 block mb-200">
          {moto.ano} · {moto.km.toLocaleString("pt-BR")} km · {moto.cor}
        </SectionMeta>
        <h3 className="font-condensed uppercase text-[1.4rem] leading-none mb-300">
          {moto.marca} {moto.modelo}
        </h3>
        <p className="text-slate-500 text-[0.88rem] leading-[1.55] mb-400 flex-1">
          {moto.descricao}
        </p>
        <div className="flex items-center justify-between border-t border-[rgba(11,18,32,0.1)] pt-300">
          <span className="font-condensed text-[1.4rem] leading-none">
            {formatPreco(moto.precoValor)}
          </span>
          <button
            onClick={() => onSelect?.(moto)}
            className="inline-flex items-center gap-200 font-mono uppercase tracking-[0.12em] text-[0.68rem] text-ink-900 hover:text-cobalt-500 transition-colors"
          >
            Ver detalhes <span aria-hidden>→</span>
          </button>
        </div>
      </div>
    </article>
  );
}
