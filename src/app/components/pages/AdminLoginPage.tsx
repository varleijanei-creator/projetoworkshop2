import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router";
import { ArrowRight } from "lucide-react";
import { toast } from "sonner";
import { SectionMeta } from "../brand/SectionMeta";
import { DotMatrix } from "../brand/DotMatrix";
import { useAuth } from "../../context/AuthContext";

export function AdminLoginPage() {
  const navigate = useNavigate();
  const { session, loading, signIn } = useAuth();
  const [email, setEmail] = useState("");
  const [senha, setSenha] = useState("");
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    if (!loading && session) navigate("/painel", { replace: true });
  }, [loading, session, navigate]);

  const entrar = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim() || !senha) {
      toast.error("Informe e-mail e senha.");
      return;
    }

    setSubmitting(true);
    const { error } = await signIn(email.trim(), senha);
    setSubmitting(false);

    if (error) {
      toast.error("Credenciais inválidas. Verifique e-mail e senha.");
      return;
    }

    toast.success("Login realizado com sucesso.");
    navigate("/painel");
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-ink-900 text-white flex items-center justify-center">
        <p className="font-mono uppercase text-[0.72rem] tracking-[0.12em] text-slate-400">
          Carregando…
        </p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-ink-900 text-white flex flex-col">
      <header className="border-b border-white/10">
        <div className="mx-auto max-w-[1200px] px-400 h-[64px] flex items-center justify-between">
          <span className="font-condensed uppercase tracking-[0.12em] text-[1.3rem]">
            Select<span className="text-acid-400">moto</span>
          </span>
          <Link
            to="/"
            className="font-mono uppercase text-[0.68rem] tracking-[0.12em] text-slate-300 hover:text-white"
          >
            ← Ver site
          </Link>
        </div>
      </header>

      <div className="flex-1 grid lg:grid-cols-2">
        <div className="relative hidden lg:flex flex-col justify-between p-700 border-r border-white/10 overflow-hidden">
          <DotMatrix className="absolute inset-0 opacity-[0.12]" />
          <SectionMeta className="text-acid-400 relative">Painel do Lojista</SectionMeta>
          <div className="relative">
            <h1 className="font-condensed uppercase leading-[0.9] text-[clamp(2.6rem,5vw,4.4rem)]">
              Acesso à<br />gestão da<br />curadoria
            </h1>
            <p className="font-mono text-[0.72rem] tracking-[0.06em] text-slate-500 mt-400 max-w-[36ch]">
              [ AREA_RESTRITA ] — cadastro, edição, pausa e remoção do acervo publicado no site.
            </p>
          </div>
          <span className="font-mono text-[0.62rem] tracking-[0.14em] text-slate-500 relative">
            SELECTMOTO © {new Date().getFullYear()}
          </span>
        </div>

        <div className="flex items-center justify-center p-400 sm:p-700">
          <form onSubmit={entrar} className="w-full max-w-[380px]">
            <SectionMeta className="text-acid-400 block mb-300">Entrar</SectionMeta>
            <h2 className="font-condensed uppercase leading-none text-[clamp(1.8rem,4vw,2.6rem)] mb-500">
              Login do lojista
            </h2>

            <label className="block mb-400">
              <span className="font-mono uppercase text-[0.62rem] tracking-[0.12em] text-slate-500 block mb-200">
                E-mail
              </span>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="admin@selectmoto.com.br"
                autoComplete="email"
                required
                className="w-full bg-transparent border border-white/15 px-300 py-300 text-[0.9rem] outline-none focus:border-acid-400 placeholder:text-slate-500"
              />
            </label>

            <label className="block mb-500">
              <span className="font-mono uppercase text-[0.62rem] tracking-[0.12em] text-slate-500 block mb-200">
                Senha
              </span>
              <input
                type="password"
                value={senha}
                onChange={(e) => setSenha(e.target.value)}
                placeholder="••••••••"
                autoComplete="current-password"
                required
                className="w-full bg-transparent border border-white/15 px-300 py-300 text-[0.9rem] outline-none focus:border-acid-400 placeholder:text-slate-500"
              />
            </label>

            <button
              type="submit"
              disabled={submitting}
              className="w-full inline-flex items-center justify-center gap-200 bg-acid-400 text-ink-900 font-mono uppercase tracking-[0.14em] text-[0.72rem] px-500 py-400 hover:bg-acid-400/85 disabled:opacity-60"
            >
              {submitting ? "Entrando…" : "Entrar no painel"} <ArrowRight size={15} />
            </button>

            <p className="font-mono text-[0.62rem] tracking-[0.06em] text-slate-500 mt-400 leading-relaxed">
              Acesso autenticado via Supabase. Use as credenciais do lojista cadastradas no painel.
            </p>
          </form>
        </div>
      </div>
    </div>
  );
}
