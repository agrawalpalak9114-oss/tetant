import React, { useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { useApp } from "@/context/AppContext";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Switch } from "@/components/ui/switch";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle, AlertDialogTrigger } from "@/components/ui/alert-dialog";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { PLANS, TEMPLATES } from "@/data/mockData";
import { toast } from "sonner";
import { Trash2, CreditCard, Bell, Building2 } from "lucide-react";

const Settings = () => {
  const { websiteId } = useParams();
  const { websites, updateWebsite } = useApp();
  const nav = useNavigate();
  const w = websites.find(x => x.website_id === websiteId);
  const [biz, setBiz] = useState({ name: w?.business_name, type: w?.business_type, phone: "" });
  const [notif, setNotif] = useState({ email: true, sms: false, weekly: true });
  const [plan, setPlan] = useState(w?.plan || "starter");
  const [tpl, setTpl] = useState(w?.template_id);

  const saveBiz = () => { updateWebsite(websiteId, { business_name: biz.name, business_type: biz.type }); toast.success("Business profile saved"); };
  const switchPlan = () => { updateWebsite(websiteId, { plan }); toast.success(`Plan updated to ${plan}`); };
  const switchTpl = () => { updateWebsite(websiteId, { template_id: tpl }); toast.success("Template switched"); };
  const danger = () => { toast.success("Tenant deleted (demo)"); nav("/dashboard"); };

  return (
    <div data-testid="admin-settings">
      <p className="text-sm font-semibold text-emerald-700 uppercase tracking-wide">Settings</p>
      <h1 className="mt-1 text-3xl md:text-4xl font-extrabold tracking-tight">Workspace settings</h1>

      <div className="mt-8 grid lg:grid-cols-2 gap-6">
        <Card className="rounded-2xl">
          <CardHeader><CardTitle className="flex items-center gap-2"><Building2 className="h-4 w-4" /> Business profile</CardTitle><CardDescription>Public info about your business.</CardDescription></CardHeader>
          <CardContent className="space-y-4">
            <div><Label>Name</Label><Input value={biz.name} onChange={e=>setBiz({...biz, name:e.target.value})} className="mt-1.5" data-testid="settings-biz-name" /></div>
            <div><Label>Business type</Label><Input value={biz.type} onChange={e=>setBiz({...biz, type:e.target.value})} className="mt-1.5" /></div>
            <div><Label>Phone</Label><Input value={biz.phone} onChange={e=>setBiz({...biz, phone:e.target.value})} className="mt-1.5" /></div>
            <Button onClick={saveBiz} className="bg-emerald-600 hover:bg-emerald-700 rounded-full" data-testid="settings-save-biz">Save profile</Button>
          </CardContent>
        </Card>

        <Card className="rounded-2xl">
          <CardHeader><CardTitle className="flex items-center gap-2"><CreditCard className="h-4 w-4" /> Plan & billing</CardTitle><CardDescription>Current plan: <Badge className="ml-1 capitalize">{w?.plan}</Badge></CardDescription></CardHeader>
          <CardContent className="space-y-4">
            <Select value={plan} onValueChange={setPlan}>
              <SelectTrigger data-testid="settings-plan"><SelectValue /></SelectTrigger>
              <SelectContent>{PLANS.map(p => <SelectItem key={p.id} value={p.id}>{p.name} — {p.priceLabel}</SelectItem>)}</SelectContent>
            </Select>
            <Button onClick={switchPlan} className="bg-emerald-600 hover:bg-emerald-700 rounded-full" data-testid="settings-switch-plan">Update plan</Button>
          </CardContent>
        </Card>

        <Card className="rounded-2xl">
          <CardHeader><CardTitle>Switch template</CardTitle><CardDescription>Changing template keeps your content.</CardDescription></CardHeader>
          <CardContent className="space-y-4">
            <Select value={tpl} onValueChange={setTpl}>
              <SelectTrigger data-testid="settings-template"><SelectValue /></SelectTrigger>
              <SelectContent>{TEMPLATES.map(t => <SelectItem key={t.id} value={t.id}>{t.emoji}  {t.name}</SelectItem>)}</SelectContent>
            </Select>
            <Button onClick={switchTpl} variant="outline" className="rounded-full" data-testid="settings-switch-template">Switch</Button>
          </CardContent>
        </Card>

        <Card className="rounded-2xl">
          <CardHeader><CardTitle className="flex items-center gap-2"><Bell className="h-4 w-4" /> Notifications</CardTitle></CardHeader>
          <CardContent className="space-y-4">
            {[
              { k:"email", label:"Email alerts" },
              { k:"sms", label:"SMS alerts" },
              { k:"weekly", label:"Weekly summary" },
            ].map(x => (
              <div key={x.k} className="flex items-center justify-between">
                <span className="text-sm">{x.label}</span>
                <Switch checked={notif[x.k]} onCheckedChange={v=>setNotif({...notif, [x.k]: v})} data-testid={`notif-${x.k}`} />
              </div>
            ))}
          </CardContent>
        </Card>

        <Card className="rounded-2xl border-red-200 bg-red-50/40 lg:col-span-2">
          <CardHeader><CardTitle className="text-red-700">Danger zone</CardTitle><CardDescription className="text-red-600/80">Deleting this tenant cannot be undone.</CardDescription></CardHeader>
          <CardContent>
            <AlertDialog>
              <AlertDialogTrigger asChild>
                <Button variant="destructive" className="rounded-full" data-testid="btn-delete-tenant"><Trash2 className="mr-1.5 h-4 w-4" /> Delete tenant</Button>
              </AlertDialogTrigger>
              <AlertDialogContent>
                <AlertDialogHeader>
                  <AlertDialogTitle>Delete {w?.business_name}?</AlertDialogTitle>
                  <AlertDialogDescription>This will permanently remove the website, team, and all content.</AlertDialogDescription>
                </AlertDialogHeader>
                <AlertDialogFooter>
                  <AlertDialogCancel>Cancel</AlertDialogCancel>
                  <AlertDialogAction onClick={danger} className="bg-red-600 hover:bg-red-700" data-testid="btn-confirm-delete">Yes, delete</AlertDialogAction>
                </AlertDialogFooter>
              </AlertDialogContent>
            </AlertDialog>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default Settings;
