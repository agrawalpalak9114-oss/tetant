import React from "react";
import { useParams } from "react-router-dom";
import { useApp } from "@/context/AppContext";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Calendar, Bell, CheckCircle2, Clock3, FileText } from "lucide-react";

const Workspace = () => {
  const { websiteId } = useParams();
  const { websites, user } = useApp();
  const w = websites.find(x => x.website_id === websiteId);

  const tasks = [
    { id:1, label:"Review admissions hero copy", due:"Today", done:false },
    { id:2, label:"Upload spring event photos", due:"Tomorrow", done:false },
    { id:3, label:"Publish weekly newsletter", due:"Fri", done:true },
  ];
  const schedule = [
    { time:"10:00", label:"Team standup" },
    { time:"14:00", label:"Content review with Liam" },
    { time:"16:30", label:"Parent enquiry follow-ups" },
  ];
  const announcements = [
    { title:"New admissions form is live", body:"Please test and report any issues to Liam.", tag:"Product" },
    { title:"Office closed Monday", body:"Public holiday — no classes scheduled.", tag:"HR" },
  ];

  return (
    <div data-testid="app-workspace">
      <p className="text-sm font-semibold text-emerald-700 uppercase tracking-wide">Workspace</p>
      <h1 className="mt-1 text-3xl md:text-4xl font-extrabold tracking-tight">Hi {user?.name.split(" ")[0]} 👋</h1>
      <p className="mt-1 text-neutral-600">Here's what's happening at {w?.business_name} today.</p>

      <div className="mt-8 grid lg:grid-cols-3 gap-5">
        <div className="card-soft rounded-2xl p-6 lg:col-span-2">
          <div className="flex items-center justify-between mb-4">
            <h2 className="font-bold flex items-center gap-2"><CheckCircle2 className="h-4 w-4 text-emerald-600" /> Your tasks</h2>
            <Button variant="ghost" size="sm" className="text-emerald-700">View all</Button>
          </div>
          <ul className="space-y-2">
            {tasks.map(t=>(
              <li key={t.id} data-testid={`task-${t.id}`} className={`flex items-center gap-3 rounded-lg px-4 py-3 border ${t.done?"bg-emerald-50 border-emerald-100 line-through text-neutral-500":"bg-white border-neutral-200"}`}>
                <input type="checkbox" defaultChecked={t.done} className="h-4 w-4 accent-emerald-600" />
                <span className="flex-1">{t.label}</span>
                <Badge variant="secondary" className="bg-neutral-100"><Clock3 className="h-3 w-3 mr-1" /> {t.due}</Badge>
              </li>
            ))}
          </ul>
        </div>

        <div className="card-soft rounded-2xl p-6">
          <h2 className="font-bold flex items-center gap-2"><Calendar className="h-4 w-4 text-emerald-600" /> Today's schedule</h2>
          <ul className="mt-4 space-y-3">
            {schedule.map((s,i)=>(
              <li key={i} className="flex gap-3">
                <span className="font-mono text-xs text-neutral-500 w-12 pt-0.5">{s.time}</span>
                <div className="flex-1 rounded-lg bg-emerald-50/60 border border-emerald-100 px-3 py-2 text-sm">{s.label}</div>
              </li>
            ))}
          </ul>
        </div>

        <div className="card-soft rounded-2xl p-6 lg:col-span-3">
          <h2 className="font-bold flex items-center gap-2"><Bell className="h-4 w-4 text-emerald-600" /> Announcements</h2>
          <div className="mt-4 grid md:grid-cols-2 gap-4">
            {announcements.map((a,i)=>(
              <div key={i} className="rounded-xl border border-neutral-200 p-5">
                <Badge variant="secondary" className="bg-emerald-50 text-emerald-700">{a.tag}</Badge>
                <h3 className="mt-3 font-semibold">{a.title}</h3>
                <p className="mt-1 text-sm text-neutral-600">{a.body}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Workspace;
