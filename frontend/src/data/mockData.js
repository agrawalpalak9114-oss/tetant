// Centralized mock data for the frontend-only multi-tenant platform

export const TEMPLATES = [
  { id: "school_basic", name: "School Website", category: "Education", tag: "Education",
    description: "Modern site for schools with admissions, classes & events.",
    emoji: "🎓", color: "from-emerald-100 to-green-50", sections: ["hero","admissions","faculty","gallery","contact"] },
  { id: "coaching_pro", name: "Coaching Institute", category: "Education", tag: "Education",
    description: "Showcase courses, faculty and student results beautifully.",
    emoji: "📚", color: "from-lime-100 to-emerald-50", sections: ["hero","courses","faculty","results","contact"] },
  { id: "portfolio_personal", name: "Portfolio", category: "Personal", tag: "Personal",
    description: "Personal portfolio for designers, developers and creators.",
    emoji: "🎨", color: "from-teal-100 to-green-50", sections: ["hero","work","about","contact"] },
  { id: "business_consult", name: "Business Consulting", category: "Business", tag: "Business",
    description: "Professional site for consultants, agencies and B2B services.",
    emoji: "💼", color: "from-cyan-100 to-emerald-50", sections: ["hero","services","team","case-studies","contact"] },
  { id: "shop_commerce", name: "Online Store", category: "Commerce", tag: "Commerce",
    description: "Sell products with catalog, cart and checkout in minutes.",
    emoji: "🛍️", color: "from-amber-100 to-emerald-50", sections: ["hero","catalog","featured","cart","contact"] },
  { id: "nonprofit_cause", name: "Nonprofit", category: "Nonprofit", tag: "Nonprofit",
    description: "Rally support for your cause — donations, events, volunteers.",
    emoji: "🌱", color: "from-green-100 to-lime-50", sections: ["hero","mission","donate","events","contact"] },
  { id: "clinic_pro", name: "Clinic & Hospital", category: "Healthcare", tag: "Healthcare",
    description: "Appointments, doctors, departments and patient resources.",
    emoji: "🏥", color: "from-sky-100 to-emerald-50", sections: ["hero","departments","doctors","appointments","contact"] },
  { id: "restaurant_menu", name: "Restaurant & Cafe", category: "Food", tag: "Food",
    description: "Menu, reservations and delivery links for restaurants.",
    emoji: "🍽️", color: "from-rose-100 to-amber-50", sections: ["hero","menu","reservations","gallery","contact"] },
  { id: "agency_studio", name: "Creative Agency", category: "Business", tag: "Business",
    description: "Show off projects and convert visitors into clients.",
    emoji: "✨", color: "from-violet-100 to-emerald-50", sections: ["hero","work","services","team","contact"] },
];

export const TEMPLATE_CATEGORIES = ["All", "Education", "Business", "Commerce", "Healthcare", "Food", "Personal", "Nonprofit"];

export const PLANS = [
  { id: "starter", name: "Starter", price: 0, priceLabel: "Free", desc: "Perfect to try out.",
    features: ["1 website", "Subdomain only", "Community support", "MyPlatform branding"], cta: "Start free" },
  { id: "pro", name: "Pro", price: 29, priceLabel: "$29", desc: "For growing businesses.", highlight: true,
    features: ["3 websites", "Custom domain", "Priority support", "Remove branding", "Team of 10"], cta: "Go Pro" },
  { id: "business", name: "Business", price: 99, priceLabel: "$99", desc: "For larger teams.",
    features: ["Unlimited websites", "Custom domains", "24/7 support", "SSO & audit logs", "Unlimited team"], cta: "Contact sales" },
];

// Initial seed for the current user's websites (shown on /dashboard)
export const SEED_USER = {
  user_id: "u_me",
  name: "Ava Johnson",
  email: "ava@myplatform.com",
  phone: "+1 555 0100",
  avatar: "AJ",
};

export const SEED_WEBSITES = [
  {
    website_id: "ws_greenfield",
    tenant_id: "t_greenfield",
    business_name: "Greenfield Academy",
    business_type: "school",
    template_id: "school_basic",
    domain: "greenfield.myplatform.com",
    custom_domain: "greenfield.edu",
    role: "admin",
    last_active: "2 hours ago",
    plan: "pro",
    status: "published",
    employee_id: "EMP-001",
    config: { primary: "#16a34a", logo: "GA", tagline: "Learning for a brighter tomorrow." },
  },
  {
    website_id: "ws_bloom",
    tenant_id: "t_bloom",
    business_name: "Bloom Clinic",
    business_type: "clinic",
    template_id: "clinic_pro",
    domain: "bloom.myplatform.com",
    custom_domain: null,
    role: "sub_admin",
    last_active: "yesterday",
    plan: "starter",
    status: "draft",
    employee_id: "EMP-044",
    config: { primary: "#0ea5e9", logo: "BC", tagline: "Care that feels like home." },
  },
  {
    website_id: "ws_forge",
    tenant_id: "t_forge",
    business_name: "Forge Coffee Co.",
    business_type: "restaurant",
    template_id: "restaurant_menu",
    domain: "forge.myplatform.com",
    custom_domain: "forgecoffee.co",
    role: "employee",
    last_active: "5 days ago",
    plan: "pro",
    status: "published",
    employee_id: "EMP-021",
    config: { primary: "#ea580c", logo: "FC", tagline: "Small batch, big taste." },
  },
];

// Per-website team members
export const SEED_TEAM = {
  ws_greenfield: [
    { user_id: "u_me", name: "Ava Johnson", email: "ava@myplatform.com", role: "admin", employee_id: "EMP-001", status: "active" },
    { user_id: "u_liam", name: "Liam Parker", email: "liam@greenfield.edu", role: "sub_admin", employee_id: "EMP-002", status: "active" },
    { user_id: "u_sana", name: "Sana Iqbal", email: "sana@greenfield.edu", role: "employee", employee_id: "EMP-007", status: "active" },
    { user_id: "u_theo", name: "Theo Nguyen", email: "theo@greenfield.edu", role: "employee", employee_id: "EMP-012", status: "invited" },
  ],
  ws_bloom: [
    { user_id: "u_me", name: "Ava Johnson", email: "ava@myplatform.com", role: "sub_admin", employee_id: "EMP-044", status: "active" },
    { user_id: "u_dr_mira", name: "Dr. Mira Shah", email: "mira@bloomclinic.com", role: "admin", employee_id: "EMP-001", status: "active" },
    { user_id: "u_raj", name: "Raj Patel", email: "raj@bloomclinic.com", role: "employee", employee_id: "EMP-010", status: "active" },
  ],
  ws_forge: [
    { user_id: "u_me", name: "Ava Johnson", email: "ava@myplatform.com", role: "employee", employee_id: "EMP-021", status: "active" },
    { user_id: "u_dan", name: "Dan Carter", email: "dan@forgecoffee.co", role: "admin", employee_id: "EMP-001", status: "active" },
  ],
};

// Chat seed
export const SEED_MESSAGES = {
  ws_greenfield: [
    { msg_id: "m1", sender_id: "u_liam", sender_name: "Liam Parker", body: "Morning team! Reminder: parent teacher meeting Friday.", ts: "09:02" },
    { msg_id: "m2", sender_id: "u_me", sender_name: "Ava Johnson", body: "Thanks Liam — I'll push the banner live today.", ts: "09:10" },
    { msg_id: "m3", sender_id: "u_sana", sender_name: "Sana Iqbal", body: "Admissions form v2 looks great ✨", ts: "09:14" },
  ],
  ws_bloom: [
    { msg_id: "m1", sender_id: "u_dr_mira", sender_name: "Dr. Mira Shah", body: "Please update the holiday calendar section.", ts: "08:41" },
    { msg_id: "m2", sender_id: "u_me", sender_name: "Ava Johnson", body: "On it — shipping in 10 mins.", ts: "08:44" },
  ],
  ws_forge: [
    { msg_id: "m1", sender_id: "u_dan", sender_name: "Dan Carter", body: "New seasonal menu PDF is in the drive.", ts: "Yesterday" },
  ],
};

// Super admin data
export const ALL_TENANTS = [
  { tenant_id: "t_greenfield", business_name: "Greenfield Academy", business_type: "school", plan: "pro", status: "active", mrr: 29, created: "2024-11-03" },
  { tenant_id: "t_bloom", business_name: "Bloom Clinic", business_type: "clinic", plan: "starter", status: "active", mrr: 0, created: "2025-02-14" },
  { tenant_id: "t_forge", business_name: "Forge Coffee Co.", business_type: "restaurant", plan: "pro", status: "active", mrr: 29, created: "2025-04-22" },
  { tenant_id: "t_lumen", business_name: "Lumen Studio", business_type: "agency", plan: "business", status: "active", mrr: 99, created: "2024-09-11" },
  { tenant_id: "t_pine", business_name: "Pine Hills School", business_type: "school", plan: "pro", status: "suspended", mrr: 29, created: "2024-07-01" },
  { tenant_id: "t_sage", business_name: "Sage & Stone", business_type: "retail", plan: "starter", status: "active", mrr: 0, created: "2025-06-30" },
];

// Website builder sections for the admin editor
export const WEBSITE_SECTIONS_DEFAULT = [
  { id: "hero", label: "Hero", enabled: true, heading: "Welcome to our site", sub: "Tell visitors what you do best." },
  { id: "about", label: "About", enabled: true, heading: "About us", sub: "A short story about the business." },
  { id: "features", label: "Features", enabled: true, heading: "What we offer", sub: "Three to six highlights." },
  { id: "gallery", label: "Gallery", enabled: false, heading: "Gallery", sub: "Photos that tell your story." },
  { id: "testimonials", label: "Testimonials", enabled: true, heading: "Loved by customers", sub: "Quotes from happy clients." },
  { id: "contact", label: "Contact", enabled: true, heading: "Get in touch", sub: "How people can reach you." },
];
