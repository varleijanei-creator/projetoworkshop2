import { useMemo, useState } from "react";
import { Link } from "react-router";
import { LogOut, Plus, Pencil, Trash2, Pause, Play, Search } from "lucide-react";
import { toast } from "sonner";
import { ImageWithFallback } from "../figma/ImageWithFallback";
import { SectionMeta } from "../brand/SectionMeta";
import { MotoForm } from "../admin/MotoForm";
import { PageLoader } from "../ui/page-loader";
import { useAuth } from "../../context/AuthContext";
import { useAdminMotorcycles } from "../../hooks/useMotorcycles";
import {
  deleteMotorcycle,
  upsertMotorcycle,
} from "../../services/motorcycles.service";
import { formatPreco, type Motorcycle, type Status } from "../../data/motorcycles";

const STATUS_STYLE: Record<Status, string> = {
  Publicado: "text-success-500",
  Pausado: "text-warning-500",
  Rascunho: "text-slate-500",
};

export function DealerAdminPage() {
  const { signOut } = useAuth();
  const { motos, setMotos, loading, source } = useAdminMotorcycles();
  const [busca, setBusca] = useState("");
  const [formOpen, setFormOpen] = useState(false);
  const [editando, setEditando] = useState<Motorcycle | null>(null);
  const [saving, setSaving] = useState(false);

  const lista = useMemo(() => {
    const q = busca.trim().toLowerCase();
    if (!q) return motos;
    return motos.filter((m) =>
      `${m.marca} ${m.modelo} ${m.status}`.toLowerCase().includes(q),
    );
  }, [motos, busca]);

  const persist = async (action: () => Promise<void>, success: string) => {
    setSaving(true);
    try {
      await action();
      toast.success(success);
    } catch {
      toast.error("Erro ao salvar no banco. Tente novamente.");
    } finally {
      setSaving(false);
    }
  };

  const novaMoto = () => {
    setEditando(null);
    setFormOpen(true);
  };

  const editar = (m: Motorcycle) => {
    setEditando(m);
    setFormOpen(true);
  };

  const salvar = (m: Motorcycle, status: "Publicado" | "Rascunho") => {
    const moto = { ...m, status };
    const exists = motos.some((x) => x.id === moto.id);

    if (source === "supabase") {
      persist(async () => {
        const saved = await upsertMotorcycle(moto);
        setMotos((prev) =>
          exists ? prev.map((x) => (x.id === saved.id ? saved : x)) : [saved, ...prev],
        );
        setFormOpen(false);
      }, status === "Rascunho" ? "Rascunho salvo." : "Moto salva com sucesso.");
      return;
    }

    setMotos((prev) =>
      exists ? prev.map((x) => (x.id === moto.id ? moto : x)) : [moto, ...prev],
    );
    setFormOpen(false);
    toast.success(status === "Rascunho" ? "Rascunho salvo (modo local)." : "Moto salva (modo local).");
  };

  const excluir = (m: Motorcycle) => {
    if (source === "supabase") {
      persist(async () => {
        await deleteMotorcycle(m.id);
        setMotos((prev) => prev.filter((x) => x.id !== m.id));
      }, "Moto removida definitivamente.");
      return;
    }

    setMotos((prev) => prev.filter((x) => x.id !== m.id));
    toast.success("Moto removida (modo local).");
  };

  const togglePausa = (m: Motorcycle) => {
    const novoStatus: Status = m.status === "Pausado" ? "Publicado" : "Pausado";
    const atualizada = { ...m, status: novoStatus };

    if (source === "supabase") {
      persist(async () => {
        const saved = await upsertMotorcycle(atualizada);
        setMotos((prev) => prev.map((x) => (x.id === m.id ? saved : x)));
      }, novoStatus === "Pausado"
        ? "Moto pausada. Ela não aparece mais no site público."
        : "Moto reativada no site público.");
      return;
    }

    setMotos((prev) => prev.map((x) => (x.id === m.id ? atualizada : x)));
    toast.success(
      novoStatus === "Pausado"
        ? "Moto pausada (modo local)."
        : "Moto reativada (modo local).",
    );
  };

  const sair = async () => {
    await signOut();
    toast.success("Sessão encerrada.");
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-ink-900 text-white">
        <PageLoader label="Carregando painel…" />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-ink-900 text-white">
      <header className="border-b border-white/10">
        <div className="mx-auto max-w-[1200px] px-400 h-[64px] flex items-center justify-between">
          <div className="flex items-center gap-400">
            <span className="font-condensed uppercase tracking-[0.12em] text-[1.3rem]">
              Select<span className="text-acid-400">moto</span>
            </span>
            <SectionMeta className="text-slate-500 hidden sm:inline">Painel do Lojista</SectionMeta>
            {source === "mock" && (
              <span className="font-mono text-[0.58rem] uppercase tracking-[0.1em] text-warning-500">
                Modo local
              </span>
            )}
          </div>
          <div className="flex items-center gap-400">
            <Link to="/" className="font-mono uppercase text-[0.68rem] tracking-[0.12em] text-slate-300 hover:text-white">
              ← Ver site
            </Link>
            <button
              onClick={sair}
              className="inline-flex items-center gap-200 font-mono uppercase text-[0.68rem] tracking-[0.12em] text-slate-300 hover:text-white"
            >
              <LogOut size={14} /> Sair
            </button>
          </div>
        </div>
      </header>

      <div className="mx-auto max-w-[1200px] px-400 py-700">
        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-400 mb-600">
          <div>
            <SectionMeta className="text-acid-400 block mb-300">{motos.length} registros</SectionMeta>
            <h1 className="font-condensed uppercase leading-none text-[clamp(2rem,4vw,3rem)]">
              Motos cadastradas
            </h1>
          </div>
          <button
            onClick={novaMoto}
            disabled={saving}
            className="inline-flex items-center gap-200 bg-acid-400 text-ink-900 font-mono uppercase tracking-[0.14em] text-[0.72rem] px-500 py-300 hover:bg-acid-400/85 self-start disabled:opacity-60"
          >
            <Plus size={15} /> Nova moto
          </button>
        </div>

        <div className="flex items-center gap-200 border border-white/15 px-300 py-200 mb-500 max-w-[360px]">
          <Search size={16} className="text-slate-500" />
          <input
            value={busca}
            onChange={(e) => setBusca(e.target.value)}
            placeholder="Buscar por marca, modelo ou status"
            className="bg-transparent outline-none text-[0.85rem] w-full text-white placeholder:text-slate-500"
          />
        </div>

        <div className="border border-white/10 overflow-x-auto">
          <table className="w-full text-left border-collapse min-w-[720px]">
            <thead>
              <tr className="border-b border-white/10 [&>th]:font-mono [&>th]:uppercase [&>th]:text-[0.62rem] [&>th]:tracking-[0.1em] [&>th]:text-slate-500 [&>th]:py-300 [&>th]:px-300">
                <th>Foto</th>
                <th>Marca / Modelo</th>
                <th>Cadastro</th>
                <th>Preço</th>
                <th>Status</th>
                <th>Selo</th>
                <th className="text-right">Ações</th>
              </tr>
            </thead>
            <tbody>
              {lista.map((m) => (
                <tr key={m.id} className="border-b border-white/5 last:border-0 hover:bg-white/[0.03]">
                  <td className="py-300 px-300">
                    <div className="w-14 h-10 overflow-hidden bg-ink-700">
                      <ImageWithFallback src={m.imagem} alt={m.modelo} className="w-full h-full object-cover grayscale-[30%]" />
                    </div>
                  </td>
                  <td className="py-300 px-300">
                    <div className="font-condensed uppercase text-[1.05rem] leading-none">{m.marca} {m.modelo}</div>
                    <div className="font-mono text-[0.68rem] text-slate-500 mt-100">{m.ano} · {m.cor}</div>
                  </td>
                  <td className="py-300 px-300 font-mono text-[0.72rem] text-slate-300">{m.cadastro}</td>
                  <td className="py-300 px-300 text-[0.85rem]">{formatPreco(m.precoValor)}</td>
                  <td className="py-300 px-300">
                    <span className={`font-mono uppercase text-[0.64rem] tracking-[0.1em] ${STATUS_STYLE[m.status]}`}>
                      {m.status}
                    </span>
                  </td>
                  <td className="py-300 px-300">
                    {m.selo ? (
                      <span className="font-mono uppercase text-[0.6rem] tracking-[0.08em] text-acid-400">{m.selo}</span>
                    ) : (
                      <span className="text-slate-500">—</span>
                    )}
                  </td>
                  <td className="py-300 px-300">
                    <div className="flex items-center justify-end gap-300 text-slate-300">
                      <button title="Editar" onClick={() => editar(m)} disabled={saving} className="hover:text-white disabled:opacity-50"><Pencil size={15} /></button>
                      <button
                        title={m.status === "Pausado" ? "Reativar" : "Pausar"}
                        onClick={() => togglePausa(m)}
                        disabled={saving}
                        className="hover:text-acid-400 disabled:opacity-50"
                      >
                        {m.status === "Pausado" ? <Play size={15} /> : <Pause size={15} />}
                      </button>
                      <button title="Excluir" onClick={() => excluir(m)} disabled={saving} className="hover:text-signal-500 disabled:opacity-50"><Trash2 size={15} /></button>
                    </div>
                  </td>
                </tr>
              ))}
              {lista.length === 0 && (
                <tr>
                  <td colSpan={7} className="py-700 text-center text-slate-500 text-[0.9rem]">
                    Nenhuma moto encontrada.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      <MotoForm open={formOpen} onOpenChange={setFormOpen} initial={editando} onSave={salvar} />
    </div>
  );
}
