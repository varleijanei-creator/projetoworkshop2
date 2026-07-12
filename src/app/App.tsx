import { BrowserRouter, Routes, Route } from "react-router";
import { Toaster } from "./components/ui/sonner";
import { SiteLayout } from "./components/layout/SiteLayout";
import { HomePage } from "./components/pages/HomePage";
import { CatalogPage } from "./components/pages/CatalogPage";
import { DealerAdminPage } from "./components/pages/DealerAdminPage";
import { AdminLoginPage } from "./components/pages/AdminLoginPage";
import { AuthProvider } from "./context/AuthContext";
import { ProtectedRoute } from "./components/auth/ProtectedRoute";

export default function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Routes>
          <Route element={<SiteLayout />}>
            <Route path="/" element={<HomePage />} />
            <Route path="/colecao" element={<CatalogPage />} />
          </Route>
          <Route path="/admin" element={<AdminLoginPage />} />
          <Route
            path="/painel"
            element={
              <ProtectedRoute>
                <DealerAdminPage />
              </ProtectedRoute>
            }
          />
        </Routes>
        <Toaster position="bottom-right" />
      </BrowserRouter>
    </AuthProvider>
  );
}
