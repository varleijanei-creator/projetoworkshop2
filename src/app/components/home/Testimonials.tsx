import { SectionMeta } from "../brand/SectionMeta";

const DEPOIMENTOS = [
  {
    texto:
      "Procurei uma Zero específica por dois anos antes de chegar à SELECTMOTO. Em três semanas eles encontraram a unidade certa, na cor certa, com o histórico certo. Atendimento de outro nível.",
    autor: "R. M., Empresário",
    cidade: "São Paulo",
  },
  {
    texto:
      "O que mais me impressionou foi a discrição. Comprei duas motos pela SELECTMOTO e em nenhum momento me senti um número. O processo é silencioso, preciso e respeita o seu tempo.",
    autor: "C. A., Investidor",
    cidade: "Rio de Janeiro",
  },
  {
    texto:
      "Já tive experiências ruins comprando elétricas importadas. Aqui foi diferente desde o primeiro contato. Eles realmente entendem o produto e tratam a moto como peça, não como estoque.",
    autor: "F. L., Colecionador",
    cidade: "Belo Horizonte",
  },
];

export function Testimonials() {
  return (
    <section id="clientes" className="bg-ink-900 text-white py-900">
      <div className="mx-auto max-w-[1200px] px-400">
        <div className="flex items-center justify-between mb-600">
          <SectionMeta className="text-acid-400">06 / Clientes</SectionMeta>
        </div>

        <h2 className="font-condensed uppercase leading-[0.95] text-[clamp(2rem,5vw,4rem)] mb-700">
          O que nos define é
          <br />
          quem confia em nós.
        </h2>

        <div className="grid gap-500 md:grid-cols-3">
          {DEPOIMENTOS.map((d, i) => (
            <figure key={d.autor} className="border-t-2 border-white/20 pt-400 flex flex-col">
              <SectionMeta className="text-slate-300 block mb-400">0{i + 1}</SectionMeta>
              <blockquote className="text-slate-100 text-[1rem] leading-[1.6] flex-1">
                "{d.texto}"
              </blockquote>
              <figcaption className="mt-500 font-mono uppercase text-[0.68rem] tracking-[0.1em] text-slate-300">
                {d.autor} · {d.cidade}
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
