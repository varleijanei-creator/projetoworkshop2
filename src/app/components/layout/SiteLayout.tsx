import { Outlet } from "react-router";
import { Header } from "./Header";
import { Footer } from "./Footer";

export function SiteLayout() {
  return (
    <div className="min-h-screen flex flex-col bg-paper-50 text-ink-900">
      <Header />
      <main className="flex-1 pt-[64px]">
        <Outlet />
      </main>
      <Footer />
    </div>
  );
}
