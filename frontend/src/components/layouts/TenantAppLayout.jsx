import React from "react";
import { NavLink, Outlet, Link, useParams } from "react-router-dom";
import { useApp } from "@/context/AppContext";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Home, FileText, MessagesSquare, UserRound, ArrowLeft } from "lucide-react";
import { Brand } from "@/components/Brand";

const nav = [
  { to: "workspace", label: "Workspace", icon: Home },
  { to: "content", label: "Content", icon: FileText },
  { to: "chat", label: "Chat", icon: MessagesSquare },
  { to: "profile", label: "Profile", icon: UserRound },
];

const TenantAppLayout = () => {
  const { websiteId } = useParams();
  const { websites, user } = useApp();
  const w = websites.find(x => x.website_id === websiteId);
  if (!w) return null;

  return (
    <div className="min-h-screen flex bg-neutral-50">
      <aside className="hidden md:flex w-60 flex-col border-r border-neutral-200 bg-white">
        <div className="px-5 h-16 flex items-center justify-between border-b border-neutral-200">
          <Brand />
          <Badge className="bg-neutral-900 text-white">Employee</Badge>
        </div>
        <div className="px-5 py-5">
          <Link to="/dashboard" data-testid="back-to-dashboard-app" className="inline-flex items-center gap-1.5 text-xs text-neutral-500 hover:text-emerald-700 mb-3"><ArrowLeft className="h-3.5 w-3.5" /> Switch workspace</Link>
          <div className="rounded-lg border border-neutral-200 p-3">
            <p className="text-xs text-neutral-500">Working at</p>
            <p className="text-sm font-semibold truncate">{w.business_name}</p>
            <p className="text-xs text-neutral-500 truncate">ID: {w.employee_id}</p>
          </div>
        </div>
        <nav className="flex-1 px-3 pb-6 space-y-1">
          {nav.map(i => (
            <NavLink key={i.to} to={i.to} data-testid={`appnav-${i.to}`}
              className={({ isActive }) => `flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-colors ${isActive ? "bg-neutral-900 text-white" : "text-neutral-600 hover:bg-neutral-100"}`}>
              <i.icon className="h-4 w-4" />
              {i.label}
            </NavLink>
          ))}
        </nav>
        <div className="border-t border-neutral-200 p-4 flex items-center gap-3">
          <Avatar className="h-9 w-9"><AvatarFallback className="bg-emerald-600 text-white text-xs">{user?.avatar}</AvatarFallback></Avatar>
          <div className="min-w-0">
            <p className="text-sm font-medium truncate">{user?.name}</p>
            <p className="text-xs text-neutral-500 truncate">{w.role}</p>
          </div>
        </div>
      </aside>
      <main className="flex-1 min-w-0 p-6 md:p-10"><Outlet /></main>
    </div>
  );
};

export default TenantAppLayout;
