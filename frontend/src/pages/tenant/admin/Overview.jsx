import React from "react";
import { useApp } from "@/context/AppContext";
import { useParams } from "react-router-dom";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Eye, Users, MessageSquare, TrendingUp, Globe2, CheckCircle2, Clock } from "lucide-react";

const Stat = ({ icon: Icon, label, value, delta, color = "emerald" }) => (
  <div className="card-soft rounded-2xl p-5">
    <div className="flex items-center justify-between">
      <div className={`h-10 w-10 rounded-xl bg-${color}-50 text-${color}-700 grid place-items-center`}>
        <Icon className="h-5 w-5" />
      </div>
      {delta && <span className="text-xs font-semibold text-emerald-700">{delta}</span>}
    </div>
    <div className="mt-4 text-3xl font-extrabold">{value}</div>
    <div className="text-sm text-neutral-500">{label}</div>
  </div>
);

const Overview = () => {
  const { websiteId } = useParams();
  const { websites, team, messages } = useApp();
  const w = websites.find(x => x.website_id === websiteId);
  const members = team[websiteId] || [];
  const msgs = messages[websiteId] || [];

  const activity = [
    { who: "Liam Parker", action: "edited", what: "Admissions hero section", when: "15m ago" },
    { who: "Sana Iqbal", action: "uploaded", what: "Gallery-2026-sports.zip", when: "2h ago" },
    { who: "System", action: "published", what: "Website deployed", when: "yesterday" },
  ];

  return (
    <div data-testid="admin-overview">
      <div className="flex items-start justify-between gap-4 flex-wrap">
        <div>
          <p className="text-sm font-semibold text-emerald-700 uppercase tracking-wide">Overview</p>
          <h1 className="mt-1 text-3xl md:text-4xl font-extrabold tracking-tight">{w?.business_name}</h1>
          <div className="mt-1 flex items-center gap-2 text-sm text-neutral-500">
            <Globe2 className="h-4 w-4" /> {w?.custom_domain || w?.domain}
            <Badge className="bg-emerald-100 text-emerald-700 hover:bg-emerald-100 capitalize">{w?.status}</Badge>
          </div>
        </div>
        <Button variant="outline" className="rounded-full" data-testid="view-live-site"><Eye className="mr-1.5 h-4 w-4" /> View live site</Button>
      </div>

      <div className="mt-8 grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <Stat icon={TrendingUp} label="Visitors this week" value="2,418" delta="+12.4%" />
        <Stat icon={Users} label="Team members" value={members.length} delta={`${members.filter(m=>m.status==="active").length} active`} />
        <Stat icon={MessageSquare} label="Messages" value={msgs.length} delta="Live" />
        <Stat icon={CheckCircle2} label="Pages published" value="8" delta="+2 this month" />
      </div>

      <div className="mt-10 grid lg:grid-cols-3 gap-5">
        <div className="lg:col-span-2 card-soft rounded-2xl p-6">
          <div className="flex items-center justify-between mb-5">
            <h2 className="text-lg font-bold">Recent activity</h2>
            <span className="text-xs text-neutral-500">Last 24 hours</span>
          </div>
          <ul className="space-y-4">
            {activity.map((a,i)=>(
              <li key={i} className="flex items-start gap-3">
                <Avatar className="h-8 w-8"><AvatarFallback className="bg-emerald-600 text-white text-xs">{a.who.split(" ").map(s=>s[0]).join("")}</AvatarFallback></Avatar>
                <div className="flex-1">
                  <p className="text-sm"><b>{a.who}</b> <span className="text-neutral-500">{a.action}</span> {a.what}</p>
                  <p className="text-xs text-neutral-400 flex items-center gap-1 mt-0.5"><Clock className="h-3 w-3" /> {a.when}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
        <div className="card-soft rounded-2xl p-6">
          <h2 className="text-lg font-bold">Quick actions</h2>
          <div className="mt-4 space-y-2">
            <Button asChild variant="outline" className="w-full justify-start rounded-lg" data-testid="qa-edit-site"><a href="website">✏️  Edit website content</a></Button>
            <Button asChild variant="outline" className="w-full justify-start rounded-lg" data-testid="qa-invite"><a href="team">➕  Invite a teammate</a></Button>
            <Button asChild variant="outline" className="w-full justify-start rounded-lg" data-testid="qa-chat"><a href="chat">💬  Open chat room</a></Button>
            <Button asChild variant="outline" className="w-full justify-start rounded-lg" data-testid="qa-settings"><a href="settings">⚙️  Business settings</a></Button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Overview;
