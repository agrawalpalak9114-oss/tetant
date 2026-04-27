import React, { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { toast } from "sonner";
import { useApp } from "@/context/AppContext";
import { Phone, ArrowRight } from "lucide-react";

const Login = () => {
  const { login } = useApp();
  const nav = useNavigate();
  const [phone, setPhone] = useState("");
  const [tenantId, setTenantId] = useState("");
  const [otpStep, setOtpStep] = useState(false);
  const [otp, setOtp] = useState("");

  const sendOtp = (e) => {
    e.preventDefault();
    if (!phone.trim()) { toast.error("Enter your phone or email"); return; }
    toast.success("OTP sent: use 1234 for demo");
    setOtpStep(true);
  };
  const verify = (e) => {
    e.preventDefault();
    if (otp !== "1234") { toast.error("Invalid OTP. Use 1234 for demo."); return; }
    login(phone);
    toast.success("Welcome back!");
    nav("/dashboard");
  };

  return (
    <div data-testid="login-page" className="min-h-[80vh] py-14">
      <div className="mx-auto max-w-md px-6">
        <Link to="/" className="text-sm text-neutral-500 hover:text-emerald-700">← Back to home</Link>
        <div className="mt-6 card-soft rounded-2xl p-8">
          <h1 className="text-3xl font-extrabold tracking-tight">Welcome back</h1>
          <p className="mt-1 text-sm text-neutral-600">Log in to manage your websites.</p>

          {!otpStep ? (
            <form onSubmit={sendOtp} className="mt-8 space-y-4">
              <div>
                <Label htmlFor="phone">Phone or email</Label>
                <div className="mt-1.5 relative">
                  <Phone className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-neutral-400" />
                  <Input id="phone" data-testid="input-login-phone" value={phone} onChange={e=>setPhone(e.target.value)} placeholder="+1 555 0100" className="pl-9 h-11" />
                </div>
              </div>
              <div>
                <Label htmlFor="tid">Tenant ID (optional)</Label>
                <Input id="tid" data-testid="input-login-tenant" value={tenantId} onChange={e=>setTenantId(e.target.value)} placeholder="e.g. greenfield" className="mt-1.5 h-11" />
              </div>
              <Button type="submit" data-testid="btn-send-otp" className="w-full rounded-full bg-emerald-600 hover:bg-emerald-700 h-11">
                Send OTP <ArrowRight className="ml-1 h-4 w-4" />
              </Button>
            </form>
          ) : (
            <form onSubmit={verify} className="mt-8 space-y-4">
              <div>
                <Label htmlFor="otp">Enter OTP</Label>
                <Input id="otp" data-testid="input-otp" value={otp} onChange={e=>setOtp(e.target.value)} placeholder="1234" maxLength={4} className="mt-1.5 h-11 tracking-[0.6em] text-center text-lg" />
                <p className="mt-2 text-xs text-neutral-500">Demo OTP: <b>1234</b></p>
              </div>
              <Button type="submit" data-testid="btn-verify-otp" className="w-full rounded-full bg-emerald-600 hover:bg-emerald-700 h-11">Verify & log in</Button>
              <button type="button" onClick={()=>setOtpStep(false)} className="w-full text-xs text-neutral-500 hover:text-emerald-700">Change number</button>
            </form>
          )}

          <p className="mt-8 text-sm text-center text-neutral-600">
            Don't have an account? <Link to="/register" data-testid="login-to-register" className="font-semibold text-emerald-700">Create one</Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Login;
