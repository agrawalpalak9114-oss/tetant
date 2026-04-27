import React, { useState } from "react";
import { useParams } from "react-router-dom";
import { useApp } from "@/context/AppContext";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { toast } from "sonner";
import { Lock, Edit3, Save } from "lucide-react";

const DEFAULT_ALLOWED = ["about","contact"];

const Content = () => {
  const { websiteId } = useParams();
  const { websites } = useApp();
  const w = websites.find(x => x.website_id === websiteId);
  const [editing, setEditing] = useState(null);
  const [drafts, setDrafts] = useState({
    hero: { heading: "Welcome to Greenfield", sub: "Admissions for 2026 are now open." },
    about: { heading: "About us", sub: "A community built around curious minds." },
    features: { heading: "Why choose us", sub: "Modern facilities and caring faculty." },
    contact: { heading: "Reach out", sub: "hello@greenfield.edu · +1 555 0100" },
  });

  const sections = [
    { id:"hero", label:"Hero", allowed: false },
    { id:"about", label:"About", allowed: true },
    { id:"features", label:"Features", allowed: false },
    { id:"contact", label:"Contact", allowed: true },
  ];

  const save = (id) => {
    toast.success(`${id} section saved`);
    setEditing(null);
  };

  return (
    <div data-testid="app-content">
      <p className="text-sm font-semibold text-emerald-700 uppercase tracking-wide">Content</p>
      <h1 className="mt-1 text-3xl md:text-4xl font-extrabold tracking-tight">Website content</h1>
      <p className="mt-1 text-neutral-600">You can edit sections allowed by your admin. Locked sections are read-only.</p>

      <div className="mt-8 space-y-4">
        {sections.map(s => (
          <div key={s.id} data-testid={`content-${s.id}`} className="card-soft rounded-2xl p-5">
            <div className="flex items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <h3 className="font-bold capitalize">{s.label}</h3>
                {s.allowed ? <Badge className="bg-emerald-50 text-emerald-700 hover:bg-emerald-50">Editable</Badge> : <Badge variant="secondary" className="bg-neutral-100 text-neutral-500"><Lock className="h-3 w-3 mr-1" /> Read-only</Badge>}
              </div>
              {s.allowed && (
                editing === s.id
                  ? <Button size="sm" className="bg-emerald-600 hover:bg-emerald-700 rounded-full" onClick={()=>save(s.id)} data-testid={`save-${s.id}`}><Save className="mr-1 h-3.5 w-3.5" /> Save</Button>
                  : <Button size="sm" variant="outline" className="rounded-full" onClick={()=>setEditing(s.id)} data-testid={`edit-${s.id}`}><Edit3 className="mr-1 h-3.5 w-3.5" /> Edit</Button>
              )}
            </div>
            <div className="mt-4 grid md:grid-cols-2 gap-4">
              <div>
                <label className="text-xs font-semibold text-neutral-500">Heading</label>
                {editing === s.id
                  ? <Input value={drafts[s.id].heading} onChange={e=>setDrafts({...drafts, [s.id]: {...drafts[s.id], heading:e.target.value}})} className="mt-1.5" />
                  : <p className="mt-1.5 text-sm font-semibold">{drafts[s.id].heading}</p>}
              </div>
              <div>
                <label className="text-xs font-semibold text-neutral-500">Subheading</label>
                {editing === s.id
                  ? <Textarea rows={2} value={drafts[s.id].sub} onChange={e=>setDrafts({...drafts, [s.id]: {...drafts[s.id], sub:e.target.value}})} className="mt-1.5" />
                  : <p className="mt-1.5 text-sm text-neutral-600">{drafts[s.id].sub}</p>}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Content;
