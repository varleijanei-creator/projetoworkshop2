import { Sheet, SheetContent, SheetTitle } from "../ui/sheet";
import { ImageWithFallback } from "../figma/ImageWithFallback";
import { SectionMeta } from "../brand/SectionMeta";
import { type Motorcycle, formatPreco, whatsappLink } from "../../data/motorcycles";

export function MotoDetailDrawer({
  moto,
  open,
  onOpenChange,
}: {
  moto: Motorcycle | null;
  open: boolean;
  onOpenChange: (v: boolean) => void;
}) {
  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetContent
        side="right"
        className="w-full sm:max-w-[520px] bg-paper-50 text-ink-900 p-0 overflow-y-auto border-l border-[rgba(11,18,32,0.15)]"
      >
        {moto && (
          <div>
            <SheetTitle className="sr-only">
              {moto.marca} {moto.modelo}
            </SheetTitle>

            {/* Imagem com marca d'água tipográfica */}
            <div className="relative aspect-[4/3] overflow-hidden bg-ink-900">
              <ImageWithFallback
                src={moto.imagem}
                alt={`${moto.marca} ${moto.modelo}`}
                className="w-full h-full object-cover grayscale-[25%]"
              />
              <span className="pointer-events-none absolute bottom-[-0.15em] left-300 font-condensed uppercase text-white/15 text-[5rem] leading-none">
                {moto.marca}
              </span>
              {moto.selo && (
                <span className="absolute top-400 left-400 bg-acid-400 text-ink-900 font-mono uppercase text-[0.62rem] tracking-[0.12em] px-200 py-100">
                  {moto.selo}
                </span>
              )}
            </div>

            <div className="p-500">
              <SectionMeta className="text-slate-500 block mb-200">{moto.categoria}</SectionMeta>
              <h2 className="font-condensed uppercase text-[2.2rem] leading-none mb-200">
                {moto.marca} {moto.modelo}
              </h2>
              <p className="font-mono text-[0.78rem] tracking-[0.06em] text-slate-500 mb-400">
                {moto.ano} · {moto.km.toLocaleString("pt-BR")} km · {moto.cor}
              </p>
              <p className="text-slate-500 text-[0.95rem] leading-[1.6] mb-500">{moto.descricao}</p>

              {/* Especificações rápidas */}
              <dl className="divide-y divide-[rgba(11,18,32,0.12)] border-y border-[rgba(11,18,32,0.12)]">
                {[
                  ["Motor / Potência", moto.ficha.motor],
                  ["Velocidade máxima", moto.ficha.velocidadeMax],
                  ["Bateria", `${moto.ficha.bateria} · autonomia até ${moto.ficha.autonomiaKm} km`],
                  ["Recarga", moto.ficha.recarga],
                  ...(moto.ficha.torque ? [["Torque", moto.ficha.torque] as [string, string]] : []),
                ].map(([k, v]) => (
                  <div key={k} className="py-300 grid grid-cols-[130px_1fr] gap-300">
                    <dt className="font-mono uppercase text-[0.64rem] tracking-[0.1em] text-slate-500 pt-100">{k}</dt>
                    <dd className="text-[0.9rem] leading-[1.5]">{v}</dd>
                  </div>
                ))}
              </dl>

              {/* Destaques */}
              <div className="mt-500">
                <SectionMeta className="text-slate-500 block mb-300">Destaques da moto</SectionMeta>
                <ul className="grid grid-cols-2 gap-200">
                  {moto.destaques.map((d) => (
                    <li key={d} className="flex gap-200 text-[0.85rem] leading-[1.4] text-ink-900">
                      <span className="text-cobalt-500 font-mono">+</span> {d}
                    </li>
                  ))}
                </ul>
              </div>

              {/* Bloco de valor */}
              <div className="mt-600 border-t border-[rgba(11,18,32,0.15)] pt-400 flex items-center justify-between">
                <div>
                  <span className="font-condensed text-[2rem] leading-none block">
                    {formatPreco(moto.precoValor)}
                  </span>
                  <span className={`font-mono uppercase text-[0.66rem] tracking-[0.1em] ${moto.disponivel ? "text-success-500" : "text-slate-500"}`}>
                    {moto.disponivel ? "Disponível para visita" : "Sob reserva"}
                  </span>
                </div>
              </div>

              <a
                href={whatsappLink(`Olá, gostaria de saber mais sobre a ${moto.marca} ${moto.modelo}`)}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-400 inline-flex w-full items-center justify-center gap-200 bg-acid-400 text-ink-900 font-mono uppercase tracking-[0.14em] text-[0.72rem] px-500 py-400 hover:bg-acid-400/85 transition-colors"
              >
                Falar sobre esta moto no WhatsApp <span aria-hidden>→</span>
              </a>
            </div>
          </div>
        )}
      </SheetContent>
    </Sheet>
  );
}
