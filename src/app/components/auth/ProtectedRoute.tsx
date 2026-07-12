import { Navigate } from "react-router";
import { useAuth } from "../../context/AuthContext";

export function ProtectedRoute({ children }: { children: React.ReactNode }) {
  const { session, loading } = useAuth();

  if (loading) {
    return (
      <div className="min-h-screen bg-ink-900 text-white flex items-center justify-center">
        <p className="font-mono uppercase text-[0.72rem] tracking-[0.12em] text-slate-400">
          Verificando sessão…
        </p>
      </div>
    );
  }

  if (!session) return <Navigate to="/admin" replace />;
  return <>{children}</>;
}
