import React, { useState } from "react";
import { Link, NavLink, Outlet, useLocation } from "react-router-dom";
import { Brand } from "@/components/Brand";
import { Button } from "@/components/ui/button";
import { useApp } from "@/context/AppContext";
import { Menu, X, User2, LogOut, LayoutDashboard, ShieldCheck } from "lucide-react";
import {
  DropdownMenu, DropdownMenuContent, DropdownMenuItem,
  DropdownMenuLabel, DropdownMenuSeparator, DropdownMenuTrigger
} from "@/components/ui/dropdown-menu";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";

const links = [
  { to: "/templates", label: "Templates" },
  { to: "/#features", label: "Features" },
  { to: "/pricing", label: "Pricing" },
];

const PlatformLayout = () => {
  const { user, logout } = useApp();
  const [open, setOpen] = useState(false);
  const loc = useLocation();
  const onAuthPage = ["/login", "/register"].includes(loc.pathname);

  return (
    <div className="min-h-screen flex flex-col bg-neutral-50">
      <header className="sticky top-0 z-40 border-b border-neutral-200/70 bg-white/80 backdrop-blur-md">
        <div className="mx-auto max-w-7xl px-6 h-16 flex items-center justify-between">
          <Brand />
          <nav className="hidden md:flex items-center gap-8">
            {links.map(l => (
              <a key={l.to} href={l.to} data-testid={`nav-${l.label.toLowerCase()}`}
                className="text-sm font-medium text-neutral-600 hover:text-emerald-700 transition-colors">
                {l.label}
              </a>
            ))}
            <Link to="/login" data-testid="nav-login" className="text-sm font-medium text-neutral-600 hover:text-emerald-700">Login</Link>
          </nav>
          <div className="flex items-center gap-3">
            {user ? (
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <button data-testid="user-menu-trigger" className="flex items-center gap-2 rounded-full border border-neutral-200 bg-white pl-1 pr-3 py-1 hover:border-emerald-300 transition">
                    <Avatar className="h-7 w-7"><AvatarFallback className="bg-emerald-600 text-white text-xs">{user.avatar}</AvatarFallback></Avatar>
                    <span className="text-sm font-medium text-neutral-800">{user.name.split(" ")[0]}</span>
                  </button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end" className="w-56">
                  <DropdownMenuLabel>{user.name}</DropdownMenuLabel>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem asChild><Link to="/dashboard" data-testid="menu-dashboard"><LayoutDashboard className="mr-2 h-4 w-4" /> Dashboard</Link></DropdownMenuItem>
                  <DropdownMenuItem asChild><Link to="/super-admin" data-testid="menu-super-admin"><ShieldCheck className="mr-2 h-4 w-4" /> Super Admin</Link></DropdownMenuItem>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem onClick={logout} data-testid="menu-logout"><LogOut className="mr-2 h-4 w-4" /> Log out</DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            ) : (
              !onAuthPage && (
                <>
                  <Link to="/login" data-testid="cta-login" className="hidden md:inline-flex text-sm font-medium text-neutral-700 hover:text-emerald-700">Login</Link>
                  <Button asChild data-testid="cta-start-free" className="rounded-full bg-emerald-600 hover:bg-emerald-700 px-5 shadow-sm">
                    <Link to="/register">Start Free</Link>
                  </Button>
                </>
              )
            )}
            <button data-testid="mobile-menu-toggle" className="md:hidden p-2 text-neutral-700" onClick={() => setOpen(!open)}>
              {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>
        {open && (
          <div className="md:hidden border-t border-neutral-200 bg-white px-6 py-4 space-y-3">
            {links.map(l => <a key={l.to} href={l.to} className="block text-sm text-neutral-700" onClick={()=>setOpen(false)}>{l.label}</a>)}
            <Link to="/login" className="block text-sm text-neutral-700" onClick={()=>setOpen(false)}>Login</Link>
          </div>
        )}
      </header>

      <main className="flex-1">
        <Outlet />
      </main>

      <footer className="border-t border-neutral-200 bg-white py-10">
        <div className="mx-auto max-w-7xl px-6 flex flex-col md:flex-row items-center justify-between gap-4">
          <Brand />
          <p className="text-sm text-neutral-500">© 2026 MyPlatform. Built for every business.</p>
          <div className="flex gap-5 text-sm text-neutral-500">
            <Link to="/code" data-testid="footer-code" className="hover:text-emerald-700 font-semibold">Browse Code</Link>
            <Link to="/download" data-testid="footer-download" className="hover:text-emerald-700 font-semibold">Download Source</Link>
            <a href="#" className="hover:text-emerald-700">Docs</a>
            <a href="#" className="hover:text-emerald-700">Privacy</a>
            <a href="#" className="hover:text-emerald-700">Terms</a>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default PlatformLayout;
