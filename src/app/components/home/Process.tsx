import { SectionMeta } from "../brand/SectionMeta";

const ETAPAS = [
  {
    n: "01",
    titulo: "Conversa inicial",
    texto: "Entendimento do perfil, preferências e uso pretendido do cliente.",
  },
  {
    n: "02",
    titulo: "Curadoria personalizada",
    texto:
      "Apresentamos opções do nosso estoque ou buscamos no mercado interno e internacional a moto exata que você procura. Cada candidata é avaliada antes de chegar até você.",
  },
  {
    n: "03",
    titulo: "Inspeção e documentação",
    texto:
      "Laudo técnico independente, diagnóstico de saúde da bateria, verificação de procedência e regularização documental completa.",
  },
  {
    n: "04",
    titulo: "Entrega",
    texto:
      "Entrega assistida, com toda a documentação, histórico e orientação de recarga organizados.",
  },
];

export function Process() {
  return (
    <section id="processo" className="bg-paper-50 py-900">
      <div className="mx-auto max-w-[1200px] px-400">
        <div className="flex items-center justify-between mb-500">
          <SectionMeta className="text-slate-500">05 / O processo</SectionMeta>
          <SectionMeta className="text-slate-500">04 etapas · 1 padrão</SectionMeta>
        </div>

        <h2 className="font-condensed uppercase leading-[0.95] text-[clamp(2rem,5vw,4rem)] max-w-[20ch]">
          Comprar uma moto deveria ser tão refinado quanto pilotá-la.
        </h2>
        <p className="text-slate-500 text-[1rem] mt-400 max-w-[58ch]">
          Quatro etapas pensadas para entregar previsibilidade, transparência e o tempo adequado
          para cada decisão importante.
        </p>

        <div className="mt-700 grid gap-500 md:grid-cols-2 lg:grid-cols-4">
          {ETAPAS.map((e) => (
            <div key={e.n} className="relative border-t-2 border-ink-900 pt-400">
              <div className="font-condensed text-[3rem] leading-none text-ink-900/15 mb-300">{e.n}</div>
              <h3 className="font-condensed uppercase text-[1.4rem] leading-none mb-300">{e.titulo}</h3>
              <p className="text-slate-500 text-[0.9rem] leading-[1.6]">{e.texto}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
