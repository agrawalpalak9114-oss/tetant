import React, { useState } from "react";
import { useParams } from "react-router-dom";
import { useApp } from "@/context/AppContext";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { Badge } from "@/components/ui/badge";
import { toast } from "sonner";

const Profile = () => {
  const { websiteId } = useParams();
  const { user, websites } = useApp();
  const w = websites.find(x => x.website_id === websiteId);
  const [me, setMe] = useState({ name: user?.name, email: user?.email, phone: user?.phone });
  const [prefs, setPrefs] = useState({ emailNotif: true, mentions: true, digest: false });

  const save = () => toast.success("Profile updated");

  return (
    <div data-testid="app-profile">
      <p className="text-sm font-semibold text-emerald-700 uppercase tracking-wide">Profile</p>
      <h1 className="mt-1 text-3xl md:text-4xl font-extrabold tracking-tight">Your profile</h1>

      <div className="mt-8 grid lg:grid-cols-3 gap-6">
        <div className="card-soft rounded-2xl p-6 text-center">
          <Avatar className="h-20 w-20 mx-auto"><AvatarFallback className="bg-emerald-600 text-white text-2xl">{user?.avatar}</AvatarFallback></Avatar>
          <h2 className="mt-4 font-bold">{user?.name}</h2>
          <p className="text-sm text-neutral-500">{user?.email}</p>
          <Badge className="mt-3 bg-neutral-900 text-white capitalize">{w?.role?.replace("_"," ")}</Badge>
          <p className="mt-4 text-xs text-neutral-500">Employee ID: <b>{w?.employee_id}</b></p>
          <p className="text-xs text-neutral-500">at {w?.business_name}</p>
        </div>

        <div className="card-soft rounded-2xl p-6 lg:col-span-2 space-y-5">
          <h2 className="font-bold">Personal info</h2>
          <div className="grid md:grid-cols-2 gap-4">
            <div><Label>Name</Label><Input data-testid="profile-name" value={me.name} onChange={e=>setMe({...me, name:e.target.value})} className="mt-1.5" /></div>
            <div><Label>Email</Label><Input data-testid="profile-email" type="email" value={me.email} onChange={e=>setMe({...me, email:e.target.value})} className="mt-1.5" /></div>
            <div className="md:col-span-2"><Label>Phone</Label><Input data-testid="profile-phone" value={me.phone} onChange={e=>setMe({...me, phone:e.target.value})} className="mt-1.5" /></div>
          </div>
          <div className="border-t border-neutral-100 pt-5">
            <h3 className="font-semibold">Notifications</h3>
            <div className="mt-3 space-y-3">
              {[
                {k:"emailNotif", label:"Email notifications"},
                {k:"mentions", label:"Notify on @mentions"},
                {k:"digest", label:"Weekly digest"},
              ].map(x => (
                <div key={x.k} className="flex items-center justify-between">
                  <span className="text-sm">{x.label}</span>
                  <Switch checked={prefs[x.k]} onCheckedChange={v=>setPrefs({...prefs, [x.k]:v})} data-testid={`pref-${x.k}`} />
                </div>
              ))}
            </div>
          </div>
          <Button onClick={save} className="bg-emerald-600 hover:bg-emerald-700 rounded-full" data-testid="profile-save">Save changes</Button>
        </div>
      </div>
    </div>
  );
};

export default Profile;
