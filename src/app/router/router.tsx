import { ToolsPage } from "@/pages/tools/ToolsPage";
import { useAuth } from "@/context/auth/useAuth";
import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";

function HomeRedirect() {
  const { isAuthenticated } = useAuth();

  if (isAuthenticated) {
    return <Navigate to="/dashboard" replace />;
  }

  return <Navigate to="/login" replace />;
}

function ProtectedToolsRoute() {
  const { isAuthenticated } = useAuth();

  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  return <ToolsPage />;
}

export function AppRouter() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<HomeRedirect />} />
        <Route path="/login" element={<ToolsPage />} />
        <Route path="/dashboard/:form" element={<ProtectedToolsRoute />} />
        <Route path="/dashboard" element={<ProtectedToolsRoute />} />
        <Route path="/tools/:tool/:form" element={<ProtectedToolsRoute />} />
        <Route path="/tools/:tool" element={<ProtectedToolsRoute />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  );
}
