import React from "react";
import "@/App.css";
import { BrowserRouter, Routes, Route, Navigate, useParams } from "react-router-dom";
import { Toaster } from "sonner";
import { AppProvider, useApp } from "@/context/AppContext";

import PlatformLayout from "@/components/layouts/PlatformLayout";
import TenantAdminLayout from "@/components/layouts/TenantAdminLayout";
import TenantAppLayout from "@/components/layouts/TenantAppLayout";

import Home from "@/pages/platform/Home";
import Templates from "@/pages/platform/Templates";
import Pricing from "@/pages/platform/Pricing";
import Register from "@/pages/platform/Register";
import Login from "@/pages/platform/Login";
import Dashboard from "@/pages/platform/Dashboard";
import SuperAdmin from "@/pages/platform/SuperAdmin";
import DownloadPage from "@/pages/platform/Download";
import CodePage from "@/pages/platform/Code";

import AdminOverview from "@/pages/tenant/admin/Overview";
import AdminTeam from "@/pages/tenant/admin/Team";
import AdminWebsite from "@/pages/tenant/admin/WebsiteBuilder";
import AdminChat from "@/pages/tenant/admin/Chat";
import AdminSettings from "@/pages/tenant/admin/Settings";

import AppWorkspace from "@/pages/tenant/app/Workspace";
import AppContent from "@/pages/tenant/app/Content";
import AppChat from "@/pages/tenant/app/Chat";
import AppProfile from "@/pages/tenant/app/Profile";

const RequireAuth = ({ children }) => {
  const { user } = useApp();
  if (!user) return <Navigate to="/login" replace />;
  return children;
};

const ScopeGate = ({ children, needAdmin = false }) => {
  const { websiteId } = useParams();
  const { user, websites, enterWebsite, scoped } = useApp();
  if (!user) return <Navigate to="/login" replace />;
  const w = websites.find(x => x.website_id === websiteId);
  if (!w) return <Navigate to="/dashboard" replace />;
  // auto-scope
  if (!scoped || scoped.website_id !== websiteId) enterWebsite(websiteId);
  if (needAdmin && !(w.role === "admin" || w.role === "sub_admin")) {
    return <Navigate to={`/t/${websiteId}/app/workspace`} replace />;
  }
  return children;
};

function App() {
  return (
    <div className="App" data-testid="app-root">
      <AppProvider>
        <BrowserRouter>
          <Toaster position="top-right" richColors />
          <Routes>
            {/* Platform shell */}
            <Route element={<PlatformLayout />}>
              <Route path="/" element={<Home />} />
              <Route path="/templates" element={<Templates />} />
              <Route path="/pricing" element={<Pricing />} />
              <Route path="/register" element={<Register />} />
              <Route path="/login" element={<Login />} />
              <Route path="/dashboard" element={<RequireAuth><Dashboard /></RequireAuth>} />
              <Route path="/super-admin" element={<RequireAuth><SuperAdmin /></RequireAuth>} />
              <Route path="/download" element={<DownloadPage />} />
            </Route>

            {/* Code browser (no layout — full screen) */}
            <Route path="/code" element={<CodePage />} />

            {/* Tenant admin */}
            <Route path="/t/:websiteId/admin" element={<ScopeGate needAdmin><TenantAdminLayout /></ScopeGate>}>
              <Route index element={<Navigate to="overview" replace />} />
              <Route path="overview" element={<AdminOverview />} />
              <Route path="team" element={<AdminTeam />} />
              <Route path="website" element={<AdminWebsite />} />
              <Route path="chat" element={<AdminChat />} />
              <Route path="settings" element={<AdminSettings />} />
            </Route>

            {/* Tenant app (employee) */}
            <Route path="/t/:websiteId/app" element={<ScopeGate><TenantAppLayout /></ScopeGate>}>
              <Route index element={<Navigate to="workspace" replace />} />
              <Route path="workspace" element={<AppWorkspace />} />
              <Route path="content" element={<AppContent />} />
              <Route path="chat" element={<AppChat />} />
              <Route path="profile" element={<AppProfile />} />
            </Route>

            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </BrowserRouter>
      </AppProvider>
    </div>
  );
}

export default App;
