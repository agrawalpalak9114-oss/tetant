import React from "react";
import { NavLink, Outlet, Link, useParams } from "react-router-dom";
import { useApp } from "@/context/AppContext";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { LayoutGrid, Users, Wand2, MessagesSquare, Settings, ArrowLeft, Globe2, ExternalLink } from "lucide-react";
import { Brand } from "@/components/Brand";

const nav = [
  { to: "overview", label: "Overview", icon: LayoutGrid },
  { to: "team", label: "Team", icon: Users },
  { to: "website", label: "Website", icon: Wand2 },
  { to: "chat", label: "Chat", icon: MessagesSquare },
  { to: "settings", label: "Settings", icon: Settings },
];

const TenantAdminLayout = () => {
  const { websiteId } = useParams();
  const { websites, user } = useApp();
  const w = websites.find(x => x.website_id === websiteId);
  if (!w) return null;

  return (
    <div className="min-h-screen flex bg-neutral-50">
      <aside className="hidden md:flex w-64 flex-col border-r border-neutral-200 bg-white">
        <div className="px-5 h-16 flex items-center justify-between border-b border-neutral-200">
          <Brand />
          <Badge variant="secondary" className="bg-emerald-50 text-emerald-700 border border-emerald-100">Admin</Badge>
        </div>
        <div className="px-5 py-5">
          <Link to="/dashboard" data-testid="back-to-dashboard" className="inline-flex items-center gap-1.5 text-xs text-neutral-500 hover:text-emerald-700 mb-4">
            <ArrowLeft className="h-3.5 w-3.5" /> All websites
          </Link>
          <div className="rounded-xl border border-neutral-200 bg-gradient-to-br from-emerald-50 to-white p-4">
            <div className="flex items-center gap-3">
              <div className="h-10 w-10 rounded-lg bg-emerald-600 text-white grid place-items-center font-bold">{w.config.logo}</div>
              <div className="min-w-0">
                <p className="truncate text-sm font-semibold text-neutral-900">{w.business_name}</p>
                <p className="truncate text-xs text-neutral-500">{w.domain}</p>
              </div>
            </div>
            <a href={`https://${w.domain}`} target="_blank" rel="noreferrer" className="mt-3 inline-flex items-center gap-1 text-xs text-emerald-700 hover:underline">
              View site <ExternalLink className="h-3 w-3" />
            </a>
          </div>
        </div>
        <nav className="flex-1 px-3 pb-6 space-y-1">
          {nav.map(i => (
            <NavLink key={i.to} to={i.to} data-testid={`sidenav-${i.to}`}
              className={({ isActive }) => `group flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-colors ${isActive ? "bg-emerald-600 text-white shadow-sm" : "text-neutral-600 hover:bg-emerald-50 hover:text-emerald-700"}`}>
              <i.icon className="h-4 w-4" />
              {i.label}
            </NavLink>
          ))}
        </nav>
        <div className="border-t border-neutral-200 p-4 flex items-center gap-3">
          <Avatar className="h-9 w-9"><AvatarFallback className="bg-neutral-900 text-white text-xs">{user?.avatar}</AvatarFallback></Avatar>
          <div className="min-w-0">
            <p className="text-sm font-medium truncate">{user?.name}</p>
            <p className="text-xs text-neutral-500 truncate">{w.role}</p>
          </div>
        </div>
      </aside>

      <main className="flex-1 min-w-0">
        <div className="md:hidden border-b border-neutral-200 bg-white h-14 px-4 flex items-center gap-3">
          <Brand compact />
          <span className="text-sm font-semibold truncate">{w.business_name}</span>
        </div>
        <div className="p-6 md:p-10"><Outlet /></div>
      </main>
    </div>
  );
};

export default TenantAdminLayout;
