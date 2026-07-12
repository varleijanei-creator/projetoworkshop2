import { SectionMeta } from "../brand/SectionMeta";
import { DotMatrix } from "../brand/DotMatrix";
import { whatsappLink } from "../../data/motorcycles";

export function FinalCta() {
  return (
    <section id="contato" className="relative bg-ink-900 text-white py-900 overflow-hidden">
      <DotMatrix className="absolute inset-0 opacity-30" color="rgba(159,179,192,0.22)" size={14} />
      <div className="relative mx-auto max-w-[1200px] px-400">
        <SectionMeta className="text-acid-400 block mb-500">07 / Próximo passo</SectionMeta>

        <h2 className="font-condensed uppercase leading-[0.95] text-[clamp(2.2rem,6vw,5rem)] max-w-[20ch]">
          Encontre a sua próxima.
          <br />
          <span className="text-acid-400">Ou o que você ainda não sabia que era a sua.</span>
        </h2>
        <p className="text-slate-300 text-[1.05rem] leading-[1.6] mt-500 max-w-[62ch]">
          Seja para uma compra específica, uma consignação ou uma conversa sobre o que faz sentido
          para o seu momento — estamos disponíveis. Atendimento privado, sob agendamento.
        </p>

        <div className="mt-600 flex flex-wrap gap-300">
          <a
            href={whatsappLink("Olá, gostaria de falar com um curador da SELECTMOTO.")}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-200 bg-acid-400 text-ink-900 font-mono uppercase tracking-[0.14em] text-[0.72rem] px-500 py-300 hover:bg-acid-400/85 transition-colors"
          >
            Falar com um curador <span aria-hidden>→</span>
          </a>
          <a
            href="/colecao"
            className="inline-flex items-center gap-200 border border-white/25 hover:border-white font-mono uppercase tracking-[0.14em] text-[0.72rem] px-500 py-300 transition-colors"
          >
            Ver coleção <span aria-hidden>→</span>
          </a>
        </div>

        {/* Agendar visita — CTA WhatsApp direto (sem captação de lead / CRM) */}
        <div className="mt-800 grid gap-600 lg:grid-cols-[1fr_1fr] border-t border-white/10 pt-700">
          <div>
            <h3 className="font-condensed uppercase text-[1.8rem] leading-none mb-300">
              Agendar visita ao showroom
            </h3>
            <p className="text-slate-300 text-[0.95rem] leading-[1.6] max-w-[46ch] mb-500">
              Compartilhe o que você procura — modelo, ano, faixa de valor. Respondemos no mesmo dia
              útil, com atendimento confidencial.
            </p>
            <a
              href={whatsappLink(
                "Olá, gostaria de agendar uma visita ao showroom da SELECTMOTO. Procuro: (modelo / ano / faixa de valor).",
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-200 bg-acid-400 text-ink-900 font-mono uppercase tracking-[0.14em] text-[0.72rem] px-500 py-300 hover:bg-acid-400/85 transition-colors"
            >
              Enviar mensagem no WhatsApp <span aria-hidden>→</span>
            </a>
            <SectionMeta className="text-slate-500 block mt-400">
              Resposta em até 1 dia útil · Atendimento confidencial
            </SectionMeta>
          </div>

          <dl className="space-y-500">
            <div className="border-t border-white/10 pt-400">
              <dt className="font-mono uppercase text-[0.68rem] tracking-[0.12em] text-acid-400 mb-200">Showroom</dt>
              <dd className="text-slate-100 text-[0.95rem]">São Paulo, SP</dd>
              <dd className="text-slate-500 text-[0.85rem]">Endereço completo enviado no agendamento</dd>
            </div>
            <div className="border-t border-white/10 pt-400">
              <dt className="font-mono uppercase text-[0.68rem] tracking-[0.12em] text-acid-400 mb-200">Horário</dt>
              <dd className="text-slate-100 text-[0.95rem]">Seg a sex · 10h às 19h</dd>
              <dd className="text-slate-500 text-[0.85rem]">Sábado · 10h às 14h, sempre por agendamento</dd>
            </div>
            <div className="border-t border-white/10 pt-400">
              <dt className="font-mono uppercase text-[0.68rem] tracking-[0.12em] text-acid-400 mb-200">Contato direto</dt>
              <dd className="text-slate-100 text-[0.95rem]">+55 11 0000-0000</dd>
              <dd className="text-slate-100 text-[0.95rem]">contato@selectmoto.com.br</dd>
            </div>
          </dl>
        </div>
      </div>
    </section>
  );
}
