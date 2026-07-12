import { useRef, useState } from "react";
import { ImagePlus, Loader2, Plus, Trash2, X } from "lucide-react";
import { toast } from "sonner";
import { Dialog, DialogContent, DialogTitle } from "../ui/dialog";
import { Input } from "../ui/input";
import { Textarea } from "../ui/textarea";
import { ImageWithFallback } from "../figma/ImageWithFallback";
import { SectionMeta } from "../brand/SectionMeta";
import { uploadMotoImage } from "../../services/storage.service";
import {
  digitsOnly,
  formatBRLDigits,
  numberToBRLDigits,
  parseBRLToNumber,
} from "../../utils/currency";
import {
  CATEGORIAS,
  MARCAS,
  type Motorcycle,
  type Categoria,
  type Selo,
} from "../../data/motorcycles";

const SELOS: Exclude<Selo, null>[] = ["RARO", "ÚLTIMA UNIDADE", "NOVO", "EDIÇÃO LIMITADA"];

const DEFAULT_IMAGE =
  "https://images.unsplash.com/photo-1558981403-c5f9899a28bc?auto=format&fit=crop&w=1200&q=80";

type Draft = Partial<Motorcycle> & { destaques?: string[] };

const EMPTY: Draft = {
  marca: "",
  modelo: "",
  ano: 2024,
  km: 0,
  cor: "",
  categoria: "Esportiva",
  selo: null,
  descricao: "",
  precoValor: null,
  disponivel: true,
  imagem: "",
  destaques: [],
  ficha: { motor: "", velocidadeMax: "", bateria: "", autonomiaKm: 0, recarga: "" },
  bateriaKwh: 0,
};

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <label className="block">
      <span className="font-mono uppercase text-[0.64rem] tracking-[0.1em] text-slate-500 block mb-200">
        {label}
      </span>
      {children}
    </label>
  );
}

const inputCls = "rounded-none border-[rgba(11,18,32,0.2)] bg-white";

function slugify(text: string): string {
  return text
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}

export function MotoForm({
  open,
  onOpenChange,
  initial,
  onSave,
}: {
  open: boolean;
  onOpenChange: (v: boolean) => void;
  initial: Motorcycle | null;
  onSave: (m: Motorcycle, status: "Publicado" | "Rascunho") => void;
}) {
  const [d, setD] = useState<Draft>(initial ?? EMPTY);
  const [novoDestaque, setNovoDestaque] = useState("");
  const [precoInput, setPrecoInput] = useState(numberToBRLDigits(initial?.precoValor));
  const [sobConsulta, setSobConsulta] = useState(initial?.precoValor === null);
  const [pendingFile, setPendingFile] = useState<File | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const fileRef = useRef<HTMLInputElement>(null);

  const [lastId, setLastId] = useState<string | null>(initial?.id ?? null);
  if (open && (initial?.id ?? null) !== lastId) {
    const next = initial ?? EMPTY;
    setD(next);
    setPrecoInput(numberToBRLDigits(initial?.precoValor));
    setSobConsulta(initial?.precoValor === null || initial === null);
    setPendingFile(null);
    setPreviewUrl(null);
    setLastId(initial?.id ?? null);
  }

  const set = (patch: Partial<Draft>) => setD((prev) => ({ ...prev, ...patch }));
  const setFicha = (patch: Partial<Motorcycle["ficha"]>) =>
    setD((prev) => ({ ...prev, ficha: { ...(prev.ficha as Motorcycle["ficha"]), ...patch } }));

  const toggleSelo = (s: Exclude<Selo, null>) => set({ selo: d.selo === s ? null : s });

  const addDestaque = () => {
    if (!novoDestaque.trim()) return;
    set({ destaques: [...(d.destaques ?? []), novoDestaque.trim()] });
    setNovoDestaque("");
  };

  const handlePrecoChange = (raw: string) => {
    const digits = digitsOnly(raw);
    setPrecoInput(formatBRLDigits(digits));
    setSobConsulta(false);
    set({ precoValor: parseBRLToNumber(digits) });
  };

  const toggleSobConsulta = (checked: boolean) => {
    setSobConsulta(checked);
    if (checked) {
      setPrecoInput("");
      set({ precoValor: null });
    }
  };

  const handleFileSelect = (file: File | null) => {
    if (!file) return;
    if (!file.type.startsWith("image/")) {
      toast.error("Selecione um arquivo de imagem (JPG, PNG ou WebP).");
      return;
    }
    if (file.size > 10 * 1024 * 1024) {
      toast.error("Imagem muito grande. Máximo 10 MB.");
      return;
    }
    if (previewUrl) URL.revokeObjectURL(previewUrl);
    setPendingFile(file);
    setPreviewUrl(URL.createObjectURL(file));
  };

  const removeImage = () => {
    if (previewUrl) URL.revokeObjectURL(previewUrl);
    setPendingFile(null);
    setPreviewUrl(null);
    set({ imagem: "" });
    if (fileRef.current) fileRef.current.value = "";
  };

  const generateId = () => {
    const base = [slugify(d.marca || ""), slugify(d.modelo || "")].filter(Boolean).join("-");
    return base ? `${base}-${Date.now()}` : `moto-${Date.now()}`;
  };

  const build = (
    status: "Publicado" | "Rascunho",
    imagem: string,
    motoId: string,
  ): Motorcycle => ({
    id: motoId,
    marca: d.marca || "—",
    modelo: d.modelo || "—",
    ano: Number(d.ano) || 2024,
    km: Number(d.km) || 0,
    cor: d.cor || "—",
    categoria: (d.categoria as Categoria) || "Esportiva",
    selo: d.selo ?? null,
    descricao: d.descricao || "",
    precoValor: sobConsulta ? null : (d.precoValor ?? null),
    disponivel: d.disponivel ?? true,
    status,
    cadastro: initial?.cadastro ?? new Date().toISOString().slice(0, 10),
    imagem,
    ficha: (d.ficha as Motorcycle["ficha"]) ?? EMPTY.ficha!,
    bateriaKwh: Number(d.bateriaKwh) || 0,
    destaques: d.destaques ?? [],
  });

  const handleSave = async (status: "Publicado" | "Rascunho") => {
    if (!d.marca?.trim() || !d.modelo?.trim()) {
      toast.error("Informe marca e modelo.");
      return;
    }

    setSubmitting(true);
    try {
      const motoId = initial?.id ?? generateId();
      let imagem = d.imagem || initial?.imagem || "";

      if (pendingFile) {
        imagem = await uploadMotoImage(motoId, pendingFile);
      } else if (!imagem) {
        imagem = DEFAULT_IMAGE;
      }

      onSave(build(status, imagem, motoId), status);
      if (previewUrl) URL.revokeObjectURL(previewUrl);
      setPendingFile(null);
      setPreviewUrl(null);
    } catch {
      toast.error("Falha ao enviar a foto. Verifique sua sessão e tente novamente.");
    } finally {
      setSubmitting(false);
    }
  };

  const displayImage = previewUrl || d.imagem || initial?.imagem;

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-[720px] max-h-[88vh] overflow-y-auto rounded-none bg-paper-50 text-ink-900 border border-[rgba(11,18,32,0.2)]">
        <DialogTitle className="font-condensed uppercase text-[1.8rem] leading-none">
          {initial ? "Editar moto" : "Nova moto"}
        </DialogTitle>

        <div className="space-y-600 mt-400">
          {/* Foto principal */}
          <section>
            <SectionMeta className="text-slate-500 block mb-300">Foto principal</SectionMeta>
            <div className="grid gap-400 sm:grid-cols-[200px_1fr] items-start">
              <div className="relative aspect-[4/3] bg-ink-100 border border-[rgba(11,18,32,0.15)] overflow-hidden">
                {displayImage ? (
                  <ImageWithFallback
                    src={displayImage}
                    alt="Preview da moto"
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <div className="w-full h-full flex items-center justify-center text-slate-400">
                    <ImagePlus size={32} strokeWidth={1.2} />
                  </div>
                )}
              </div>
              <div className="space-y-300">
                <input
                  ref={fileRef}
                  type="file"
                  accept="image/jpeg,image/jpg,image/png,image/webp,image/gif"
                  className="hidden"
                  onChange={(e) => handleFileSelect(e.target.files?.[0] ?? null)}
                />
                <button
                  type="button"
                  onClick={() => fileRef.current?.click()}
                  disabled={submitting}
                  className="inline-flex items-center gap-200 bg-ink-900 text-white font-mono uppercase tracking-[0.12em] text-[0.68rem] px-400 py-300 hover:bg-ink-700 disabled:opacity-60"
                >
                  <ImagePlus size={14} />
                  {displayImage ? "Trocar foto" : "Adicionar foto"}
                </button>
                {displayImage && (
                  <button
                    type="button"
                    onClick={removeImage}
                    disabled={submitting}
                    className="inline-flex items-center gap-200 font-mono uppercase tracking-[0.12em] text-[0.68rem] text-signal-500 hover:text-signal-500/80 disabled:opacity-60"
                  >
                    <Trash2 size={14} /> Remover foto
                  </button>
                )}
                <p className="text-slate-500 text-[0.78rem] leading-relaxed">
                  JPG, PNG ou WebP · máx. 10 MB. A imagem é salva no Supabase Storage ao publicar.
                </p>
              </div>
            </div>
          </section>

          <section>
            <SectionMeta className="text-slate-500 block mb-300">Identificação</SectionMeta>
            <div className="grid gap-300 sm:grid-cols-2">
              <Field label="Marca">
                <select
                  value={d.marca}
                  onChange={(e) => set({ marca: e.target.value })}
                  className={`${inputCls} w-full h-9 px-300 border`}
                >
                  <option value="">Selecione</option>
                  {MARCAS.map((m) => (
                    <option key={m} value={m}>
                      {m}
                    </option>
                  ))}
                </select>
              </Field>
              <Field label="Modelo">
                <Input className={inputCls} value={d.modelo} onChange={(e) => set({ modelo: e.target.value })} />
              </Field>
              <Field label="Ano">
                <Input
                  className={inputCls}
                  type="number"
                  value={d.ano}
                  onChange={(e) => set({ ano: Number(e.target.value) })}
                />
              </Field>
              <Field label="Cor (nome comercial)">
                <Input className={inputCls} value={d.cor} onChange={(e) => set({ cor: e.target.value })} />
              </Field>
            </div>
          </section>

          <section>
            <SectionMeta className="text-slate-500 block mb-300">Dados de uso</SectionMeta>
            <div className="grid gap-300 sm:grid-cols-2">
              <Field label="Quilometragem">
                <Input
                  className={inputCls}
                  type="number"
                  value={d.km}
                  onChange={(e) => set({ km: Number(e.target.value) })}
                />
              </Field>
              <Field label="Descrição / procedência">
                <Textarea
                  className={inputCls}
                  value={d.descricao}
                  onChange={(e) => set({ descricao: e.target.value })}
                />
              </Field>
            </div>
          </section>

          <section>
            <SectionMeta className="text-slate-500 block mb-300">Classificação</SectionMeta>
            <Field label="Categoria">
              <select
                value={d.categoria}
                onChange={(e) => set({ categoria: e.target.value as Categoria })}
                className={`${inputCls} w-full h-9 px-300 border`}
              >
                {CATEGORIAS.map((c) => (
                  <option key={c} value={c}>
                    {c}
                  </option>
                ))}
              </select>
            </Field>
          </section>

          <section>
            <SectionMeta className="text-slate-500 block mb-300">Ficha técnica</SectionMeta>
            <div className="grid gap-300 sm:grid-cols-2">
              <Field label="Motor / Potência">
                <Input className={inputCls} value={d.ficha?.motor} onChange={(e) => setFicha({ motor: e.target.value })} />
              </Field>
              <Field label="Velocidade máxima">
                <Input
                  className={inputCls}
                  value={d.ficha?.velocidadeMax}
                  onChange={(e) => setFicha({ velocidadeMax: e.target.value })}
                />
              </Field>
              <Field label="Bateria (kWh)">
                <Input className={inputCls} value={d.ficha?.bateria} onChange={(e) => setFicha({ bateria: e.target.value })} />
              </Field>
              <Field label="Capacidade (kWh, número)">
                <Input
                  className={inputCls}
                  type="number"
                  value={d.bateriaKwh}
                  onChange={(e) => set({ bateriaKwh: Number(e.target.value) })}
                />
              </Field>
              <Field label="Autonomia (km)">
                <Input
                  className={inputCls}
                  type="number"
                  value={d.ficha?.autonomiaKm}
                  onChange={(e) => setFicha({ autonomiaKm: Number(e.target.value) })}
                />
              </Field>
              <Field label="Tempo de recarga">
                <Input className={inputCls} value={d.ficha?.recarga} onChange={(e) => setFicha({ recarga: e.target.value })} />
              </Field>
            </div>
          </section>

          <section>
            <SectionMeta className="text-slate-500 block mb-300">Comercial</SectionMeta>
            <div className="grid gap-300 sm:grid-cols-2">
              <Field label="Preço">
                <div className="relative">
                  <span className="absolute left-300 top-1/2 -translate-y-1/2 font-mono text-[0.8rem] text-slate-500 pointer-events-none">
                    R$
                  </span>
                  <Input
                    className={`${inputCls} pl-[2.4rem]`}
                    inputMode="numeric"
                    placeholder="0"
                    value={precoInput}
                    disabled={sobConsulta}
                    onChange={(e) => handlePrecoChange(e.target.value)}
                  />
                </div>
                <label className="flex items-center gap-200 mt-200 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={sobConsulta}
                    onChange={(e) => toggleSobConsulta(e.target.checked)}
                  />
                  <span className="text-[0.82rem] text-slate-600">Sob consulta</span>
                </label>
              </Field>
              <label className="flex items-end gap-300 pb-200">
                <input
                  type="checkbox"
                  checked={d.disponivel}
                  onChange={(e) => set({ disponivel: e.target.checked })}
                />
                <span className="text-[0.88rem]">Disponível para visita</span>
              </label>
            </div>
          </section>

          <section>
            <SectionMeta className="text-slate-500 block mb-300">Selos / tags</SectionMeta>
            <div className="flex flex-wrap gap-200">
              {SELOS.map((s) => (
                <button
                  key={s}
                  type="button"
                  onClick={() => toggleSelo(s)}
                  className={`font-mono uppercase text-[0.64rem] tracking-[0.1em] px-300 py-200 border ${
                    d.selo === s
                      ? "bg-ink-900 text-white border-ink-900"
                      : "border-[rgba(11,18,32,0.25)] text-slate-500"
                  }`}
                >
                  {s}
                </button>
              ))}
            </div>
          </section>

          <section>
            <SectionMeta className="text-slate-500 block mb-300">Destaques da moto</SectionMeta>
            <div className="flex gap-200 mb-300">
              <Input
                className={inputCls}
                value={novoDestaque}
                onChange={(e) => setNovoDestaque(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && (e.preventDefault(), addDestaque())}
                placeholder="Ex.: Carenagem em fibra de carbono"
              />
              <button type="button" onClick={addDestaque} className="bg-ink-900 text-white px-300 shrink-0">
                <Plus size={16} />
              </button>
            </div>
            <ul className="flex flex-wrap gap-200">
              {(d.destaques ?? []).map((it, i) => (
                <li
                  key={`${it}-${i}`}
                  className="flex items-center gap-200 border border-[rgba(11,18,32,0.2)] px-300 py-100 text-[0.8rem]"
                >
                  {it}
                  <button
                    type="button"
                    onClick={() => set({ destaques: (d.destaques ?? []).filter((_, j) => j !== i) })}
                  >
                    <X size={12} />
                  </button>
                </li>
              ))}
            </ul>
          </section>
        </div>

        <div className="mt-600 flex flex-wrap gap-300 border-t border-[rgba(11,18,32,0.15)] pt-400">
          <button
            type="button"
            disabled={submitting}
            onClick={() => handleSave("Publicado")}
            className="inline-flex items-center gap-200 bg-acid-400 text-ink-900 font-mono uppercase tracking-[0.14em] text-[0.7rem] px-500 py-300 hover:bg-acid-400/85 disabled:opacity-60"
          >
            {submitting ? <Loader2 size={14} className="animate-spin" /> : null}
            {submitting ? "Salvando…" : "Salvar"} <span aria-hidden>→</span>
          </button>
          <button
            type="button"
            disabled={submitting}
            onClick={() => handleSave("Rascunho")}
            className="font-mono uppercase tracking-[0.14em] text-[0.7rem] px-500 py-300 border border-[rgba(11,18,32,0.25)] hover:border-ink-900 disabled:opacity-60"
          >
            Salvar como rascunho
          </button>
          <button
            type="button"
            disabled={submitting}
            onClick={() => onOpenChange(false)}
            className="font-mono uppercase tracking-[0.14em] text-[0.7rem] px-500 py-300 text-slate-500 hover:text-ink-900 disabled:opacity-60"
          >
            Cancelar
          </button>
        </div>
      </DialogContent>
    </Dialog>
  );
}
