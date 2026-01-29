
"use client";

import Link from "next/link";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { HugeiconsIcon } from "@hugeicons/react";
import {
  UserCircle02Icon,
  Mail01Icon,
  LockIcon,
  Car01Icon,
  ViewIcon,
  ViewOffSlashIcon,
  GoogleIcon,
  AppleIcon
} from "@hugeicons/core-free-icons";
import { useAuth } from "@/app/context/authcontext";

export default function SignupPage() {
  const router = useRouter(); // Init router
  const { register, loading, loginWithGoogle, loginWithApple } = useAuth();
  const [intent, setIntent] = useState<"buy" | "sell">("buy");
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    
    // Validate fields
    if (!firstName || !lastName || !email || !password) {
      setError("Please fill all required fields.");
      return;
    }
    
    if (password.length < 6) {
      setError("Password must be at least 6 characters.");
      return;
    }

    try {
      await register(email, password, { firstName, lastName, role: intent });
      setSuccess(true);
      
      // Redirect after short delay
      setTimeout(() => {
        if (intent === 'sell') {
          router.push("/admin");
        } else {
          router.push("/");
        }
      }, 1500);
      
    } catch (err: any) {
      if (err.message?.includes("email already exists") || err.message?.includes("already registered")) {
        setError("This email is already registered. Please use a different email or sign in.");
      } else if (err.message?.includes("password")) {
        setError("Password does not meet requirements. Must be at least 6 characters.");
      } else {
        setError(err?.message || "Registration failed. Please try again.");
      }
    }
  };

  const handleGoogleAuth = async () => {
    setError("");
    try {
      await loginWithGoogle(intent);
    } catch (err: any) {
      setError(err?.message || "Google sign-in is being configured. Please use email signup for now.");
    }
  };

  const handleAppleAuth = async () => {
    setError("");
    try {
      await loginWithApple(intent);
    } catch (err: any) {
      setError(err?.message || "Apple sign-in is being configured. Please use email signup for now.");
    }
  };

  return (
    <div className="relative min-h-screen w-full bg-[#050505] text-white flex flex-col overflow-x-hidden selection:bg-blue-500/30">
      
      {/* Background System */}
      <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none">
        <div className="absolute inset-0 bg-gradient-to-b from-blue-900/10 via-transparent to-black" />
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff05_1px,transparent_1px),linear-gradient(to_bottom,#ffffff05_1px,transparent_1px)] bg-[size:45px_45px] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_50%,#000_70%,transparent_100%)]" />
        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-[0.03]" />
        <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] bg-blue-600/10 blur-[120px] rounded-full" />
      </div>

      {/* Header */}
      <header className="relative z-10 px-8 py-10 flex justify-between items-center">
        <Link href="/" className="group flex items-center gap-2">
          <div className="w-6 h-6 bg-white rounded-full flex items-center justify-center group-hover:bg-blue-500 transition-colors">
            <div className="w-2 h-2 bg-black rounded-full" />
          </div>
          <span className="text-[14px] font-black tracking-[0.7em] uppercase">Tesla</span>
        </Link>
        <Link href="/auth/login" className="text-[10px] font-bold text-zinc-500 uppercase tracking-widest hover:text-white transition-colors">
          Sign In
        </Link>
      </header>

      {/* Main Container */}
      <main className="relative z-10 flex-grow flex items-center justify-center px-4 pb-20">
        <div className="w-full max-w-[520px] animate-in fade-in slide-in-from-bottom-8 duration-1000">
          
          <form
            className="bg-zinc-900/40 backdrop-blur-2xl border border-white/10 p-8 md:p-12 rounded-[2.5rem] shadow-[0_20px_50px_rgba(0,0,0,0.5)] relative overflow-hidden"
            onSubmit={handleSubmit}
          >
            <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-blue-500/40 to-transparent" />

            <div className="mb-10 text-center">
              <h1 className="text-3xl font-bold tracking-tight mb-2 uppercase">CREATE ACCOUNT</h1>
              <p className="text-zinc-500 text-sm">Join the sustainable transport ecosystem.</p>
            </div>

            <div className="grid grid-cols-2 gap-4 mb-8">
              <IntentCard active={intent === "buy"} onClick={() => setIntent("buy")} label="Buy" icon={Car01Icon} />
              <IntentCard active={intent === "sell"} onClick={() => setIntent("sell")} label="Sell" icon={Car01Icon} />
            </div>

            <div className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <InputField 
                  placeholder="First Name" 
                  value={firstName} 
                  onChange={(e: any) => setFirstName(e.target.value)} 
                  icon={UserCircle02Icon} 
                />
                <InputField 
                  placeholder="Last Name" 
                  value={lastName} 
                  onChange={(e: any) => setLastName(e.target.value)} 
                />
              </div>

              <InputField 
                type="email" 
                placeholder="Email Address" 
                value={email} 
                onChange={(e: any) => setEmail(e.target.value)} 
                icon={Mail01Icon} 
              />
              
              <div className="relative group">
                <InputField
                  type={showPassword ? "text" : "password"}
                  placeholder="Create Secure Password"
                  value={password}
                  onChange={(e: any) => setPassword(e.target.value)}
                  icon={LockIcon}
                />
                <button 
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-zinc-600 hover:text-white transition-colors"
                >
                  <HugeiconsIcon icon={showPassword ? ViewOffSlashIcon : ViewIcon} size={18} />
                </button>
              </div>

              {error && <p className="text-red-400 text-[11px] font-bold text-center bg-red-500/10 py-3 rounded-xl border border-red-500/20 uppercase tracking-widest">{error}</p>}
              {success && <p className="text-blue-400 text-[11px] font-bold text-center bg-blue-400/10 py-3 rounded-xl border border-blue-400/20 uppercase tracking-widest">Initialization Complete</p>}

              <button
                type="submit"
                disabled={loading || success}
                className="w-full bg-white text-black py-5 rounded-2xl font-black text-[11px] tracking-[0.3em] uppercase hover:bg-zinc-200 transition-all active:scale-[0.97] shadow-[0_10px_20px_rgba(255,255,255,0.05)] disabled:opacity-50"
              >
                {loading ? "Creating Account..." : "Create Account"}
              </button>

              <div className="flex items-center py-4">
                <div className="flex-grow border-t border-white/5"></div>
                <span className="px-4 text-[9px] text-zinc-600 uppercase font-bold tracking-[0.3em]">Quick Access</span>
                <div className="flex-grow border-t border-white/5"></div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <SocialButton onClick={handleGoogleAuth} icon={GoogleIcon} label="Google" color="#4285F4" />
                <SocialButton onClick={handleAppleAuth} icon={AppleIcon} label="Apple" />
              </div>
            </div>
          </form>
        </div>
      </main>
    </div>
  );
}

/* --- COMPONENTS --- */

function IntentCard({ active, onClick, label, icon: Icon }: any) {
  return (
    <div
      onClick={onClick}
      className={`relative p-5 rounded-3xl border transition-all cursor-pointer group flex flex-col items-center gap-2 ${
        active ? "border-blue-500/50 bg-blue-500/5" : "border-white/10 bg-white/[0.02] hover:border-white/20"
      }`}
    >
      <div className={`p-3 rounded-2xl transition-all ${active ? "bg-blue-600 text-white" : "bg-white/5 text-zinc-500"}`}>
        <HugeiconsIcon icon={Icon} size={22} />
      </div>
      <p className={`text-[10px] font-black uppercase tracking-widest ${active ? "text-blue-400" : "text-zinc-500"}`}>{label}</p>
    </div>
  );
}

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
        className={`w-full bg-white/[0.03] border border-zinc-800 rounded-2xl ${Icon ? 'pl-12' : 'px-4'} pr-4 py-4 text-sm font-medium placeholder:text-zinc-700 outline-none transition-all focus:border-blue-500/60 focus:bg-white/[0.06] focus:ring-4 focus:ring-blue-500/5`}
      />
    </div>
  );
}

function SocialButton({ icon: Icon, label, color, onClick }: any) {
  return (
    <button onClick={onClick} type="button" className="flex items-center justify-center gap-2 bg-white/[0.02] border border-zinc-800 py-3.5 rounded-2xl hover:bg-white/5 hover:border-white/20 transition-all active:scale-95 group">
      <HugeiconsIcon icon={Icon} size={18} color={color || "white"} />
      <span className="text-[10px] font-bold uppercase tracking-widest text-zinc-400 group-hover:text-white transition-colors">{label}</span>
    </button>
  );
}

 /* 🔐 UPDATED GOOGLE OAUTH LOGIC */

