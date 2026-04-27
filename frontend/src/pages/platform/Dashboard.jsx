import React from "react";
import { Link, useNavigate } from "react-router-dom";
import { useApp } from "@/context/AppContext";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Plus, ArrowRight, Globe2, Crown, UserRound, ShieldCheck } from "lucide-react";
import { TEMPLATES } from "@/data/mockData";

const roleBadge = {
  admin: { label: "Admin", className: "bg-emerald-600 text-white", icon: Crown },
  sub_admin: { label: "Sub-admin", className: "bg-amber-500 text-white", icon: ShieldCheck },
  employee: { label: "Employee", className: "bg-neutral-700 text-white", icon: UserRound },
};

const Dashboard = () => {
  const { user, websites, enterWebsite } = useApp();
  const nav = useNavigate();

  const enter = (w) => {
    enterWebsite(w.website_id);
    if (w.role === "admin" || w.role === "sub_admin") nav(`/t/${w.website_id}/admin/overview`);
    else nav(`/t/${w.website_id}/app/workspace`);
  };

  return (
    <div data-testid="dashboard-page" className="py-14">
      <div className="mx-auto max-w-7xl px-6">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6">
          <div>
            <p className="text-sm font-semibold text-emerald-700 uppercase tracking-wide">Your Workspaces</p>
            <h1 className="mt-2 text-4xl md:text-5xl font-extrabold tracking-tight">Welcome back, {user?.name.split(" ")[0]}.</h1>
            <p className="mt-2 text-neutral-600">Enter any workspace below to manage it, or spin up a new website.</p>
          </div>
          <Button asChild data-testid="btn-new-website" size="lg" className="rounded-full bg-emerald-600 hover:bg-emerald-700 h-12 px-6">
            <Link to="/register"><Plus className="mr-1.5 h-4 w-4" /> New website</Link>
          </Button>
        </div>

        <div className="mt-10 grid md:grid-cols-2 lg:grid-cols-3 gap-5">
          {websites.map(w => {
            const t = TEMPLATES.find(x => x.id === w.template_id);
            const rb = roleBadge[w.role] || roleBadge.employee;
            const RIcon = rb.icon;
            return (
              <div key={w.website_id} data-testid={`website-card-${w.website_id}`} className="card-soft rounded-2xl overflow-hidden flex flex-col">
                <div className={`aspect-[16/9] bg-gradient-to-br ${t?.color || "from-emerald-100 to-green-50"} relative flex items-center justify-center`}>
                  <Badge className={`absolute top-3 left-3 ${rb.className} hover:${rb.className}`}><RIcon className="mr-1 h-3 w-3" /> {rb.label}</Badge>
                  <Badge variant="secondary" className="absolute top-3 right-3 bg-white/80 text-neutral-700">{w.status}</Badge>
                  <span className="text-6xl">{t?.emoji}</span>
                </div>
                <div className="p-5 flex-1 flex flex-col">
                  <h3 className="text-lg font-bold">{w.business_name}</h3>
                  <div className="mt-1 flex items-center gap-1.5 text-xs text-neutral-500">
                    <Globe2 className="h-3.5 w-3.5" /> {w.custom_domain || w.domain}
                  </div>
                  <div className="mt-3 flex items-center justify-between text-xs text-neutral-500">
                    <span>Last active: {w.last_active}</span>
                    <span className="capitalize">Plan: {w.plan}</span>
                  </div>
                  <Button data-testid={`btn-enter-${w.website_id}`} onClick={()=>enter(w)} className="mt-5 rounded-full bg-neutral-900 hover:bg-emerald-700 text-white h-11">
                    Enter workspace <ArrowRight className="ml-1.5 h-4 w-4" />
                  </Button>
                </div>
              </div>
            );
          })}
        </div>

        {websites.length === 0 && (
          <div className="mt-20 text-center">
            <h2 className="text-2xl font-bold">No websites yet</h2>
            <p className="mt-2 text-neutral-600">Create your first website to get started.</p>
            <Button asChild className="mt-6 rounded-full bg-emerald-600 hover:bg-emerald-700"><Link to="/register">Create website</Link></Button>
          </div>
        )}
      </div>
    </div>
  );
};

export default Dashboard;
