import { Link } from "react-router";
import { SectionMeta } from "../brand/SectionMeta";
import { DotMatrix } from "../brand/DotMatrix";
import { Marquee } from "../brand/Marquee";
import { ImageWithFallback } from "../figma/ImageWithFallback";
import { MARCAS_CARROSSEL, type Motorcycle } from "../../data/motorcycles";

const HERO_VIDEO_URL =
  "https://tnexlqmkowjdtlqqbxuh.supabase.co/storage/v1/object/public/Videos/Moto_com_rodas_girando_202607111535.mp4";

export function Hero({ moto }: { moto?: Motorcycle }) {
  return (
    <section id="topo" className="relative bg-ink-900 text-white overflow-hidden">
      <video
        className="absolute inset-0 h-full w-full object-cover"
        src={HERO_VIDEO_URL}
        autoPlay
        loop
        muted
        playsInline
        aria-hidden
      />
      <div className="absolute inset-0 bg-ink-900/55" aria-hidden />
      <DotMatrix className="absolute inset-0 z-[1] opacity-40" color="rgba(159,179,192,0.25)" size={14} />
      <div className="relative z-10 mx-auto max-w-[1200px] px-400 pt-800 pb-700">
        <div className="flex items-center justify-between mb-700">
          <SectionMeta className="text-acid-400">2026 / Edição 01</SectionMeta>
          <SectionMeta className="text-slate-300">SP · BR</SectionMeta>
        </div>

        <div className="grid gap-700 lg:grid-cols-[1.5fr_1fr] lg:items-end">
          <div>
            <p className="font-body text-slate-300 max-w-[46ch] text-[1.05rem] leading-[1.6] mb-500">
              Curadoria de motocicletas elétricas de alta performance e design para quem
              entende a diferença entre possuir e pertencer.
            </p>
            <h1 className="font-condensed uppercase leading-[0.92] tracking-[-0.01em] text-[clamp(2.8rem,8vw,7rem)]">
              Motos que não<br />se encontram.
              <br />
              <span className="text-acid-400">Se reconhecem.</span>
            </h1>
          </div>

          {moto && (
            <div className="border border-white/12 bg-ink-700/40 p-400">
              <div className="relative aspect-[4/3] overflow-hidden mb-400 bg-ink-900">
                <ImageWithFallback
                  src={moto.imagem}
                  alt={`${moto.marca} ${moto.modelo}`}
                  className="w-full h-full object-cover grayscale-[25%]"
                />
                <div className="absolute top-300 left-300 flex gap-200">
                  {moto.selo && (
                    <span className="bg-acid-400 text-ink-900 font-mono uppercase text-[0.62rem] tracking-[0.12em] px-200 py-100">
                      {moto.selo}
                    </span>
                  )}
                  <span className="bg-ink-900/80 text-white font-mono uppercase text-[0.62rem] tracking-[0.12em] px-200 py-100">
                    2026 · Edição limitada
                  </span>
                </div>
              </div>
              <div className="flex items-center justify-between mb-200">
                <h3 className="font-condensed uppercase text-[1.5rem] leading-none">
                  {moto.marca} {moto.modelo} · {moto.ano}
                </h3>
                <SectionMeta className="text-slate-300">01 / 04</SectionMeta>
              </div>
              <p className="text-slate-300 text-[0.9rem] mb-400">
                {moto.cor} · {moto.km} km
              </p>
              <Link
                to="/colecao"
                className="inline-flex w-full items-center justify-center gap-200 bg-acid-400 text-ink-900 font-mono uppercase tracking-[0.14em] text-[0.72rem] leading-none px-500 py-300 hover:bg-acid-400/85 transition-colors"
              >
                Ver coleção <span aria-hidden>→</span>
              </Link>
            </div>
          )}
        </div>

        <div className="mt-700 flex flex-col md:flex-row md:items-center gap-300 border-t border-white/10 pt-400">
          <SectionMeta className="text-slate-300">
            +55 11 0000-0000 · São Paulo · Atendimento sob agendamento
          </SectionMeta>
        </div>
      </div>

      <div className="relative z-10 border-t border-white/10 py-400">
        <Marquee items={MARCAS_CARROSSEL} />
      </div>
    </section>
  );
}
