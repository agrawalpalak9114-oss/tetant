import React, { useState } from "react";
import { useParams } from "react-router-dom";
import { useApp } from "@/context/AppContext";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter, DialogTrigger } from "@/components/ui/dialog";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import { UserPlus, MoreVertical, Trash2, Crown, ShieldCheck, UserRound } from "lucide-react";
import { toast } from "sonner";

const roleIcon = { admin: Crown, sub_admin: ShieldCheck, employee: UserRound };
const roleColor = { admin: "bg-emerald-600 text-white", sub_admin: "bg-amber-500 text-white", employee: "bg-neutral-700 text-white" };

const Team = () => {
  const { websiteId } = useParams();
  const { team, addTeamMember, updateTeamMember, removeTeamMember } = useApp();
  const members = team[websiteId] || [];
  const [open, setOpen] = useState(false);
  const [form, setForm] = useState({ name: "", email: "", role: "employee", employee_id: "" });

  const submit = () => {
    if (!form.name.trim() || !form.email.trim()) { toast.error("Name and email required"); return; }
    addTeamMember(websiteId, form);
    toast.success(`${form.name} invited (OTP sent)`);
    setForm({ name: "", email: "", role: "employee", employee_id: "" });
    setOpen(false);
  };

  return (
    <div data-testid="admin-team">
      <div className="flex items-start justify-between gap-4 flex-wrap">
        <div>
          <p className="text-sm font-semibold text-emerald-700 uppercase tracking-wide">Team</p>
          <h1 className="mt-1 text-3xl md:text-4xl font-extrabold tracking-tight">Your team</h1>
          <p className="mt-1 text-neutral-600">Invite teammates, create sub-admins and manage roles.</p>
        </div>
        <Dialog open={open} onOpenChange={setOpen}>
          <DialogTrigger asChild>
            <Button className="rounded-full bg-emerald-600 hover:bg-emerald-700 h-11 px-5" data-testid="btn-invite">
              <UserPlus className="mr-1.5 h-4 w-4" /> Invite member
            </Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader><DialogTitle>Invite a teammate</DialogTitle></DialogHeader>
            <div className="space-y-4">
              <div><Label>Full name</Label><Input data-testid="invite-name" value={form.name} onChange={e=>setForm({...form, name:e.target.value})} className="mt-1.5" /></div>
              <div><Label>Email</Label><Input data-testid="invite-email" type="email" value={form.email} onChange={e=>setForm({...form, email:e.target.value})} className="mt-1.5" /></div>
              <div><Label>Employee ID</Label><Input data-testid="invite-empid" value={form.employee_id} onChange={e=>setForm({...form, employee_id:e.target.value})} placeholder="EMP-0XX" className="mt-1.5" /></div>
              <div>
                <Label>Role</Label>
                <Select value={form.role} onValueChange={v=>setForm({...form, role:v})}>
                  <SelectTrigger data-testid="invite-role" className="mt-1.5"><SelectValue /></SelectTrigger>
                  <SelectContent>
                    <SelectItem value="employee">Employee</SelectItem>
                    <SelectItem value="sub_admin">Sub-admin</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
            <DialogFooter>
              <Button variant="outline" onClick={()=>setOpen(false)}>Cancel</Button>
              <Button onClick={submit} data-testid="btn-invite-submit" className="bg-emerald-600 hover:bg-emerald-700">Send invite</Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </div>

      <div className="mt-8 card-soft rounded-2xl overflow-hidden">
        <div className="divide-y divide-neutral-100">
          {members.map(m => {
            const Icon = roleIcon[m.role] || UserRound;
            return (
              <div key={m.user_id} data-testid={`member-${m.user_id}`} className="flex items-center gap-4 p-5 hover:bg-neutral-50">
                <Avatar className="h-10 w-10"><AvatarFallback className="bg-emerald-600 text-white">{m.name.split(" ").map(s=>s[0]).join("").slice(0,2)}</AvatarFallback></Avatar>
                <div className="flex-1 min-w-0">
                  <p className="font-semibold truncate">{m.name}</p>
                  <p className="text-sm text-neutral-500 truncate">{m.email} · {m.employee_id}</p>
                </div>
                <Badge className={`${roleColor[m.role]} hover:${roleColor[m.role]} capitalize`}><Icon className="mr-1 h-3 w-3" /> {m.role.replace("_"," ")}</Badge>
                <Badge variant="secondary" className={m.status==="active" ? "bg-emerald-50 text-emerald-700" : "bg-amber-50 text-amber-700"}>{m.status}</Badge>
                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <Button variant="ghost" size="icon" data-testid={`menu-${m.user_id}`}><MoreVertical className="h-4 w-4" /></Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent align="end">
                    {m.role !== "admin" && <DropdownMenuItem onClick={()=>{ updateTeamMember(websiteId, m.user_id, { role: m.role==="employee"?"sub_admin":"employee"}); toast.success("Role updated"); }}>Toggle role</DropdownMenuItem>}
                    <DropdownMenuItem onClick={()=>{ updateTeamMember(websiteId, m.user_id, { status: m.status==="active"?"revoked":"active"}); toast.success("Access updated"); }}>{m.status==="active"?"Revoke access":"Reactivate"}</DropdownMenuItem>
                    {m.role !== "admin" && <DropdownMenuItem className="text-red-600" onClick={()=>{ removeTeamMember(websiteId, m.user_id); toast.success("Member removed"); }}><Trash2 className="mr-2 h-3.5 w-3.5" /> Remove</DropdownMenuItem>}
                  </DropdownMenuContent>
                </DropdownMenu>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default Team;
