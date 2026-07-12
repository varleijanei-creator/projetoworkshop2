import { SectionMeta } from "../brand/SectionMeta";

const SERVICOS = [
  {
    n: "01",
    titulo: "Consignação Premium",
    sub: "Vendemos a sua moto do jeito que ela merece ser apresentada.",
    itens: [
      "Avaliação justa — Laudo técnico independente com diagnóstico de bateria",
      "Rede qualificada — Compradores verificados",
      "Apresentação editorial — Fotografia · vídeo · ficha",
      "Discrição total — Sem exposição em vitrine",
    ],
  },
  {
    n: "02",
    titulo: "Sourcing Internacional",
    sub: "Procura ativa de modelos específicos no mercado europeu, americano e asiático.",
    itens: ["Importação completa com toda a documentação regularizada."],
  },
  {
    n: "03",
    titulo: "Gestão de Coleção",
    sub: "Patrimônio merece estrutura à altura.",
    itens: [
      "Manutenção do sistema elétrico",
      "Monitoramento de saúde da bateria",
      "Documentação",
    ],
  },
];

export function Services() {
  return (
    <section id="servicos" className="bg-ink-900 text-white py-900">
      <div className="mx-auto max-w-[1200px] px-400">
        <div className="flex items-center justify-between mb-500">
          <SectionMeta className="text-acid-400">04 / Serviços</SectionMeta>
          <SectionMeta className="text-slate-300">Edição rara · Acervo SELECTMOTO</SectionMeta>
        </div>

        <h2 className="font-condensed uppercase leading-[0.95] text-[clamp(2rem,5vw,4rem)]">
          Para além da venda.
        </h2>
        <p className="text-slate-300 text-[1rem] mt-300 max-w-[56ch]">
          Estrutura completa para clientes que veem a moto elétrica como patrimônio e não como mero
          objeto de consumo.
        </p>

        <div className="mt-700 grid gap-500 md:grid-cols-3">
          {SERVICOS.map((s) => (
            <div key={s.n} className="border-t-2 border-white/20 pt-400">
              <SectionMeta className="text-slate-300 block mb-300">{s.n}</SectionMeta>
              <h3 className="font-condensed uppercase text-[1.6rem] leading-none mb-300">{s.titulo}</h3>
              <p className="text-slate-100 text-[0.95rem] leading-[1.6] mb-400">{s.sub}</p>
              <ul className="space-y-200">
                {s.itens.map((it) => (
                  <li key={it} className="flex gap-200 text-slate-300 text-[0.85rem] leading-[1.45]">
                    <span className="text-acid-400 font-mono">·</span> {it}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Citação/destaque */}
        <div className="mt-800 border-t border-white/10 pt-700">
          <blockquote className="font-condensed uppercase leading-[0.98] text-[clamp(1.8rem,4.5vw,3.4rem)] max-w-[24ch]">
            Comprar uma moto deveria ser tão refinado quanto <span className="text-acid-400">pilotá-la.</span>
          </blockquote>
          <p className="text-slate-300 text-[1rem] leading-[1.6] mt-500 max-w-[60ch]">
            Sem pressa, sem ruído, sem cláusulas escondidas. Cada etapa do processo SELECTMOTO é
            desenhada para que você reconheça a moto certa e nunca seja empurrado para nenhuma.
          </p>
        </div>
      </div>
    </section>
  );
}
