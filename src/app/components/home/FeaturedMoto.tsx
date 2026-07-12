import { Link } from "react-router";
import { SectionMeta } from "../brand/SectionMeta";
import { ImageWithFallback } from "../figma/ImageWithFallback";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "../ui/tabs";
import { formatPreco, whatsappLink, type Motorcycle } from "../../data/motorcycles";

const ABAS = ["Exterior", "Cockpit", "Rodas", "Sistema elétrico", "Documentação"];

export function FeaturedMoto({ moto }: { moto: Motorcycle }) {
  const specs = [
    { campo: "Motor", valor: moto.ficha.motor },
    { campo: "Velocidade máxima", valor: moto.ficha.velocidadeMax },
    { campo: "Bateria / Autonomia", valor: `${moto.ficha.bateria} · até ${moto.ficha.autonomiaKm} km (uso urbano)` },
    { campo: "Recarga", valor: moto.ficha.recarga },
  ];

  return (
    <section id="destaque" className="bg-ink-900 text-white py-900">
      <div className="mx-auto max-w-[1200px] px-400">
        <div className="flex items-center justify-between mb-600">
          <SectionMeta className="text-acid-400">02 / Em destaque</SectionMeta>
          <SectionMeta className="text-slate-300">{moto.marca} {moto.modelo}</SectionMeta>
        </div>

        <h2 className="font-condensed uppercase leading-[0.95] text-[clamp(2rem,5vw,4rem)] mb-700">
          Cada detalhe contado.
          <br />
          Cada procedência verificada.
        </h2>

        <div className="grid gap-700 lg:grid-cols-2 lg:items-start">
          <div>
            <div className="relative aspect-[4/3] overflow-hidden bg-ink-700">
              <ImageWithFallback
                src={moto.imagem}
                alt={`${moto.marca} ${moto.modelo}`}
                className="w-full h-full object-cover grayscale-[20%]"
              />
              {moto.selo && (
                <span className="absolute top-300 left-300 bg-acid-400 text-ink-900 font-mono uppercase text-[0.62rem] tracking-[0.12em] px-200 py-100">
                  {moto.selo}
                </span>
              )}
            </div>
            <ul className="mt-400 grid grid-cols-2 gap-300">
              {moto.destaques.map((d) => (
                <li key={d} className="flex gap-200 text-slate-300 text-[0.85rem] leading-[1.4]">
                  <span className="text-acid-400 font-mono">+</span> {d}
                </li>
              ))}
            </ul>
          </div>

          <div>
            <div className="flex items-end justify-between border-b border-white/10 pb-400 mb-400">
              <div>
                <SectionMeta className="text-slate-300 block mb-200">Modelo</SectionMeta>
                <h3 className="font-condensed uppercase text-[2rem] leading-none">{moto.marca} {moto.modelo}</h3>
              </div>
              <div className="text-right">
                <SectionMeta className="text-slate-300 block mb-200">Valor</SectionMeta>
                <span className="font-condensed text-[1.8rem] text-acid-400 leading-none">
                  {formatPreco(moto.precoValor)}
                </span>
              </div>
            </div>

            <dl className="divide-y divide-white/10">
              {specs.map((s) => (
                <div key={s.campo} className="py-300 grid grid-cols-[140px_1fr] gap-300">
                  <dt className="font-mono uppercase text-[0.68rem] tracking-[0.1em] text-slate-500 pt-100">{s.campo}</dt>
                  <dd className="text-[0.92rem] text-slate-100 leading-[1.5]">{s.valor}</dd>
                </div>
              ))}
            </dl>

            <Tabs defaultValue={ABAS[0]} className="mt-500">
              <TabsList className="flex flex-wrap gap-200 bg-transparent p-0 h-auto">
                {ABAS.map((a) => (
                  <TabsTrigger
                    key={a}
                    value={a}
                    className="rounded-none border border-white/15 data-[state=active]:bg-acid-400 data-[state=active]:text-ink-900 font-mono uppercase text-[0.62rem] tracking-[0.1em] px-300 py-200 text-slate-300"
                  >
                    {a}
                  </TabsTrigger>
                ))}
              </TabsList>
              {ABAS.map((a) => (
                <TabsContent key={a} value={a} className="mt-400 text-slate-300 text-[0.9rem] leading-[1.6]">
                  Ficha técnica detalhada de <span className="text-white">{a.toLowerCase()}</span> disponível
                  na visita privada ao showroom, com laudo independente e documentação completa.
                </TabsContent>
              ))}
            </Tabs>

            <div className="mt-600 flex flex-wrap gap-300">
              <Link
                to="/colecao"
                className="inline-flex items-center gap-200 border border-white/25 hover:border-white font-mono uppercase tracking-[0.14em] text-[0.72rem] px-500 py-300 transition-colors"
              >
                Ver coleção completa <span aria-hidden>→</span>
              </Link>
              <a
                href={whatsappLink(`Olá, gostaria de solicitar uma proposta para a ${moto.marca} ${moto.modelo}.`)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-200 bg-acid-400 text-ink-900 font-mono uppercase tracking-[0.14em] text-[0.72rem] px-500 py-300 hover:bg-acid-400/85 transition-colors"
              >
                Solicitar proposta <span aria-hidden>→</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
