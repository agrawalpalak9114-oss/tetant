import React, { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from "@/components/ui/dialog";
import { ArrowRight, Search } from "lucide-react";
import { TEMPLATES, TEMPLATE_CATEGORIES } from "@/data/mockData";

const Templates = () => {
  const [cat, setCat] = useState("All");
  const [q, setQ] = useState("");
  const [preview, setPreview] = useState(null);

  const list = useMemo(() => TEMPLATES.filter(t =>
    (cat === "All" || t.category === cat) &&
    (q === "" || t.name.toLowerCase().includes(q.toLowerCase()) || t.description.toLowerCase().includes(q.toLowerCase()))
  ), [cat, q]);

  return (
    <div data-testid="templates-page" className="py-14">
      <div className="mx-auto max-w-7xl px-6">
        <div className="max-w-2xl">
          <p className="text-sm font-semibold text-emerald-700 uppercase tracking-wide">Template Gallery</p>
          <h1 className="mt-2 text-4xl md:text-5xl font-extrabold tracking-tight">Pick a template to start</h1>
          <p className="mt-3 text-neutral-600">Every template is fully responsive and customizable. Change colors, copy and images in your admin panel.</p>
        </div>

        <div className="mt-8 flex flex-col md:flex-row gap-4 md:items-center justify-between">
          <div className="relative w-full md:max-w-sm">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-neutral-400" />
            <Input value={q} onChange={e=>setQ(e.target.value)} placeholder="Search templates…" data-testid="templates-search"
              className="pl-9 h-11 rounded-full bg-white border-neutral-200" />
          </div>
          <div className="flex flex-wrap gap-2">
            {TEMPLATE_CATEGORIES.map(c => (
              <button key={c} onClick={()=>setCat(c)} data-testid={`cat-${c.toLowerCase()}`}
                className={`rounded-full px-4 h-9 text-sm font-medium transition ${cat===c ? "bg-emerald-600 text-white" : "bg-white text-neutral-600 border border-neutral-200 hover:border-emerald-300 hover:text-emerald-700"}`}>
                {c}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-10 grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {list.map(t => (
            <div key={t.id} data-testid={`template-card-${t.id}`} className="card-soft rounded-2xl overflow-hidden group">
              <div className={`relative aspect-[4/3] bg-gradient-to-br ${t.color} flex items-center justify-center`}>
                <Badge className="absolute top-4 left-4 bg-white/80 text-neutral-700 hover:bg-white">{t.tag}</Badge>
                <span className="text-7xl drop-shadow">{t.emoji}</span>
              </div>
              <div className="p-5">
                <h3 className="text-lg font-bold">{t.name}</h3>
                <p className="mt-1 text-sm text-neutral-600">{t.description}</p>
                <div className="mt-4 flex gap-2">
                  <Button variant="outline" size="sm" onClick={()=>setPreview(t)} data-testid={`btn-preview-${t.id}`} className="rounded-full">Preview</Button>
                  <Button asChild size="sm" className="rounded-full bg-emerald-600 hover:bg-emerald-700" data-testid={`btn-use-${t.id}`}>
                    <Link to={`/register?template=${t.id}`}>Use <ArrowRight className="ml-1 h-3.5 w-3.5" /></Link>
                  </Button>
                </div>
              </div>
            </div>
          ))}
          {list.length === 0 && (
            <div className="col-span-full text-center py-16 text-neutral-500">No templates match your search.</div>
          )}
        </div>
      </div>

      <Dialog open={!!preview} onOpenChange={()=>setPreview(null)}>
        <DialogContent className="max-w-2xl">
          {preview && (
            <>
              <DialogHeader>
                <DialogTitle className="flex items-center gap-3"><span className="text-3xl">{preview.emoji}</span> {preview.name}</DialogTitle>
              </DialogHeader>
              <div className={`aspect-[16/10] rounded-xl bg-gradient-to-br ${preview.color} flex items-center justify-center`}>
                <span className="text-8xl">{preview.emoji}</span>
              </div>
              <p className="text-sm text-neutral-600">{preview.description}</p>
              <div className="flex flex-wrap gap-2">
                {preview.sections.map(s => <Badge key={s} variant="secondary" className="capitalize">{s}</Badge>)}
              </div>
              <DialogFooter>
                <Button variant="outline" onClick={()=>setPreview(null)}>Close</Button>
                <Button asChild className="bg-emerald-600 hover:bg-emerald-700" data-testid={`dialog-use-${preview.id}`}>
                  <Link to={`/register?template=${preview.id}`}>Use this template</Link>
                </Button>
              </DialogFooter>
            </>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default Templates;
