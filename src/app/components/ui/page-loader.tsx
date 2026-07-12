export function PageLoader({ label = "Carregando acervo…" }: { label?: string }) {
  return (
    <div className="flex items-center justify-center py-900">
      <p className="font-mono uppercase text-[0.72rem] tracking-[0.12em] text-slate-500">
        {label}
      </p>
    </div>
  );
}
