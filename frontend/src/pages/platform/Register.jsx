import React, { useState, useMemo } from "react";
import { useNavigate, useSearchParams, Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { toast } from "sonner";
import { ArrowRight, ArrowLeft, Check } from "lucide-react";
import { TEMPLATES, PLANS } from "@/data/mockData";
import { useApp } from "@/context/AppContext";

const BUSINESS_TYPES = [
  { id: "school", label: "School / Academy", emoji: "🎓" },
  { id: "clinic", label: "Clinic / Hospital", emoji: "🏥" },
  { id: "restaurant", label: "Restaurant / Cafe", emoji: "🍽️" },
  { id: "shop", label: "Shop / Ecommerce", emoji: "🛍️" },
  { id: "agency", label: "Agency / Studio", emoji: "✨" },
  { id: "nonprofit", label: "Nonprofit", emoji: "🌱" },
  { id: "personal", label: "Personal / Portfolio", emoji: "🎨" },
  { id: "other", label: "Other business", emoji: "🏢" },
];

const StepHeader = ({ step, total }) => (
  <div className="mb-8">
    <div className="flex justify-between text-xs font-semibold text-neutral-500 mb-2">
      <span>Step {step} of {total}</span>
      <span>{Math.round(step/total*100)}%</span>
    </div>
    <Progress value={step/total*100} className="h-1.5" />
  </div>
);

const Register = () => {
  const [sp] = useSearchParams();
  const nav = useNavigate();
  const { login, createWebsite } = useApp();
  const [step, setStep] = useState(1);
  const [data, setData] = useState({
    business_type: "school",
    business_name: "",
    phone: "",
    email: "",
    template_id: sp.get("template") || "school_basic",
    subdomain: "",
    custom_domain: "",
    plan: sp.get("plan") || "starter",
  });

  const upd = (k,v) => setData(d => ({ ...d, [k]: v }));
  const total = 4;

  const filteredTemplates = useMemo(() => {
    const map = { school: ["school_basic","coaching_pro"], clinic: ["clinic_pro"], restaurant: ["restaurant_menu"],
      shop: ["shop_commerce"], agency: ["agency_studio","business_consult"], nonprofit: ["nonprofit_cause"],
      personal: ["portfolio_personal"], other: TEMPLATES.map(t=>t.id) };
    const ids = map[data.business_type] || TEMPLATES.map(t=>t.id);
    return TEMPLATES.filter(t => ids.includes(t.id));
  }, [data.business_type]);

  const next = () => {
    if (step === 1 && !data.business_name.trim()) { toast.error("Enter your business name"); return; }
    if (step === 3 && !data.subdomain.trim()) { toast.error("Choose a subdomain"); return; }
    if (step < total) setStep(step+1);
    else finalize();
  };

  const finalize = () => {
    login(data.phone || data.email);
    const w = createWebsite(data);
    toast.success("Website created! Welcome to MyPlatform.");
    nav(`/t/${w.website_id}/admin/overview`);
  };

  return (
    <div data-testid="register-page" className="py-14 min-h-[80vh]">
      <div className="mx-auto max-w-3xl px-6">
        <Link to="/" className="text-sm text-neutral-500 hover:text-emerald-700">← Back to home</Link>
        <h1 className="mt-4 text-3xl md:text-4xl font-extrabold tracking-tight">Create your website</h1>
        <p className="mt-2 text-neutral-600">Four quick steps and you're live.</p>

        <div className="mt-10 card-soft rounded-2xl p-8">
          <StepHeader step={step} total={total} />

          {step === 1 && (
            <div data-testid="step-business">
              <h2 className="text-xl font-bold">Tell us about your business</h2>
              <p className="text-sm text-neutral-500 mt-1">Pick your industry — we'll recommend templates that fit.</p>
              <div className="mt-6 grid grid-cols-2 md:grid-cols-4 gap-3">
                {BUSINESS_TYPES.map(b => (
                  <button key={b.id} data-testid={`biz-${b.id}`} onClick={()=>upd("business_type", b.id)}
                    className={`rounded-xl border p-4 text-left transition ${data.business_type===b.id ? "border-emerald-600 bg-emerald-50" : "border-neutral-200 hover:border-emerald-300"}`}>
                    <div className="text-2xl">{b.emoji}</div>
                    <div className="mt-1 text-sm font-semibold">{b.label}</div>
                  </button>
                ))}
              </div>
              <div className="mt-6 grid md:grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="bn">Business name</Label>
                  <Input id="bn" data-testid="input-business-name" value={data.business_name} onChange={e=>upd("business_name", e.target.value)} placeholder="Greenfield Academy" className="mt-1.5 h-11" />
                </div>
                <div>
                  <Label htmlFor="ph">Phone</Label>
                  <Input id="ph" data-testid="input-phone" value={data.phone} onChange={e=>upd("phone", e.target.value)} placeholder="+1 555 0100" className="mt-1.5 h-11" />
                </div>
                <div className="md:col-span-2">
                  <Label htmlFor="em">Email</Label>
                  <Input id="em" type="email" data-testid="input-email" value={data.email} onChange={e=>upd("email", e.target.value)} placeholder="you@example.com" className="mt-1.5 h-11" />
                </div>
              </div>
            </div>
          )}

          {step === 2 && (
            <div data-testid="step-template">
              <h2 className="text-xl font-bold">Pick a template</h2>
              <p className="text-sm text-neutral-500 mt-1">Recommended for <b className="capitalize">{data.business_type}</b>.</p>
              <div className="mt-6 grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
                {filteredTemplates.map(t => (
                  <button key={t.id} data-testid={`tpl-${t.id}`} onClick={()=>upd("template_id", t.id)}
                    className={`text-left rounded-xl border-2 overflow-hidden transition ${data.template_id===t.id ? "border-emerald-600" : "border-neutral-200 hover:border-emerald-300"}`}>
                    <div className={`aspect-[4/3] bg-gradient-to-br ${t.color} grid place-items-center`}>
                      <span className="text-5xl">{t.emoji}</span>
                    </div>
                    <div className="p-3">
                      <div className="text-sm font-semibold">{t.name}</div>
                      <div className="text-xs text-neutral-500">{t.tag}</div>
                    </div>
                  </button>
                ))}
              </div>
            </div>
          )}

          {step === 3 && (
            <div data-testid="step-domain">
              <h2 className="text-xl font-bold">Configure your domain</h2>
              <p className="text-sm text-neutral-500 mt-1">You can change this later.</p>
              <div className="mt-6 space-y-4">
                <div>
                  <Label htmlFor="sd">Subdomain</Label>
                  <div className="mt-1.5 flex rounded-lg border border-neutral-200 bg-white overflow-hidden focus-within:border-emerald-500">
                    <Input id="sd" data-testid="input-subdomain" value={data.subdomain} onChange={e=>upd("subdomain", e.target.value.replace(/[^a-z0-9-]/g,"").toLowerCase())} placeholder="greenfield" className="border-0 h-11 rounded-none focus-visible:ring-0" />
                    <span className="px-4 flex items-center bg-neutral-50 text-sm text-neutral-500 border-l border-neutral-200">.myplatform.com</span>
                  </div>
                </div>
                <div>
                  <Label htmlFor="cd">Custom domain (optional)</Label>
                  <Input id="cd" data-testid="input-custom-domain" value={data.custom_domain} onChange={e=>upd("custom_domain", e.target.value)} placeholder="greenfield.edu" className="mt-1.5 h-11" />
                </div>
              </div>
            </div>
          )}

          {step === 4 && (
            <div data-testid="step-plan">
              <h2 className="text-xl font-bold">Choose your plan</h2>
              <p className="text-sm text-neutral-500 mt-1">Start free. Upgrade anytime.</p>
              <RadioGroup value={data.plan} onValueChange={v=>upd("plan",v)} className="mt-6 grid md:grid-cols-3 gap-3">
                {PLANS.map(p => (
                  <Label key={p.id} htmlFor={`plan-${p.id}`} data-testid={`radio-plan-${p.id}`}
                    className={`cursor-pointer rounded-xl border-2 p-5 transition ${data.plan===p.id ? "border-emerald-600 bg-emerald-50" : "border-neutral-200 hover:border-emerald-300"}`}>
                    <div className="flex items-center justify-between">
                      <span className="font-bold">{p.name}</span>
                      <RadioGroupItem id={`plan-${p.id}`} value={p.id} />
                    </div>
                    <div className="mt-2 text-3xl font-extrabold">{p.priceLabel}<span className="text-sm font-normal text-neutral-500">{p.price?"/mo":""}</span></div>
                    <ul className="mt-3 text-xs text-neutral-600 space-y-1">
                      {p.features.slice(0,3).map(f => <li key={f} className="flex gap-1.5"><Check className="h-3.5 w-3.5 text-emerald-600" /> {f}</li>)}
                    </ul>
                  </Label>
                ))}
              </RadioGroup>
            </div>
          )}

          <div className="mt-10 flex items-center justify-between">
            <Button variant="ghost" data-testid="btn-prev-step" disabled={step===1} onClick={()=>setStep(step-1)}>
              <ArrowLeft className="mr-1 h-4 w-4" /> Back
            </Button>
            <Button data-testid="btn-next-step" onClick={next} className="rounded-full bg-emerald-600 hover:bg-emerald-700 px-6 h-11">
              {step === total ? "Create website" : "Continue"} <ArrowRight className="ml-1 h-4 w-4" />
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Register;
