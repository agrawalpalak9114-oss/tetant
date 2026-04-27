import React, { useState } from "react";
import { ALL_TENANTS } from "@/data/mockData";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { ShieldCheck, DollarSign, Building2, TrendingUp, Search, Pause, Play, Ban } from "lucide-react";
import { toast } from "sonner";

const Stat = ({ icon: Icon, label, value, sub }) => (
  <div className="card-soft rounded-2xl p-5">
    <div className="flex items-center justify-between">
      <div className="h-10 w-10 rounded-xl bg-emerald-50 text-emerald-700 grid place-items-center">
        <Icon className="h-5 w-5" />
      </div>
      <span className="text-xs text-neutral-500">{sub}</span>
    </div>
    <div className="mt-4 text-3xl font-extrabold">{value}</div>
    <div className="text-sm text-neutral-500">{label}</div>
  </div>
);

const SuperAdmin = () => {
  const [tenants, setTenants] = useState(ALL_TENANTS);
  const [q, setQ] = useState("");
  const filtered = tenants.filter(t => t.business_name.toLowerCase().includes(q.toLowerCase()));

  const toggle = (id) => {
    setTenants(prev => prev.map(t => t.tenant_id===id ? { ...t, status: t.status==="active"?"suspended":"active" } : t));
    toast.success("Tenant status updated");
  };

  const totalMRR = tenants.reduce((s,t)=>s+t.mrr, 0);

  return (
    <div data-testid="super-admin-page" className="py-12">
      <div className="mx-auto max-w-7xl px-6">
        <div className="flex items-center gap-3">
          <div className="h-11 w-11 rounded-xl bg-neutral-900 text-emerald-400 grid place-items-center"><ShieldCheck className="h-5 w-5" /></div>
          <div>
            <h1 className="text-3xl font-extrabold tracking-tight">Super Admin</h1>
            <p className="text-sm text-neutral-600">Manage all tenants, plans and billing across MyPlatform.</p>
          </div>
        </div>

        <div className="mt-8 grid md:grid-cols-4 gap-4">
          <Stat icon={Building2} label="Total tenants" value={tenants.length} sub="All time" />
          <Stat icon={TrendingUp} label="Active" value={tenants.filter(t=>t.status==="active").length} sub="This month" />
          <Stat icon={DollarSign} label="MRR" value={`$${totalMRR}`} sub="Monthly" />
          <Stat icon={Ban} label="Suspended" value={tenants.filter(t=>t.status==="suspended").length} sub="Requires review" />
        </div>

        <div className="mt-10 card-soft rounded-2xl p-6">
          <div className="flex items-center justify-between gap-4 flex-wrap">
            <h2 className="text-lg font-bold">All tenants</h2>
            <div className="relative w-full md:w-72">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-neutral-400" />
              <Input data-testid="super-admin-search" value={q} onChange={e=>setQ(e.target.value)} placeholder="Search tenants…" className="pl-9 h-10" />
            </div>
          </div>
          <div className="mt-4 overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Business</TableHead>
                  <TableHead>Type</TableHead>
                  <TableHead>Plan</TableHead>
                  <TableHead>MRR</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead>Created</TableHead>
                  <TableHead className="text-right">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filtered.map(t => (
                  <TableRow key={t.tenant_id} data-testid={`tenant-row-${t.tenant_id}`}>
                    <TableCell className="font-semibold">{t.business_name}</TableCell>
                    <TableCell className="capitalize text-neutral-600">{t.business_type}</TableCell>
                    <TableCell><Badge variant="secondary" className="capitalize">{t.plan}</Badge></TableCell>
                    <TableCell>${t.mrr}</TableCell>
                    <TableCell>
                      <Badge className={t.status==="active" ? "bg-emerald-100 text-emerald-700 hover:bg-emerald-100" : "bg-red-100 text-red-700 hover:bg-red-100"}>{t.status}</Badge>
                    </TableCell>
                    <TableCell className="text-neutral-500 text-sm">{t.created}</TableCell>
                    <TableCell className="text-right">
                      <Button size="sm" variant="outline" data-testid={`toggle-${t.tenant_id}`} onClick={()=>toggle(t.tenant_id)}>
                        {t.status==="active" ? <><Pause className="h-3.5 w-3.5 mr-1" /> Suspend</> : <><Play className="h-3.5 w-3.5 mr-1" /> Reactivate</>}
                      </Button>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SuperAdmin;
