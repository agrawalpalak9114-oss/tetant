import React, { useState } from "react";
import { useParams } from "react-router-dom";
import { useApp } from "@/context/AppContext";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Switch } from "@/components/ui/switch";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import { toast } from "sonner";
import { Upload, Save, Rocket, Palette, Image as ImageIcon, Globe2, Search } from "lucide-react";
import { WEBSITE_SECTIONS_DEFAULT } from "@/data/mockData";

const WebsiteBuilder = () => {
  const { websiteId } = useParams();
  const { websites, updateWebsite } = useApp();
  const w = websites.find(x => x.website_id === websiteId);
  const [sections, setSections] = useState(w?.config?.sections || WEBSITE_SECTIONS_DEFAULT);
  const [cfg, setCfg] = useState({
    primary: w?.config?.primary || "#16a34a",
    logo: w?.config?.logo || "WB",
    tagline: w?.config?.tagline || "",
    seoTitle: w?.business_name || "",
    seoDesc: "",
    customDomain: w?.custom_domain || "",
  });

  const save = () => {
    updateWebsite(websiteId, { custom_domain: cfg.customDomain, config: { ...cfg, sections } });
    toast.success("Changes saved");
  };
  const publish = () => {
    updateWebsite(websiteId, { status: "published", custom_domain: cfg.customDomain, config: { ...cfg, sections } });
    toast.success("Website published 🚀");
  };

  const toggleSec = (id) => setSections(s => s.map(x => x.id===id ? { ...x, enabled: !x.enabled } : x));
  const editSec = (id, patch) => setSections(s => s.map(x => x.id===id ? { ...x, ...patch } : x));

  return (
    <div data-testid="admin-website">
      <div className="flex items-start justify-between gap-4 flex-wrap">
        <div>
          <p className="text-sm font-semibold text-emerald-700 uppercase tracking-wide">Website builder</p>
          <h1 className="mt-1 text-3xl md:text-4xl font-extrabold tracking-tight">Design your site</h1>
          <p className="mt-1 text-neutral-600">Edit content, branding and SEO. Publish when ready.</p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" className="rounded-full" onClick={save} data-testid="btn-save"><Save className="mr-1.5 h-4 w-4" /> Save</Button>
          <Button className="rounded-full bg-emerald-600 hover:bg-emerald-700" onClick={publish} data-testid="btn-publish"><Rocket className="mr-1.5 h-4 w-4" /> Publish</Button>
        </div>
      </div>

      <Tabs defaultValue="sections" className="mt-8">
        <TabsList className="bg-white border border-neutral-200 rounded-full p-1 h-11">
          <TabsTrigger value="sections" data-testid="tab-sections" className="rounded-full px-5">Sections</TabsTrigger>
          <TabsTrigger value="branding" data-testid="tab-branding" className="rounded-full px-5">Branding</TabsTrigger>
          <TabsTrigger value="media" data-testid="tab-media" className="rounded-full px-5">Media</TabsTrigger>
          <TabsTrigger value="seo" data-testid="tab-seo" className="rounded-full px-5">SEO</TabsTrigger>
          <TabsTrigger value="domain" data-testid="tab-domain" className="rounded-full px-5">Domain</TabsTrigger>
        </TabsList>

        <TabsContent value="sections" className="mt-6 space-y-4">
          {sections.map(s => (
            <div key={s.id} data-testid={`section-${s.id}`} className="card-soft rounded-2xl p-5">
              <div className="flex items-center justify-between gap-4">
                <div>
                  <div className="flex items-center gap-2">
                    <h3 className="font-bold capitalize">{s.label}</h3>
                    <Badge variant="secondary" className={s.enabled?"bg-emerald-50 text-emerald-700":"bg-neutral-100 text-neutral-500"}>{s.enabled?"Visible":"Hidden"}</Badge>
                  </div>
                </div>
                <Switch checked={s.enabled} onCheckedChange={()=>toggleSec(s.id)} data-testid={`toggle-${s.id}`} />
              </div>
              {s.enabled && (
                <div className="mt-4 grid md:grid-cols-2 gap-4">
                  <div><Label>Heading</Label><Input className="mt-1.5" value={s.heading} onChange={e=>editSec(s.id,{heading:e.target.value})} /></div>
                  <div><Label>Subheading</Label><Input className="mt-1.5" value={s.sub} onChange={e=>editSec(s.id,{sub:e.target.value})} /></div>
                </div>
              )}
            </div>
          ))}
        </TabsContent>

        <TabsContent value="branding" className="mt-6">
          <div className="card-soft rounded-2xl p-6 grid md:grid-cols-2 gap-6">
            <div className="space-y-4">
              <div>
                <Label className="flex items-center gap-2"><Palette className="h-4 w-4" /> Primary color</Label>
                <div className="mt-1.5 flex gap-2 items-center">
                  <input type="color" data-testid="input-primary-color" value={cfg.primary} onChange={e=>setCfg({...cfg, primary:e.target.value})} className="h-11 w-14 rounded-lg border border-neutral-200" />
                  <Input value={cfg.primary} onChange={e=>setCfg({...cfg, primary:e.target.value})} className="h-11" />
                </div>
              </div>
              <div><Label>Logo text / initials</Label><Input data-testid="input-logo" value={cfg.logo} onChange={e=>setCfg({...cfg, logo:e.target.value.slice(0,3).toUpperCase()})} className="mt-1.5 h-11" /></div>
              <div><Label>Tagline</Label><Textarea value={cfg.tagline} onChange={e=>setCfg({...cfg, tagline:e.target.value})} className="mt-1.5" rows={3} /></div>
            </div>
            <div className="rounded-xl border border-neutral-200 p-6 bg-gradient-to-br from-emerald-50 to-white">
              <p className="text-xs text-neutral-500 mb-3">Live preview</p>
              <div className="h-12 w-12 rounded-xl grid place-items-center text-white font-bold shadow" style={{ background: cfg.primary }}>{cfg.logo}</div>
              <h3 className="mt-4 text-2xl font-extrabold">{w?.business_name}</h3>
              <p className="mt-2 text-sm text-neutral-600">{cfg.tagline || "Your tagline appears here."}</p>
              <div className="mt-4 inline-block rounded-full px-4 py-2 text-sm font-semibold text-white shadow" style={{ background: cfg.primary }}>Call to action</div>
            </div>
          </div>
        </TabsContent>

        <TabsContent value="media" className="mt-6">
          <div className="card-soft rounded-2xl p-10 text-center border-dashed border-2 border-neutral-300 bg-neutral-50/50">
            <div className="h-14 w-14 mx-auto rounded-2xl bg-emerald-50 text-emerald-700 grid place-items-center"><ImageIcon className="h-6 w-6" /></div>
            <h3 className="mt-4 text-lg font-bold">Upload media</h3>
            <p className="mt-1 text-sm text-neutral-500">Drag & drop logos, banners and gallery images here.</p>
            <Button className="mt-4 rounded-full bg-emerald-600 hover:bg-emerald-700" data-testid="btn-upload"><Upload className="mr-1.5 h-4 w-4" /> Choose files</Button>
          </div>
        </TabsContent>

        <TabsContent value="seo" className="mt-6">
          <div className="card-soft rounded-2xl p-6 space-y-4 max-w-2xl">
            <div><Label className="flex items-center gap-2"><Search className="h-4 w-4" /> Page title</Label><Input value={cfg.seoTitle} onChange={e=>setCfg({...cfg, seoTitle:e.target.value})} className="mt-1.5" /></div>
            <div><Label>Meta description</Label><Textarea value={cfg.seoDesc} onChange={e=>setCfg({...cfg, seoDesc:e.target.value})} rows={3} className="mt-1.5" placeholder="Short description shown in search results." /></div>
            <div className="rounded-lg border border-neutral-200 bg-neutral-50 p-4">
              <p className="text-xs text-neutral-500">Google preview</p>
              <p className="mt-1 text-blue-700 text-base truncate">{cfg.seoTitle || "Page title"}</p>
              <p className="text-xs text-emerald-700">{w?.custom_domain || w?.domain}</p>
              <p className="text-sm text-neutral-600">{cfg.seoDesc || "Meta description appears here…"}</p>
            </div>
          </div>
        </TabsContent>

        <TabsContent value="domain" className="mt-6">
          <div className="card-soft rounded-2xl p-6 space-y-4 max-w-2xl">
            <div>
              <Label className="flex items-center gap-2"><Globe2 className="h-4 w-4" /> Subdomain</Label>
              <Input value={w?.domain} disabled className="mt-1.5 h-11 bg-neutral-50" />
            </div>
            <div>
              <Label>Custom domain</Label>
              <Input data-testid="input-custom-domain" value={cfg.customDomain} onChange={e=>setCfg({...cfg, customDomain:e.target.value})} placeholder="yourdomain.com" className="mt-1.5 h-11" />
              <p className="mt-2 text-xs text-neutral-500">Point your DNS A record to <b>76.76.21.21</b> to verify.</p>
            </div>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
};

export default WebsiteBuilder;
