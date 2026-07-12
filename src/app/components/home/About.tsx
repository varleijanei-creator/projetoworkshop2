import { SectionMeta } from "../brand/SectionMeta";
import { DotMatrix } from "../brand/DotMatrix";

const TIMELINE = ["2015", "2018", "2020", "2022", "2024", "2026"];

const PRINCIPIOS = [
  {
    n: "01",
    titulo: "Procedência",
    texto:
      "Cada moto é rastreada desde o primeiro proprietário. Documentação completa, histórico de manutenção, saúde da bateria e laudo técnico independente.",
  },
  {
    n: "02",
    titulo: "Curadoria",
    texto:
      "Selecionamos menos de 5% das motos que avaliamos. O que entra no nosso showroom precisa ter algo além de preço alto.",
  },
  {
    n: "03",
    titulo: "Discrição",
    texto:
      "Atendimento privado, agendado, sem vitrine de rua. O processo de compra é tão exclusivo quanto a moto.",
  },
];

export function About() {
  return (
    <section id="sobre" className="bg-paper-50 py-900">
      <div className="mx-auto max-w-[1200px] px-400">
        <div className="flex items-center justify-between mb-600">
          <SectionMeta className="text-slate-500">01 / Sobre</SectionMeta>
          <SectionMeta className="text-slate-500">SP · BR</SectionMeta>
        </div>

        <div className="grid gap-700 lg:grid-cols-[1.3fr_1fr]">
          <div>
            <h2 className="font-condensed uppercase leading-[0.95] text-[clamp(2.2rem,5vw,4rem)]">
              Não vendemos motos.
              <br />
              Entregamos exceções.
            </h2>
            <div className="mt-500 space-y-400 text-slate-500 text-[1.02rem] leading-[1.6] max-w-[54ch]">
              <p>
                A SELECTMOTO nasceu da convicção de que uma moto elétrica extraordinária merece
                um processo à altura. Cada motocicleta no nosso showroom passou por uma seleção
                criteriosa: procedência verificada, histórico documentado, condição da bateria e
                do sistema elétrico dentro de padrões que não admitem concessões.
              </p>
              <p>
                Trabalhamos com um número limitado de unidades por mês. Por escolha. Porque
                atender bem importa mais do que vender muito.
              </p>
            </div>
            <a
              href="#processo"
              className="inline-flex items-center gap-200 mt-500 font-mono uppercase tracking-[0.14em] text-[0.72rem] text-ink-900 border-b border-ink-900 pb-100"
            >
              Conheça o processo <span aria-hidden>→</span>
            </a>
          </div>

          {/* Indicador estatístico */}
          <div className="relative border border-[rgba(11,18,32,0.12)] p-500 flex flex-col justify-between min-h-[280px]">
            <DotMatrix className="absolute inset-0 opacity-60" color="rgba(90,113,132,0.25)" size={9} />
            <SectionMeta className="relative text-slate-500">Índice de seleção</SectionMeta>
            <div className="relative">
              <div className="font-condensed leading-none text-[clamp(4rem,10vw,8rem)] text-ink-900">
                5<span className="text-acid-400">%</span>
              </div>
              <p className="text-slate-500 text-[0.95rem] mt-300 max-w-[32ch]">
                Percentual de motos avaliadas que chegam ao showroom.
              </p>
            </div>
          </div>
        </div>

        {/* Timeline */}
        <div className="mt-700 border-t border-[rgba(11,18,32,0.12)] pt-400 flex flex-wrap items-center gap-x-600 gap-y-300">
          <SectionMeta className="text-slate-500">Eras no acervo</SectionMeta>
          {TIMELINE.map((y) => (
            <span key={y} className="font-mono text-[0.85rem] text-ink-900 tracking-[0.08em]">
              {y}
            </span>
          ))}
        </div>

        {/* Três princípios */}
        <div className="mt-700 grid gap-500 md:grid-cols-3">
          {PRINCIPIOS.map((p) => (
            <div key={p.n} className="border-t-2 border-ink-900 pt-400">
              <SectionMeta className="text-slate-500 block mb-300">{p.n}</SectionMeta>
              <h3 className="font-condensed uppercase text-[1.5rem] leading-none mb-300">{p.titulo}</h3>
              <p className="text-slate-500 text-[0.95rem] leading-[1.6]">{p.texto}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
