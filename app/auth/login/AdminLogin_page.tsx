"use client";

import Link from "next/link";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { HugeiconsIcon } from "@hugeicons/react";
import {
  Mail01Icon,
  LockIcon,
  GoogleIcon,
  AppleIcon,
  ViewIcon,
  ViewOffSlashIcon,
  FingerPrintIcon,
} from "@hugeicons/core-free-icons";
import { useAuth } from "@/app/context/authcontext";
import { api } from "@/app/services/api";

export default function AdminLogin_page() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const { login, loginWithGoogle, loginWithApple } = useAuth();
  
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setLoading(true); // Start loading

    if (!email.trim() || !password) {
      setError("Please enter your credentials");
      setLoading(false);
      return;
    }

    try {
      await login(email.trim(), password);
      
      // Determine efficient redirect based on role
      const currentUser = await api.auth.getCurrentUser();
      const user = currentUser as any;
      if (user?.data?.role === 'sell' || user?.role === 'sell') {
        router.push("/admin");
      } else {
        router.push("/"); // Buyers go to shop
      }
    } catch (err) {
      setError("Invalid email or password.");
      console.error("Error signing in:", err);
      setLoading(false); // Stop loading only on error
    }
  };

  const handleGoogleAuth = async () => {
    setError("");
    try {
      await loginWithGoogle("sell"); // Default to sell role for admin login
    } catch (err: any) {
      setError(err?.message || "Google sign-in is being configured. Please use email login for now.");
    }
  };

  const handleAppleAuth = async () => {
    setError("");
    try {
      await loginWithApple("sell"); // Default to sell role for admin login
    } catch (err: any) {
      setError(err?.message || "Apple sign-in is being configured. Please use email login for now.");
    }
  };

  return (

      <div className="relative min-h-screen w-full bg-[#050505] text-white flex flex-col overflow-x-hidden selection:bg-blue-500/30">
      
      {/* --- SHARED BACKGROUND SYSTEM --- */}
      <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none">
        <div className="absolute inset-0 bg-gradient-to-b from-blue-900/10 via-transparent to-black" />
        
        {/* Technical Grid Pattern */}
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff05_1px,transparent_1px),linear-gradient(to_bottom,#ffffff05_1px,transparent_1px)] bg-[size:45px_45px] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_50%,#000_70%,transparent_100%)]" />
        
        {/* Carbon Fiber Texture */}
        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-[0.03]" />
        
        {/* Ambient Glows */}
        <div className="absolute top-[-10%] right-[-10%] w-[50%] h-[50%] bg-blue-600/10 blur-[120px] rounded-full" />
      </div>

      {/* Header */}
      <header className="relative z-10 px-8 py-10 flex justify-between items-center">
        <Link href="/" className="group flex items-center gap-2">
          <div className="w-6 h-6 bg-white rounded-full flex items-center justify-center group-hover:bg-blue-500 transition-colors">
            <div className="w-2 h-2 bg-black rounded-full" />
          </div>
          <span className="text-[14px] font-black tracking-[0.7em] uppercase">Tesla</span>
        </Link>
        <Link href="/auth/signup" className="text-[10px] font-bold text-zinc-500 uppercase tracking-widest hover:text-white transition-colors">
          New Account
        </Link>
      </header>

      {/* Login Card */}
      <main className="relative z-10 flex-grow flex items-center justify-center px-4 pb-20">
        <div className="w-full max-w-[460px] animate-in fade-in slide-in-from-bottom-8 duration-1000">
          
          <form
            className="bg-zinc-900/40 backdrop-blur-2xl border border-white/10 p-8 md:p-12 rounded-[2.5rem] shadow-[0_20px_50px_rgba(0,0,0,0.5)] relative overflow-hidden"
            onSubmit={handleSubmit}
          >
            {/* Subtle Top Inner Glow */}
            <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-blue-500/40 to-transparent" />

            <div className="mb-10 text-center">
              <div className="inline-flex p-4 rounded-3xl bg-blue-600/10 border border-blue-500/20 mb-6">
                <HugeiconsIcon icon={FingerPrintIcon} size={32} className="text-blue-500" />
              </div>
              <h1 className="text-3xl font-bold tracking-tight mb-2">System Access</h1>
              <p className="text-zinc-500 text-sm">Verify your identity to manage fleet operations.</p>
            </div>

            <div className="space-y-4">
              <InputField 
                type="email" 
                placeholder="Email Address" 
                value={email} 
                onChange={(e: React.ChangeEvent<HTMLInputElement>) => setEmail(e.target.value)} 
                icon={Mail01Icon} 
                disabled={loading} 
              />

              <div className="relative group">
                <InputField 
                  type={showPassword ? "text" : "password"} 
                  placeholder="Password" 
                  value={password} 
                  onChange={(e: any) => setPassword(e.target.value)} 
                  icon={LockIcon} 
                  disabled={loading} 
                />
                <button 
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-zinc-600 hover:text-white transition-colors"
                >
                  <HugeiconsIcon icon={showPassword ? ViewOffSlashIcon : ViewIcon} size={18} />
                </button>
              </div>

              <div className="flex justify-end pt-1">
                <Link href="/forgot-password" className="text-[10px] font-bold text-zinc-600 uppercase tracking-widest hover:text-blue-400 transition-colors">
                  Reset Password
                </Link>
              </div>

              {error && (
                <p className="text-red-400 text-xs font-bold text-center bg-red-500/10 py-3 rounded-xl border border-red-500/20">
                  {error}
                </p>
              )}

              <button
                type="submit"
                disabled={loading}
                className="w-full bg-white text-black py-5 rounded-2xl font-black text-[11px] tracking-[0.3em] uppercase hover:bg-zinc-200 transition-all mt-4 active:scale-[0.97] shadow-[0_10px_20px_rgba(255,255,255,0.05)]"
              >
                {loading ? "Verifying..." : "Authorize Login"}
              </button>
            </div>

            {/* Quick Access Divider */}
            <div className="flex items-center my-10">
              <div className="flex-grow border-t border-white/5"></div>
              <span className="px-4 text-[9px] text-zinc-600 uppercase font-bold tracking-[0.3em]">Quick Link</span>
              <div className="flex-grow border-t border-white/5"></div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <SocialButton onClick={handleGoogleAuth} icon={GoogleIcon} label="Google" color="#4285F4" />
              <SocialButton onClick={handleAppleAuth} icon={AppleIcon} label="Apple" />
            </div>
          </form>
        </div>
      </main>

      <footer className="relative z-10 py-8 opacity-30 hover:opacity-100 transition-opacity">
        <div className="flex flex-wrap justify-center gap-6 text-[10px] font-bold text-zinc-500 uppercase tracking-[0.2em]">
          <span>Tesla © 2026</span>
          <Link href="#">Support</Link>
          <Link href="#">Privacy</Link>
        </div>
      </footer>
    </div>
  );
}

/* --- REUSABLE UI COMPONENTS (Synced with Signup) --- */

function InputField({ icon: Icon, ...props }: any) {
  return (
    <div className="relative w-full group">
      {Icon && (
        <div className="absolute inset-y-0 left-0 flex items-center pl-4 pointer-events-none text-zinc-600 group-focus-within:text-blue-500 transition-colors">
          <HugeiconsIcon icon={Icon} size={18} />
        </div>
      )}
      <input
        {...props}
        className={`
          w-full bg-white/[0.03] 
          border border-zinc-800 
          rounded-2xl 
          ${Icon ? 'pl-12' : 'px-4'} pr-4 py-4 
          text-sm font-medium
          placeholder:text-zinc-700 
          outline-none 
          transition-all 
          focus:border-blue-500/60 
          focus:bg-white/[0.06] 
          focus:ring-4 focus:ring-blue-500/5
        `}
      />
    </div>
  );
}

function SocialButton({ icon: Icon, label, color }: any) {
  return (
    <button type="button" className="flex items-center justify-center gap-2 bg-white/[0.02] border border-zinc-800 py-3.5 rounded-2xl hover:bg-white/5 hover:border-white/20 transition-all active:scale-95 group">
      <HugeiconsIcon icon={Icon} size={18} color={color || "white"} className="group-hover:scale-110 transition-transform" />
      <span className="text-[10px] font-bold uppercase tracking-widest text-zinc-400 group-hover:text-white transition-colors">{label}</span>
    </button>
  );
}