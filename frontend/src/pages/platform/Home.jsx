import React from "react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ArrowRight, Check, Sparkles, Layers, LayoutGrid, Wand2, Users, Shield, Star, CircleCheck } from "lucide-react";
import { TEMPLATES, PLANS } from "@/data/mockData";

const Feature = ({ icon: Icon, title, children }) => (
  <div className="card-soft rounded-2xl p-7 lift">
    <div className="h-11 w-11 grid place-items-center rounded-xl bg-emerald-50 text-emerald-700 mb-5">
      <Icon className="h-5 w-5" />
    </div>
    <h3 className="text-lg font-semibold text-neutral-900">{title}</h3>
    <p className="mt-2 text-sm leading-relaxed text-neutral-600">{children}</p>
  </div>
);

const Step = ({ num, title, children }) => (
  <div className="relative rounded-2xl border border-neutral-200 bg-white p-7">
    <div className="text-5xl font-extrabold text-emerald-200/80">{num}</div>
    <h4 className="mt-2 text-base font-semibold text-neutral-900">{title}</h4>
    <p className="mt-2 text-sm text-neutral-600">{children}</p>
  </div>
);

const LogoStrip = () => {
  const logos = ["Greenfield", "Bloom Clinic", "Forge Coffee", "Lumen Studio", "Pine Hills", "Sage & Stone", "Arc Agency", "Haven Yoga"];
  return (
    <div className="relative overflow-hidden border-y border-neutral-200 bg-white py-6">
      <div className="flex animate-marquee gap-14 whitespace-nowrap">
        {[...logos, ...logos].map((l, i) => (
          <span key={i} className="text-neutral-400 font-semibold tracking-wide text-sm">◆ {l}</span>
        ))}
      </div>
    </div>
  );
};

const Home = () => {
  const featured = TEMPLATES.slice(0, 6);
  return (
    <div data-testid="home-page">
      {/* Hero */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-grid opacity-60 pointer-events-none" />
        <div className="absolute -top-40 -right-20 h-96 w-96 rounded-full bg-emerald-200/40 blur-3xl" />
        <div className="mx-auto max-w-7xl px-6 pt-16 pb-20 md:pt-24 md:pb-28 relative">
          <div className="grid md:grid-cols-2 gap-10 items-center">
            <div className="animate-fade-up">
              <Badge className="rounded-full border border-emerald-200 bg-emerald-50 text-emerald-700 hover:bg-emerald-50 px-3 py-1">
                <Sparkles className="mr-1.5 h-3.5 w-3.5" /> New: 6 premium templates
              </Badge>
              <h1 className="mt-5 text-5xl md:text-6xl lg:text-7xl font-extrabold tracking-tight text-neutral-900 leading-[1.02]">
                Build your website. <span className="font-serif-display text-emerald-700">Your way.</span>
              </h1>
              <p className="mt-6 max-w-xl text-base md:text-lg leading-relaxed text-neutral-600">
                Choose a ready-made template, customize your content, and launch your website with your own admin dashboard — no code, no servers, no headaches.
              </p>
              <div className="mt-8 flex flex-wrap items-center gap-3">
                <Button asChild size="lg" data-testid="hero-create-website" className="rounded-full bg-emerald-600 hover:bg-emerald-700 px-7 h-12 shadow-lg shadow-emerald-600/25">
                  <Link to="/register">Create New Website <ArrowRight className="ml-1.5 h-4 w-4" /></Link>
                </Button>
                <Button asChild size="lg" variant="outline" data-testid="hero-login" className="rounded-full h-12 px-7 border-neutral-300">
                  <Link to="/login">Login to Existing Website</Link>
                </Button>
              </div>
              <div className="mt-6 flex items-center gap-5 text-sm text-neutral-600">
                <span className="inline-flex items-center gap-1.5"><CircleCheck className="h-4 w-4 text-emerald-600" /> No credit card</span>
                <span className="inline-flex items-center gap-1.5"><CircleCheck className="h-4 w-4 text-emerald-600" /> Free 14-day trial</span>
              </div>
            </div>
            <div className="relative">
              <div className="absolute -inset-4 rounded-3xl bg-gradient-to-tr from-emerald-200/50 to-transparent blur-2xl" />
              <div className="relative rounded-2xl border border-neutral-200 bg-white shadow-2xl overflow-hidden">
                <div className="flex items-center gap-1.5 px-4 py-2.5 border-b border-neutral-200 bg-neutral-50">
                  <span className="h-2.5 w-2.5 rounded-full bg-red-400" />
                  <span className="h-2.5 w-2.5 rounded-full bg-amber-400" />
                  <span className="h-2.5 w-2.5 rounded-full bg-emerald-400" />
                  <span className="ml-3 text-xs text-neutral-500">greenfield.myplatform.com</span>
                </div>
                <div className="p-7 bg-gradient-to-br from-emerald-50 to-white">
                  <div className="flex items-center gap-2 mb-5">
                    <div className="h-7 w-7 rounded-md bg-emerald-600" />
                    <span className="font-bold text-neutral-900">Greenfield Academy</span>
                  </div>
                  <h3 className="text-3xl font-extrabold text-neutral-900 leading-tight">Learning for a brighter tomorrow.</h3>
                  <p className="mt-3 text-sm text-neutral-600">Admissions open for 2026 — schedule a campus visit today.</p>
                  <div className="mt-5 flex gap-2">
                    <span className="rounded-full bg-emerald-600 text-white text-xs font-semibold px-4 py-2">Apply Now</span>
                    <span className="rounded-full border border-neutral-300 text-xs font-semibold px-4 py-2">Tour Campus</span>
                  </div>
                  <div className="mt-6 grid grid-cols-3 gap-3">
                    {["🎓","📚","🏆"].map((e,i)=>(
                      <div key={i} className="rounded-lg bg-white border border-neutral-200 p-3 text-center">
                        <div className="text-2xl">{e}</div>
                        <div className="mt-1 text-[10px] font-medium text-neutral-500">Module {i+1}</div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <LogoStrip />

      {/* Features */}
      <section id="features" className="py-20 md:py-24">
        <div className="mx-auto max-w-7xl px-6">
          <div className="text-center max-w-2xl mx-auto">
            <p className="text-sm font-semibold text-emerald-700 tracking-wide uppercase">Features</p>
            <h2 className="mt-2 text-4xl md:text-5xl font-extrabold tracking-tight text-neutral-900">Everything you need to ship</h2>
            <p className="mt-4 text-neutral-600">Production-ready features so you can focus on growing your business.</p>
          </div>
          <div className="mt-14 grid md:grid-cols-3 gap-6">
            <Feature icon={Layers} title="Multi-tenant System">One platform powering thousands of independent customer sites.</Feature>
            <Feature icon={LayoutGrid} title="Dedicated Dashboards">Every customer gets their own beautiful admin panel.</Feature>
            <Feature icon={Wand2} title="Template-based Creation">Launch in minutes with stunning ready-made designs.</Feature>
            <Feature icon={Users} title="Role-based Login">Admin, Teacher, Staff — granular access control built in.</Feature>
            <Feature icon={Star} title="Full Customization">Tweak colors, content and layouts without touching code.</Feature>
            <Feature icon={Shield} title="Secure Data Isolation">Each tenant's data is fully isolated and encrypted.</Feature>
          </div>
        </div>
      </section>

      {/* Templates preview */}
      <section className="py-20 bg-gradient-to-b from-emerald-50/40 to-transparent">
        <div className="mx-auto max-w-7xl px-6">
          <div className="flex items-end justify-between flex-wrap gap-4">
            <div>
              <p className="text-sm font-semibold text-emerald-700 tracking-wide uppercase">Templates</p>
              <h2 className="mt-2 text-4xl md:text-5xl font-extrabold tracking-tight">Start from a beautiful template</h2>
              <p className="mt-3 text-neutral-600 max-w-xl">Beautiful starting points designed for any kind of website.</p>
            </div>
            <Button asChild variant="ghost" data-testid="see-all-templates" className="text-emerald-700 hover:text-emerald-800">
              <Link to="/templates">See all templates <ArrowRight className="ml-1 h-4 w-4" /></Link>
            </Button>
          </div>
          <div className="mt-10 grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {featured.map(t => (
              <div key={t.id} className="group card-soft rounded-2xl overflow-hidden">
                <div className={`relative aspect-[4/3] bg-gradient-to-br ${t.color} flex items-center justify-center`}>
                  <span className="absolute top-4 left-4 text-xs font-semibold bg-white/80 backdrop-blur rounded-full px-3 py-1 text-neutral-700">{t.tag}</span>
                  <span className="text-7xl drop-shadow">{t.emoji}</span>
                </div>
                <div className="p-5">
                  <h3 className="text-lg font-bold">{t.name}</h3>
                  <p className="mt-1 text-sm text-neutral-600">{t.description}</p>
                  <div className="mt-4 flex gap-2">
                    <Button asChild variant="outline" size="sm" className="rounded-full" data-testid={`preview-${t.id}`}>
                      <Link to="/templates">Preview</Link>
                    </Button>
                    <Button asChild size="sm" className="rounded-full bg-emerald-600 hover:bg-emerald-700" data-testid={`use-${t.id}`}>
                      <Link to={`/register?template=${t.id}`}>Use <ArrowRight className="ml-1 h-3.5 w-3.5" /></Link>
                    </Button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Steps */}
      <section className="py-20">
        <div className="mx-auto max-w-7xl px-6">
          <div className="text-center max-w-2xl mx-auto">
            <p className="text-sm font-semibold text-emerald-700 tracking-wide uppercase">How it works</p>
            <h2 className="mt-2 text-4xl md:text-5xl font-extrabold tracking-tight">Launch in four simple steps</h2>
          </div>
          <div className="mt-12 grid md:grid-cols-4 gap-5">
            <Step num="01" title="Choose a template">Browse our curated gallery and pick a starting point.</Step>
            <Step num="02" title="Enter business details">Set up your account and your unique website ID.</Step>
            <Step num="03" title="Customize content">Edit text, images and branding with the visual editor.</Step>
            <Step num="04" title="Publish & manage">Go live and manage everything from your dashboard.</Step>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20 bg-gradient-to-b from-emerald-50/60 to-white">
        <div className="mx-auto max-w-7xl px-6">
          <div className="text-center max-w-3xl mx-auto">
            <p className="text-sm font-semibold text-emerald-700 tracking-wide uppercase">Our Customers</p>
            <h2 className="mt-2 text-4xl md:text-5xl font-extrabold tracking-tight">
              <span className="mr-2">🚀</span> Real Experiences. <span className="font-serif-display text-emerald-700">Unmatched Results.</span>
            </h2>
            <p className="mt-4 text-neutral-600">See what businesses across industries are saying about MyPlatform.</p>
          </div>

          <div className="mt-14 grid md:grid-cols-3 gap-5">
            {[
              { q: "We launched our school website in a single afternoon. Parents now find admissions info in seconds — and our staff can update it themselves.", a: "Priya Menon", r: "Principal, Greenfield Academy", e: "🎓", c: "from-emerald-100 to-green-50" },
              { q: "MyPlatform replaced three different tools for us. Appointments, doctor listings, content — all in one place with zero developer help.", a: "Dr. Mira Shah", r: "Founder, Bloom Clinic", e: "🏥", c: "from-sky-100 to-emerald-50" },
              { q: "The template was beautiful on day one. We customized the menu in 20 minutes and our online orders doubled the next week.", a: "Dan Carter", r: "Owner, Forge Coffee Co.", e: "☕", c: "from-amber-100 to-emerald-50" },
              { q: "The multi-tenant system lets us manage 12 franchise sites from one dashboard. Role-based access means every manager sees only their store.", a: "Nadia Okafor", r: "COO, Sage & Stone", e: "🛍️", c: "from-rose-100 to-emerald-50" },
              { q: "Going from Wix to MyPlatform was instant. Our templates look more professional and the admin panel is a dream to use.", a: "Theo Laurent", r: "Creative Director, Lumen Studio", e: "✨", c: "from-violet-100 to-emerald-50" },
              { q: "Volunteers manage our events page, donors see real impact, and I finally stopped paying five different SaaS subscriptions.", a: "Sam Rivera", r: "Director, Cedar Nonprofit", e: "🌱", c: "from-teal-100 to-emerald-50" },
            ].map((t, i) => (
              <div key={i} data-testid={`testimonial-${i}`} className="card-soft rounded-2xl p-7 lift relative overflow-hidden">
                <div className={`absolute -top-8 -right-8 h-24 w-24 rounded-full bg-gradient-to-br ${t.c} blur-2xl opacity-60`} />
                <div className="relative">
                  <div className="flex items-center gap-1 text-amber-500 mb-4">
                    {[...Array(5)].map((_, s) => <Star key={s} className="h-4 w-4 fill-amber-500" />)}
                  </div>
                  <p className="text-neutral-800 leading-relaxed">"{t.q}"</p>
                  <div className="mt-6 flex items-center gap-3 pt-5 border-t border-neutral-100">
                    <div className={`h-11 w-11 rounded-xl bg-gradient-to-br ${t.c} grid place-items-center text-2xl shrink-0`}>{t.e}</div>
                    <div>
                      <p className="font-bold text-sm">{t.a}</p>
                      <p className="text-xs text-neutral-500">{t.r}</p>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Stats row */}
          <div className="mt-14 grid grid-cols-2 md:grid-cols-4 gap-5">
            {[
              { n: "12,400+", l: "Websites launched" },
              { n: "98%", l: "Customer satisfaction" },
              { n: "45+", l: "Countries served" },
              { n: "2 min", l: "Average time to launch" },
            ].map((s, i) => (
              <div key={i} data-testid={`stat-${i}`} className="text-center rounded-2xl border border-neutral-200 bg-white p-6">
                <div className="text-4xl font-extrabold tracking-tight text-emerald-700">{s.n}</div>
                <div className="mt-1 text-sm text-neutral-600">{s.l}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing preview */}
      <section id="pricing" className="py-20 bg-neutral-950 text-white">
        <div className="mx-auto max-w-7xl px-6">
          <div className="text-center max-w-2xl mx-auto">
            <p className="text-sm font-semibold text-emerald-400 tracking-wide uppercase">Pricing</p>
            <h2 className="mt-2 text-4xl md:text-5xl font-extrabold tracking-tight">Simple, predictable pricing</h2>
            <p className="mt-4 text-neutral-400">Start free. Upgrade when you're ready.</p>
          </div>
          <div className="mt-12 grid md:grid-cols-3 gap-5">
            {PLANS.map(p => (
              <div key={p.id} className={`rounded-2xl p-7 border ${p.highlight ? "bg-emerald-600 border-emerald-500 shadow-2xl shadow-emerald-900/50" : "bg-neutral-900 border-neutral-800"}`}>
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
                <Button asChild data-testid={`plan-${p.id}`} className={`mt-7 w-full rounded-full h-11 ${p.highlight ? "bg-white text-emerald-700 hover:bg-neutral-100" : "bg-white/10 hover:bg-white/20 text-white"}`}>
                  <Link to={`/register?plan=${p.id}`}>{p.cta}</Link>
                </Button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20">
        <div className="mx-auto max-w-5xl px-6">
          <div className="relative rounded-3xl bg-gradient-to-br from-emerald-600 to-green-700 text-white p-10 md:p-14 overflow-hidden">
            <div className="absolute inset-0 bg-dotted opacity-20" />
            <div className="relative flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
              <div>
                <h3 className="text-3xl md:text-4xl font-extrabold">Ready to build something real?</h3>
                <p className="mt-2 text-emerald-50/90 max-w-lg">Join thousands of businesses running their web presence on MyPlatform.</p>
              </div>
              <Button asChild size="lg" data-testid="cta-bottom" className="rounded-full bg-white text-emerald-700 hover:bg-neutral-100 h-12 px-8">
                <Link to="/register">Start free <ArrowRight className="ml-1.5 h-4 w-4" /></Link>
              </Button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
