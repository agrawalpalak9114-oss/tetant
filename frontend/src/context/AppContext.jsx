import React, { createContext, useContext, useEffect, useMemo, useState } from "react";
import { SEED_USER, SEED_WEBSITES, SEED_TEAM, SEED_MESSAGES } from "@/data/mockData";

const AppContext = createContext(null);

const LS_KEY = "myplatform_state_v1";

const loadState = () => {
  try {
    const raw = localStorage.getItem(LS_KEY);
    if (!raw) return null;
    return JSON.parse(raw);
  } catch { return null; }
};

const saveState = (state) => {
  try { localStorage.setItem(LS_KEY, JSON.stringify(state)); } catch {}
};

export const AppProvider = ({ children }) => {
  const [user, setUser] = useState(null); // null = logged out
  const [websites, setWebsites] = useState(SEED_WEBSITES);
  const [team, setTeam] = useState(SEED_TEAM);
  const [messages, setMessages] = useState(SEED_MESSAGES);
  const [scoped, setScoped] = useState(null); // { website_id, tenant_id, role }

  useEffect(() => {
    const s = loadState();
    if (s?.user) setUser(s.user);
    if (s?.websites) setWebsites(s.websites);
    if (s?.team) setTeam(s.team);
    if (s?.messages) setMessages(s.messages);
    if (s?.scoped) setScoped(s.scoped);
  }, []);

  useEffect(() => {
    saveState({ user, websites, team, messages, scoped });
  }, [user, websites, team, messages, scoped]);

  const login = (phone) => {
    // mock: any phone/email logs in as Ava with seed websites
    const u = { ...SEED_USER, phone: phone || SEED_USER.phone, loggedInAt: new Date().toISOString() };
    setUser(u);
    return u;
  };

  const logout = () => { setUser(null); setScoped(null); };

  const enterWebsite = (website_id) => {
    const w = websites.find(x => x.website_id === website_id);
    if (!w) return null;
    const s = { website_id: w.website_id, tenant_id: w.tenant_id, role: w.role, employee_id: w.employee_id };
    setScoped(s);
    return s;
  };

  const createWebsite = (payload) => {
    const website_id = `ws_${Date.now().toString(36)}`;
    const tenant_id = `t_${Date.now().toString(36)}`;
    const w = {
      website_id, tenant_id,
      business_name: payload.business_name,
      business_type: payload.business_type,
      template_id: payload.template_id,
      domain: `${payload.subdomain || payload.business_name.toLowerCase().replace(/[^a-z0-9]/g,"")}.myplatform.com`,
      custom_domain: payload.custom_domain || null,
      role: "admin",
      last_active: "just now",
      plan: payload.plan || "starter",
      status: "draft",
      employee_id: "EMP-001",
      config: { primary: "#16a34a", logo: (payload.business_name||"WB").slice(0,2).toUpperCase(), tagline: "Built with MyPlatform." },
    };
    setWebsites(prev => [w, ...prev]);
    setTeam(prev => ({ ...prev, [website_id]: [{ user_id: user?.user_id || "u_me", name: user?.name || "You", email: user?.email || "you@example.com", role: "admin", employee_id: "EMP-001", status: "active" }] }));
    setMessages(prev => ({ ...prev, [website_id]: [] }));
    return w;
  };

  const updateWebsite = (website_id, patch) => {
    setWebsites(prev => prev.map(w => w.website_id === website_id ? { ...w, ...patch, config: { ...w.config, ...(patch.config||{}) } } : w));
  };

  const addTeamMember = (website_id, member) => {
    setTeam(prev => ({ ...prev, [website_id]: [...(prev[website_id]||[]), { ...member, user_id: `u_${Date.now().toString(36)}`, status: "invited" }] }));
  };

  const updateTeamMember = (website_id, user_id, patch) => {
    setTeam(prev => ({ ...prev, [website_id]: (prev[website_id]||[]).map(m => m.user_id === user_id ? { ...m, ...patch } : m) }));
  };

  const removeTeamMember = (website_id, user_id) => {
    setTeam(prev => ({ ...prev, [website_id]: (prev[website_id]||[]).filter(m => m.user_id !== user_id) }));
  };

  const sendMessage = (website_id, body) => {
    const msg = { msg_id: `m_${Date.now()}`, sender_id: user?.user_id || "u_me", sender_name: user?.name || "You", body, ts: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }) };
    setMessages(prev => ({ ...prev, [website_id]: [...(prev[website_id]||[]), msg] }));
    return msg;
  };

  const currentWebsite = useMemo(() => scoped ? websites.find(w => w.website_id === scoped.website_id) : null, [scoped, websites]);

  const value = {
    user, websites, team, messages, scoped, currentWebsite,
    login, logout, enterWebsite, createWebsite, updateWebsite,
    addTeamMember, updateTeamMember, removeTeamMember, sendMessage,
    setScoped,
  };

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
};

export const useApp = () => {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error("useApp must be used within AppProvider");
  return ctx;
};
