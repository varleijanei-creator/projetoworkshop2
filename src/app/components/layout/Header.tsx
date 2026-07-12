import { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router";
import { Menu, X, Search } from "lucide-react";
import { SmLink } from "../brand/SmButton";
import { whatsappLink } from "../../data/motorcycles";
import { cn } from "../ui/utils";

const NAV = [
  { label: "Início", to: "/", hash: "#topo" },
  { label: "Sobre", to: "/", hash: "#sobre" },
  { label: "Coleção", to: "/colecao", hash: "" },
  { label: "Destaque", to: "/", hash: "#destaque" },
  { label: "Processo", to: "/", hash: "#processo" },
  { label: "Perguntas", to: "/", hash: "#perguntas" },
];

export function Header() {
  const [open, setOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  const go = (to: string, hash: string) => {
    setOpen(false);
    if (to === "/" && hash) {
      if (location.pathname !== "/") {
        navigate("/");
        setTimeout(() => document.querySelector(hash)?.scrollIntoView({ behavior: "smooth" }), 60);
      } else {
        document.querySelector(hash)?.scrollIntoView({ behavior: "smooth" });
      }
    } else {
      navigate(to);
    }
  };

  return (
    <header className="fixed top-0 inset-x-0 z-50 bg-ink-900/95 backdrop-blur-sm border-b border-white/10">
      <div className="mx-auto max-w-[1200px] px-400 h-[64px] flex items-center justify-between">
        <Link to="/" className="font-condensed uppercase tracking-[0.12em] text-white text-[1.4rem] leading-none">
          Select<span className="text-acid-400">moto</span>
        </Link>

        <nav className="hidden lg:flex items-center gap-600">
          {NAV.map((n) => (
            <button
              key={n.label}
              onClick={() => go(n.to, n.hash)}
              className="font-mono uppercase tracking-[0.14em] text-[0.72rem] text-slate-300 hover:text-white transition-colors"
            >
              {n.label}
            </button>
          ))}
        </nav>

        <div className="hidden lg:flex items-center gap-300">
          <button
            onClick={() => go("/colecao", "")}
            aria-label="Buscar"
            className="text-slate-300 hover:text-white transition-colors"
          >
            <Search size={18} />
          </button>
          <SmLink
            href={whatsappLink("Olá, gostaria de agendar uma visita ao showroom da SELECTMOTO.")}
            target="_blank"
            rel="noopener noreferrer"
            variant="acid"
          >
            Agendar visita
          </SmLink>
        </div>

        <button
          className="lg:hidden text-white"
          onClick={() => setOpen((v) => !v)}
          aria-label="Menu"
        >
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      <div
        className={cn(
          "lg:hidden overflow-hidden border-t border-white/10 bg-ink-900 transition-[max-height]",
          open ? "max-h-[420px]" : "max-h-0",
        )}
      >
        <div className="px-400 py-400 flex flex-col gap-400">
          {NAV.map((n) => (
            <button
              key={n.label}
              onClick={() => go(n.to, n.hash)}
              className="text-left font-mono uppercase tracking-[0.14em] text-[0.8rem] text-slate-300"
            >
              {n.label}
            </button>
          ))}
          <SmLink
            href={whatsappLink("Olá, gostaria de agendar uma visita ao showroom da SELECTMOTO.")}
            target="_blank"
            rel="noopener noreferrer"
            variant="acid"
            className="mt-200 w-full"
          >
            Agendar visita
          </SmLink>
        </div>
      </div>
    </header>
  );
}
