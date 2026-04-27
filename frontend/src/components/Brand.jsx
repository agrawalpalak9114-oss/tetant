import React from "react";
import { Link } from "react-router-dom";

export const Brand = ({ compact = false, className = "" }) => (
  <Link to="/" data-testid="brand-link" className={`flex items-center gap-2 ${className}`}>
    <span className="relative flex h-8 w-8 items-center justify-center rounded-xl bg-gradient-to-br from-emerald-500 to-green-600 shadow-sm">
      <span className="absolute h-3 w-3 rounded-full bg-white/90" />
      <span className="absolute bottom-1.5 right-1.5 h-1.5 w-1.5 rounded-full bg-emerald-200" />
    </span>
    {!compact && <span className="text-lg font-extrabold tracking-tight text-neutral-900">MyPlatform</span>}
  </Link>
);

export default Brand;
