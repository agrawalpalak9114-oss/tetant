import React from "react";
import { Link } from "react-router-dom";
import { PLANS } from "@/data/mockData";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Check } from "lucide-react";

const Pricing = () => (
  <div data-testid="pricing-page" className="py-16 bg-neutral-950 text-white min-h-[70vh]">
    <div className="mx-auto max-w-7xl px-6">
      <div className="text-center max-w-2xl mx-auto">
        <p className="text-sm font-semibold text-emerald-400 tracking-wide uppercase">Pricing</p>
        <h1 className="mt-2 text-5xl font-extrabold tracking-tight">One platform. Every plan.</h1>
        <p className="mt-4 text-neutral-400">Pay monthly. Cancel anytime. No hidden fees.</p>
      </div>
      <div className="mt-14 grid md:grid-cols-3 gap-5">
        {PLANS.map(p => (
          <div key={p.id} className={`rounded-2xl p-7 border ${p.highlight ? "bg-emerald-600 border-emerald-500" : "bg-neutral-900 border-neutral-800"}`}>
            <div className="flex items-baseline justify-between">
              <h3 className="text-xl font-bold">{p.name}</h3>
              {p.highlight && <Badge className="bg-white text-emerald-700 hover:bg-white">Popular</Badge>}
            </div>
            <div className="mt-5 flex items-baseline gap-1">
              <span className="text-5xl font-extrabold tracking-tight">{p.priceLabel}</span>
              {p.price > 0 && <span className="text-sm text-neutral-300">/mo</span>}
            </div>
            <p className={`mt-2 text-sm ${p.highlight ? "text-emerald-50/90" : "text-neutral-400"}`}>{p.desc}</p>
            <ul className="mt-6 space-y-2.5">
              {p.features.map(f => (
                <li key={f} className="flex items-start gap-2 text-sm">
                  <Check className={`h-4 w-4 mt-0.5 ${p.highlight ? "text-emerald-100" : "text-emerald-400"}`} /> {f}
                </li>
              ))}
            </ul>
            <Button asChild data-testid={`pricing-plan-${p.id}`} className={`mt-7 w-full rounded-full h-11 ${p.highlight ? "bg-white text-emerald-700 hover:bg-neutral-100" : "bg-white/10 hover:bg-white/20 text-white"}`}>
              <Link to={`/register?plan=${p.id}`}>{p.cta}</Link>
            </Button>
          </div>
        ))}
      </div>
    </div>
  </div>
);

export default Pricing;
