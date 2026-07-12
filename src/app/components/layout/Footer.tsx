import { Link } from "react-router";
import { SectionMeta } from "../brand/SectionMeta";
import { whatsappLink } from "../../data/motorcycles";

export function Footer() {
  return (
    <footer className="bg-ink-900 text-slate-300">
      <div className="mx-auto max-w-[1200px] px-400 py-800">
        <div className="grid gap-700 md:grid-cols-[1.4fr_1fr_1fr_1.2fr]">
          <div>
            <div className="font-condensed uppercase tracking-[0.12em] text-white text-[1.8rem] leading-none mb-400">
              Select<span className="text-acid-400">moto</span>
            </div>
            <p className="text-[0.95rem] leading-[1.6] text-slate-500 max-w-[36ch]">
              Curadoria de motocicletas elétricas premium para o colecionador exigente.
              Atemporal. Discreta. Inconfundível.
            </p>
            <SectionMeta className="text-slate-500 mt-400 block">São Paulo · Brasil</SectionMeta>
          </div>

          <div>
            <SectionMeta className="text-acid-400 block mb-400">Navegação</SectionMeta>
            <ul className="space-y-300 text-[0.9rem]">
              <li><Link to="/colecao" className="hover:text-white">Coleção</Link></li>
              <li><Link to="/" className="hover:text-white">Marcas</Link></li>
              <li><Link to="/" className="hover:text-white">Serviços</Link></li>
              <li><Link to="/" className="hover:text-white">Sobre</Link></li>
              <li><Link to="/" className="hover:text-white">Contato</Link></li>
            </ul>
          </div>

          <div>
            <SectionMeta className="text-acid-400 block mb-400">Serviços</SectionMeta>
            <ul className="space-y-300 text-[0.9rem]">
              <li>Sourcing internacional</li>
              <li>Consignação premium</li>
              <li>Gestão de coleção</li>
              <li>Financiamento e seguro</li>
            </ul>
          </div>

          <div>
            <SectionMeta className="text-acid-400 block mb-400">Contato</SectionMeta>
            <ul className="space-y-300 text-[0.9rem]">
              <li>+55 11 0000-0000</li>
              <li>contato@selectmoto.com.br</li>
              <li className="text-slate-500">Endereço enviado no agendamento</li>
            </ul>
            <div className="flex gap-400 mt-400 font-mono uppercase text-[0.7rem] tracking-[0.12em]">
              <a href="#" className="hover:text-white">Instagram</a>
              <a href="#" className="hover:text-white">LinkedIn</a>
              <a
                href={whatsappLink("Olá, gostaria de falar com um curador da SELECTMOTO.")}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-white"
              >
                WhatsApp
              </a>
            </div>
          </div>
        </div>

        <div className="mt-800 pt-400 border-t border-white/10 flex flex-col md:flex-row gap-300 md:items-center md:justify-between">
          <SectionMeta className="text-slate-500">
            © 2026 Selectmoto — Todos os direitos reservados
          </SectionMeta>
          <div className="flex gap-400 font-mono uppercase text-[0.68rem] tracking-[0.12em] text-slate-500">
            <a href="#" className="hover:text-white">Política de privacidade</a>
            <a href="#" className="hover:text-white">Termos de uso</a>
            <a href="#" className="hover:text-white">Cookies</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
