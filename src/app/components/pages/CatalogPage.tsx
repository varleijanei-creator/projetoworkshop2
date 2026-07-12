import { useMemo, useState } from "react";
import { Search } from "lucide-react";
import { SectionMeta } from "../brand/SectionMeta";
import { MotoCard } from "../catalog/MotoCard";
import { MotoDetailDrawer } from "../catalog/MotoDetailDrawer";
import { Slider } from "../ui/slider";
import { Checkbox } from "../ui/checkbox";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../ui/select";
import { PageLoader } from "../ui/page-loader";
import { usePublicMotorcycles } from "../../hooks/useMotorcycles";
import {
  MARCAS,
  CATEGORIAS,
  whatsappLink,
  type Motorcycle,
} from "../../data/motorcycles";

const PRECO_MAX = 189000;
const AUTONOMIAS = ["Até 100 km", "100–200 km", "Acima de 200 km"];
const BATERIAS = ["Até 5 kWh", "5–12 kWh", "Acima de 12 kWh"];
const ORDENS = ["Recém-chegadas", "Menor preço", "Maior preço", "Menor km", "Maior autonomia"];

function precoNum(m: Motorcycle) {
  return m.precoValor ?? Number.POSITIVE_INFINITY;
}

export function CatalogPage() {
  const { motos: publicadas, loading } = usePublicMotorcycles("catalog");
  const [busca, setBusca] = useState("");
  const [ordem, setOrdem] = useState("Recém-chegadas");
  const [soDisponiveis, setSoDisponiveis] = useState(false);
  const [precoRange, setPrecoRange] = useState([0, PRECO_MAX]);
  const [marcas, setMarcas] = useState<string[]>([]);
  const [cats, setCats] = useState<string[]>([]);
  const [autonomia, setAutonomia] = useState<string[]>([]);
  const [bateria, setBateria] = useState<string[]>([]);
  const [selecionada, setSelecionada] = useState<Motorcycle | null>(null);
  const [drawerOpen, setDrawerOpen] = useState(false);

  const toggle = (arr: string[], set: (v: string[]) => void, v: string) =>
    set(arr.includes(v) ? arr.filter((x) => x !== v) : [...arr, v]);

  const limpar = () => {
    setBusca("");
    setSoDisponiveis(false);
    setPrecoRange([0, PRECO_MAX]);
    setMarcas([]);
    setCats([]);
    setAutonomia([]);
    setBateria([]);
  };

  const resultado = useMemo(() => {
    let list = publicadas.filter((m) => {
      const q = busca.trim().toLowerCase();
      if (q && !`${m.marca} ${m.modelo} ${m.cor}`.toLowerCase().includes(q)) return false;
      if (soDisponiveis && !m.disponivel) return false;
      if (m.precoValor !== null && (m.precoValor < precoRange[0] || m.precoValor > precoRange[1])) return false;
      if (marcas.length && !marcas.some((mk) => m.marca.startsWith(mk) || mk.startsWith(m.marca))) return false;
      if (cats.length && !cats.includes(m.categoria)) return false;
      if (autonomia.length) {
        const a = m.ficha.autonomiaKm;
        const ok = autonomia.some((f) =>
          f === "Até 100 km" ? a <= 100 : f === "100–200 km" ? a > 100 && a <= 200 : a > 200,
        );
        if (!ok) return false;
      }
      if (bateria.length) {
        const b = m.bateriaKwh;
        const ok = bateria.some((f) =>
          f === "Até 5 kWh" ? b <= 5 : f === "5–12 kWh" ? b > 5 && b <= 12 : b > 12,
        );
        if (!ok) return false;
      }
      return true;
    });

    list = [...list].sort((a, b) => {
      switch (ordem) {
        case "Menor preço": return precoNum(a) - precoNum(b);
        case "Maior preço": return precoNum(b) - precoNum(a);
        case "Menor km": return a.km - b.km;
        case "Maior autonomia": return b.ficha.autonomiaKm - a.ficha.autonomiaKm;
        default: return new Date(b.cadastro).getTime() - new Date(a.cadastro).getTime();
      }
    });
    return list;
  }, [publicadas, busca, ordem, soDisponiveis, precoRange, marcas, cats, autonomia, bateria]);

  const abrir = (m: Motorcycle) => {
    setSelecionada(m);
    setDrawerOpen(true);
  };

  const CheckList = ({
    titulo, opcoes, sel, set,
  }: { titulo: string; opcoes: string[]; sel: string[]; set: (v: string[]) => void }) => (
    <div className="border-t border-[rgba(11,18,32,0.12)] pt-400">
      <SectionMeta className="text-slate-500 block mb-300">{titulo}</SectionMeta>
      <div className="space-y-200">
        {opcoes.map((o) => (
          <label key={o} className="flex items-center gap-300 text-[0.88rem] cursor-pointer">
            <Checkbox checked={sel.includes(o)} onCheckedChange={() => toggle(sel, set, o)} className="rounded-none" />
            {o}
          </label>
        ))}
      </div>
    </div>
  );

  if (loading) {
    return (
      <div className="bg-paper-50 min-h-[60vh]">
        <PageLoader />
      </div>
    );
  }

  return (
    <div className="bg-paper-50">
      <div className="mx-auto max-w-[1200px] px-400 py-700">
        <SectionMeta className="text-slate-500 block mb-400">— Coleção · Showroom São Paulo</SectionMeta>
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-400 mb-500">
          <h1 className="font-condensed uppercase leading-[0.95] text-[clamp(2rem,5vw,3.5rem)]">
            {resultado.length} moto{resultado.length !== 1 && "s"} no acervo
          </h1>
          <div className="flex flex-col sm:flex-row gap-300 sm:items-center">
            <div className="flex items-center gap-200 border border-[rgba(11,18,32,0.2)] px-300 py-200 bg-white">
              <Search size={16} className="text-slate-500" />
              <input
                value={busca}
                onChange={(e) => setBusca(e.target.value)}
                placeholder="Buscar marca, modelo ou cor"
                className="bg-transparent outline-none text-[0.85rem] w-full sm:w-[220px]"
              />
            </div>
            <Select value={ordem} onValueChange={setOrdem}>
              <SelectTrigger className="rounded-none border-[rgba(11,18,32,0.2)] bg-white font-mono uppercase text-[0.68rem] tracking-[0.08em] min-w-[190px]">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {ORDENS.map((o) => (
                  <SelectItem key={o} value={o} className="font-mono uppercase text-[0.72rem] tracking-[0.06em]">{o}</SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </div>

        <div className="grid gap-600 lg:grid-cols-[260px_1fr]">
          <aside className="space-y-400">
            <div className="flex items-center justify-between">
              <SectionMeta className="text-ink-900">Filtrar por</SectionMeta>
              <button onClick={limpar} className="font-mono uppercase text-[0.66rem] tracking-[0.1em] text-cobalt-500 hover:underline">
                Limpar
              </button>
            </div>

            <label className="flex items-center gap-300 text-[0.88rem] cursor-pointer">
              <Checkbox checked={soDisponiveis} onCheckedChange={(v) => setSoDisponiveis(!!v)} className="rounded-none" />
              Apenas disponíveis para visita
            </label>

            <div className="border-t border-[rgba(11,18,32,0.12)] pt-400">
              <SectionMeta className="text-slate-500 block mb-400">Faixa de valor</SectionMeta>
              <Slider
                value={precoRange}
                min={0}
                max={PRECO_MAX}
                step={1000}
                onValueChange={setPrecoRange}
              />
              <div className="flex justify-between mt-300 font-mono text-[0.72rem] text-slate-500">
                <span>R$ {precoRange[0].toLocaleString("pt-BR")}</span>
                <span>R$ {precoRange[1].toLocaleString("pt-BR")}</span>
              </div>
            </div>

            <CheckList titulo="Marca" opcoes={MARCAS} sel={marcas} set={setMarcas} />
            <CheckList titulo="Categoria" opcoes={CATEGORIAS} sel={cats} set={setCats} />
            <CheckList titulo="Autonomia" opcoes={AUTONOMIAS} sel={autonomia} set={setAutonomia} />
            <CheckList titulo="Potência da bateria" opcoes={BATERIAS} sel={bateria} set={setBateria} />
          </aside>

          <div>
            {resultado.length > 0 ? (
              <>
                <div className="grid gap-400 sm:grid-cols-2 xl:grid-cols-3">
                  {resultado.map((m) => (
                    <MotoCard key={m.id} moto={m} onSelect={abrir} />
                  ))}
                </div>
                <div className="mt-500 flex items-center justify-between border-t border-[rgba(11,18,32,0.12)] pt-400">
                  <SectionMeta className="text-slate-500">
                    Exibindo 1–{resultado.length} de {resultado.length}
                  </SectionMeta>
                  <SectionMeta className="text-slate-500">01 / 01</SectionMeta>
                </div>
              </>
            ) : (
              <div className="border border-[rgba(11,18,32,0.15)] p-700 text-center">
                <h3 className="font-condensed uppercase text-[1.8rem] leading-none mb-300">
                  Nenhuma moto encontrada com esses filtros.
                </h3>
                <p className="text-slate-500 text-[0.95rem] leading-[1.6] max-w-[48ch] mx-auto mb-500">
                  Fale diretamente com a loja — talvez tenhamos algo em processo de chegada ou
                  possamos buscar no mercado por você.
                </p>
                <a
                  href={whatsappLink("Olá, gostaria de falar com um curador da SELECTMOTO.")}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-200 bg-acid-400 text-ink-900 font-mono uppercase tracking-[0.14em] text-[0.72rem] px-500 py-300 hover:bg-acid-400/85 transition-colors"
                >
                  Falar no WhatsApp <span aria-hidden>→</span>
                </a>
              </div>
            )}
          </div>
        </div>
      </div>

      <MotoDetailDrawer moto={selecionada} open={drawerOpen} onOpenChange={setDrawerOpen} />
    </div>
  );
}
