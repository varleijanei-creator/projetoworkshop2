import { useState } from "react";
import { Link, useNavigate } from "react-router";
import { SectionMeta } from "../brand/SectionMeta";
import { MotoCard } from "../catalog/MotoCard";
import { whatsappLink, type Categoria, type Motorcycle } from "../../data/motorcycles";

const FILTROS: { label: string; match: (c: Categoria) => boolean }[] = [
  { label: "Todas", match: () => true },
  { label: "Esportivas", match: (c) => c === "Esportiva" },
  { label: "Urbanas", match: (c) => c === "Urbana" },
  { label: "Adventure/Touring", match: (c) => c === "Adventure/Touring" },
  { label: "Edições limitadas", match: () => false },
  { label: "Recém-chegadas", match: () => false },
];

export function CollectionPreview({ motos }: { motos: Motorcycle[] }) {
  const [ativo, setAtivo] = useState("Todas");
  const navigate = useNavigate();
  const filtro = FILTROS.find((f) => f.label === ativo)!;

  let lista = motos;
  if (ativo === "Edições limitadas") lista = lista.filter((m) => m.selo === "RARO" || m.selo === "EDIÇÃO LIMITADA");
  else if (ativo === "Recém-chegadas") lista = lista.filter((m) => m.selo === "NOVO");
  else lista = lista.filter((m) => filtro.match(m.categoria));
  lista = lista.slice(0, 6);

  return (
    <section id="colecao" className="bg-paper-50 py-900">
      <div className="mx-auto max-w-[1200px] px-400">
        <div className="flex items-center justify-between mb-500">
          <SectionMeta className="text-slate-500">03 / Coleção</SectionMeta>
          <SectionMeta className="text-slate-500">Showroom SP</SectionMeta>
        </div>

        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-400 mb-600">
          <div>
            <h2 className="font-condensed uppercase leading-[0.95] text-[clamp(2rem,5vw,4rem)]">
              Disponíveis no showroom.
            </h2>
            <p className="text-slate-500 text-[1rem] mt-300 max-w-[52ch]">
              Uma seleção atualizada semanalmente. Para a coleção completa, agende uma visita privada.
            </p>
          </div>
          <Link
            to="/colecao"
            className="inline-flex items-center gap-200 bg-ink-900 text-white font-mono uppercase tracking-[0.14em] text-[0.72rem] px-500 py-300 hover:bg-ink-700 transition-colors self-start"
          >
            Ver coleção completa <span aria-hidden>→</span>
          </Link>
        </div>

        <div className="flex flex-wrap gap-200 mb-600">
          {FILTROS.map((f) => (
            <button
              key={f.label}
              onClick={() => setAtivo(f.label)}
              className={`font-mono uppercase text-[0.66rem] tracking-[0.1em] px-300 py-200 rounded-[999px] border transition-colors ${
                ativo === f.label
                  ? "bg-ink-900 text-white border-ink-900"
                  : "border-[rgba(11,18,32,0.2)] text-slate-500 hover:border-ink-900"
              }`}
            >
              {f.label}
            </button>
          ))}
        </div>

        <div className="grid gap-400 sm:grid-cols-2 lg:grid-cols-3">
          {lista.map((m) => (
            <MotoCard key={m.id} moto={m} onSelect={() => navigate("/colecao")} />
          ))}
        </div>

        <div className="mt-700 border border-[rgba(11,18,32,0.12)] p-600 grid gap-400 md:grid-cols-[1.4fr_1fr] md:items-center">
          <div>
            <h3 className="font-condensed uppercase text-[1.8rem] leading-none mb-300">
              Não encontrou o que procura?
            </h3>
            <p className="text-slate-500 text-[0.95rem] leading-[1.6] max-w-[54ch]">
              Para modelos específicos, edições limitadas ou unidades em outros estados, compartilhe o
              que você procura. Buscamos no mercado interno e internacional.
            </p>
          </div>
          <div className="flex flex-wrap gap-300 md:justify-end">
            <a
              href={whatsappLink("Olá, gostaria de falar com um curador da SELECTMOTO.")}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-200 bg-acid-400 text-ink-900 font-mono uppercase tracking-[0.14em] text-[0.72rem] px-500 py-300 hover:bg-acid-400/85 transition-colors"
            >
              Falar com um curador <span aria-hidden>→</span>
            </a>
            <Link
              to="/colecao"
              className="inline-flex items-center gap-200 border border-[rgba(11,18,32,0.25)] hover:border-ink-900 font-mono uppercase tracking-[0.14em] text-[0.72rem] px-500 py-300 transition-colors"
            >
              Ver coleção completa <span aria-hidden>→</span>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
