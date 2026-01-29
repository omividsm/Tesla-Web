"use client";

import Link from "next/link";
import { useState } from "react";
import { HugeiconsIcon } from "@hugeicons/react";
import {
  UserCircle02Icon,
  Mail01Icon,
  LockIcon,
  Car01Icon,
  ViewIcon,
  ViewOffSlashIcon,
  GoogleIcon,
  AppleIcon,
  SmartPhone01Icon,
  Location01Icon,
  Home01Icon,
  MapPinIcon,
  Building01Icon,
} from "@hugeicons/core-free-icons";
import { useAuth } from "@/app/context/authcontext";

// Countries/States with flags
const COUNTRIES = [
  { code: "US", name: "United States", flag: "🇺🇸", states: ["California", "Texas", "New York", "Florida", "Illinois", "Pennsylvania", "Ohio", "Georgia", "North Carolina", "Michigan"] },
  { code: "CA", name: "Canada", flag: "🇨🇦", states: ["Ontario", "Quebec", "British Columbia", "Alberta", "Manitoba", "Saskatchewan", "Nova Scotia", "New Brunswick"] },
  { code: "GB", name: "United Kingdom", flag: "🇬🇧", states: ["England", "Scotland", "Wales", "Northern Ireland"] },
  { code: "DE", name: "Germany", flag: "🇩🇪", states: ["Bavaria", "Berlin", "Hamburg", "North Rhine-Westphalia", "Baden-Württemberg", "Hesse", "Saxony"] },
  { code: "FR", name: "France", flag: "🇫🇷", states: ["Île-de-France", "Provence-Alpes-Côte d'Azur", "Auvergne-Rhône-Alpes", "Nouvelle-Aquitaine", "Occitanie"] },
  { code: "AU", name: "Australia", flag: "🇦🇺", states: ["New South Wales", "Victoria", "Queensland", "Western Australia", "South Australia", "Tasmania"] },
  { code: "JP", name: "Japan", flag: "🇯🇵", states: ["Tokyo", "Osaka", "Kyoto", "Hokkaido", "Fukuoka", "Nagoya", "Sapporo"] },
  { code: "CN", name: "China", flag: "🇨🇳", states: ["Beijing", "Shanghai", "Guangdong", "Zhejiang", "Jiangsu", "Sichuan", "Hubei"] },
  { code: "IN", name: "India", flag: "🇮🇳", states: ["Maharashtra", "Delhi", "Karnataka", "Tamil Nadu", "West Bengal", "Gujarat", "Rajasthan"] },
  { code: "BR", name: "Brazil", flag: "🇧🇷", states: ["São Paulo", "Rio de Janeiro", "Minas Gerais", "Bahia", "Paraná", "Rio Grande do Sul"] },
  { code: "MX", name: "Mexico", flag: "🇲🇽", states: ["Mexico City", "Jalisco", "Nuevo León", "Guanajuato", "Puebla", "Veracruz"] },
  { code: "NG", name: "Nigeria", flag: "🇳🇬", states: ["Lagos", "Kano", "Kaduna", "Rivers", "Oyo", "Delta", "Abuja"] },
  { code: "ZA", name: "South Africa", flag: "🇿🇦", states: ["Gauteng", "Western Cape", "KwaZulu-Natal", "Eastern Cape", "Limpopo"] },
  { code: "AE", name: "UAE", flag: "🇦🇪", states: ["Dubai", "Abu Dhabi", "Sharjah", "Ajman", "Ras Al Khaimah"] },
];

export default function SignupPage() {
  const { register, loading } = useAuth();
  const [currentStep, setCurrentStep] = useState(1);
  
  // Step 1: Account Type & Basic Info
  const [intent, setIntent] = useState<"buy" | "sell">("buy");
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  
  // Step 2: Contact & Location Info
  const [phoneNumber, setPhoneNumber] = useState("");
  const [country, setCountry] = useState("");
  const [state, setState] = useState("");
  const [city, setCity] = useState("");
  const [street, setStreet] = useState("");
  const [zipCode, setZipCode] = useState("");
  const [apartmentUnit, setApartmentUnit] = useState("");
  
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState("");

  // Get states for selected country
  const selectedCountry = COUNTRIES.find(c => c.code === country);
  const availableStates = selectedCountry?.states || [];

  const validateStep1 = () => {
    if (!firstName || !lastName || !email || !password) {
      setError("Please fill all required fields.");
      return false;
    }
    
    if (password.length < 6) {
      setError("Password must be at least 6 characters.");
      return false;
    }
    
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      setError("Please enter a valid email address.");
      return false;
    }
    
    return true;
  };

  const validateStep2 = () => {
    if (!phoneNumber || !country || !state || !city || !street || !zipCode) {
      setError("Please fill all required delivery information fields.");
      return false;
    }
    
    const phoneRegex = /^[\d\s\-\+\(\)]+$/;
    if (!phoneRegex.test(phoneNumber)) {
      setError("Please enter a valid phone number.");
      return false;
    }
    
    return true;
  };

  const handleNextStep = () => {
    setError("");
    if (validateStep1()) {
      setCurrentStep(2);
    }
  };

  const handlePreviousStep = () => {
    setError("");
    setCurrentStep(1);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    
    if (!validateStep2()) {
      return;
    }

    try {
      await register(email, password, { 
        firstName, 
        lastName, 
        role: intent,
        phoneNumber,
        country: selectedCountry?.name,
        countryCode: country,
        state,
        city,
        street,
        apartmentUnit,
        zipCode,
      });
      setSuccess(true);
    } catch (err: any) {
      if (err.message?.includes("email already exists") || err.message?.includes("already registered")) {
        setError("This email is already registered. Please use a different email or sign in.");
        setCurrentStep(1); // Go back to step 1
      } else if (err.message?.includes("password")) {
        setError("Password does not meet requirements. Must be at least 6 characters.");
        setCurrentStep(1); // Go back to step 1
      } else {
        setError(err?.message || "Registration failed. Please try again.");
      }
    }
  };

  const handleGoogleVerify = async () => {
    setError("");
    const redirectUrl = process.env.NEXT_PUBLIC_GOOGLE_REDIRECT_URL;

    if (!redirectUrl) {
      setError("Google OAuth is not configured.");
      return;
    }

    try {
      // Implement Google OAuth here
    } catch (err) {
      console.error("Google OAuth error:", err);
      setError("Failed to start Google sign-in.");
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
      <main className="relative z-10 flex-grow flex items-center justify-center px-4 pb-20 py-8">
        <div className="w-full max-w-[680px] animate-in fade-in slide-in-from-bottom-8 duration-1000">
          
          {/* Progress Indicator */}
          <div className="mb-8">
            <div className="flex items-center justify-center gap-4">
              <div className="flex items-center gap-2">
                <div className={`w-10 h-10 rounded-full flex items-center justify-center font-bold text-sm transition-all ${currentStep >= 1 ? 'bg-blue-600 text-white' : 'bg-zinc-800 text-zinc-500'}`}>
                  1
                </div>
                <span className={`text-xs font-bold uppercase tracking-wider ${currentStep >= 1 ? 'text-white' : 'text-zinc-600'}`}>
                  Account Info
                </span>
              </div>
              <div className={`w-16 h-0.5 transition-all ${currentStep >= 2 ? 'bg-blue-600' : 'bg-zinc-800'}`} />
              <div className="flex items-center gap-2">
                <div className={`w-10 h-10 rounded-full flex items-center justify-center font-bold text-sm transition-all ${currentStep >= 2 ? 'bg-blue-600 text-white' : 'bg-zinc-800 text-zinc-500'}`}>
                  2
                </div>
                <span className={`text-xs font-bold uppercase tracking-wider ${currentStep >= 2 ? 'text-white' : 'text-zinc-600'}`}>
                  Delivery Info
                </span>
              </div>
            </div>
          </div>

          <form
            className="bg-zinc-900/40 backdrop-blur-2xl border border-white/10 p-8 md:p-12 rounded-[2.5rem] shadow-[0_20px_50px_rgba(0,0,0,0.5)] relative overflow-hidden"
            onSubmit={currentStep === 1 ? (e) => { e.preventDefault(); handleNextStep(); } : handleSubmit}
          >
            <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-blue-500/40 to-transparent" />

            {/* Step 1: Account Information */}
            {currentStep === 1 && (
              <div className="space-y-6">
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
                      required
                    />
                    <InputField 
                      placeholder="Last Name" 
                      value={lastName} 
                      onChange={(e: any) => setLastName(e.target.value)}
                      required
                    />
                  </div>

                  <InputField 
                    type="email" 
                    placeholder="Email Address" 
                    value={email} 
                    onChange={(e: any) => setEmail(e.target.value)} 
                    icon={Mail01Icon}
                    required
                  />
                  
                  <div className="relative group">
                    <InputField
                      type={showPassword ? "text" : "password"}
                      placeholder="Create Secure Password"
                      value={password}
                      onChange={(e: any) => setPassword(e.target.value)}
                      icon={LockIcon}
                      required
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

                  <button
                    type="submit"
                    className="w-full bg-white text-black py-5 rounded-2xl font-black text-[11px] tracking-[0.3em] uppercase hover:bg-zinc-200 transition-all active:scale-[0.97] shadow-[0_10px_20px_rgba(255,255,255,0.05)]"
                  >
                    Continue to Delivery Info
                  </button>

                  <div className="flex items-center py-4">
                    <div className="flex-grow border-t border-white/5"></div>
                    <span className="px-4 text-[9px] text-zinc-600 uppercase font-bold tracking-[0.3em]">Quick Access</span>
                    <div className="flex-grow border-t border-white/5"></div>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <SocialButton onClick={handleGoogleVerify} icon={GoogleIcon} label="Google" color="#4285F4" />
                    <SocialButton icon={AppleIcon} label="Apple" />
                  </div>
                </div>
              </div>
            )}

            {/* Step 2: Delivery Information */}
            {currentStep === 2 && (
              <div className="space-y-6">
                <div className="mb-10 text-center">
                  <h1 className="text-3xl font-bold tracking-tight mb-2 uppercase">DELIVERY INFORMATION</h1>
                  <p className="text-zinc-500 text-sm">Where should we deliver your Tesla?</p>
                </div>

                <div className="space-y-4">
                  {/* Phone Number */}
                  <InputField 
                    type="tel"
                    placeholder="Phone Number (e.g., +1 234 567 8900)" 
                    value={phoneNumber} 
                    onChange={(e: any) => setPhoneNumber(e.target.value)} 
                    icon={SmartPhone01Icon}
                    required
                  />

                  {/* Country Selection */}
                  <SelectField
                    value={country}
                    onChange={(e: any) => {
                      setCountry(e.target.value);
                      setState(""); // Reset state when country changes
                    }}
                    icon={Location01Icon}
                    required
                  >
                    <option value="">Select Country</option>
                    {COUNTRIES.map((c) => (
                      <option key={c.code} value={c.code}>
                        {c.flag} {c.name}
                      </option>
                    ))}
                  </SelectField>

                  {/* State Selection */}
                  <SelectField
                    value={state}
                    onChange={(e: any) => setState(e.target.value)}
                    icon={Building01Icon}
                    disabled={!country}
                    required
                  >
                    <option value="">Select State/Province</option>
                    {availableStates.map((s) => (
                      <option key={s} value={s}>
                        {s}
                      </option>
                    ))}
                  </SelectField>

                  {/* City */}
                  <InputField 
                    placeholder="City" 
                    value={city} 
                    onChange={(e: any) => setCity(e.target.value)} 
                    icon={Home01Icon}
                    required
                  />

                  {/* Street Address */}
                  <InputField 
                    placeholder="Street Address" 
                    value={street} 
                    onChange={(e: any) => setStreet(e.target.value)} 
                    icon={MapPinIcon}
                    required
                  />

                  {/* Apartment/Unit (Optional) & Zip Code */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <InputField 
                      placeholder="Apartment/Unit (Optional)" 
                      value={apartmentUnit} 
                      onChange={(e: any) => setApartmentUnit(e.target.value)}
                    />
                    <InputField 
                      placeholder="ZIP/Postal Code" 
                      value={zipCode} 
                      onChange={(e: any) => setZipCode(e.target.value)}
                      required
                    />
                  </div>

                  {error && <p className="text-red-400 text-[11px] font-bold text-center bg-red-500/10 py-3 rounded-xl border border-red-500/20 uppercase tracking-widest">{error}</p>}
                  {success && <p className="text-blue-400 text-[11px] font-bold text-center bg-blue-400/10 py-3 rounded-xl border border-blue-400/20 uppercase tracking-widest">Registration Complete! Redirecting...</p>}

                  <div className="grid grid-cols-2 gap-4">
                    <button
                      type="button"
                      onClick={handlePreviousStep}
                      className="bg-zinc-800 text-white py-5 rounded-2xl font-black text-[11px] tracking-[0.3em] uppercase hover:bg-zinc-700 transition-all active:scale-[0.97] border border-white/10"
                    >
                      Back
                    </button>
                    <button
                      type="submit"
                      disabled={loading || success}
                      className="bg-white text-black py-5 rounded-2xl font-black text-[11px] tracking-[0.3em] uppercase hover:bg-zinc-200 transition-all active:scale-[0.97] shadow-[0_10px_20px_rgba(255,255,255,0.05)] disabled:opacity-50"
                    >
                      {loading ? "Creating Account..." : "Create Account"}
                    </button>
                  </div>
                </div>
              </div>
            )}
          </form>

          {/* Additional Info */}
          <p className="text-center text-zinc-600 text-[10px] mt-6 uppercase tracking-widest">
            By creating an account, you agree to our{" "}
            <Link href="/terms" className="text-blue-500 hover:text-blue-400 transition-colors">
              Terms of Service
            </Link>{" "}
            and{" "}
            <Link href="/privacy" className="text-blue-500 hover:text-blue-400 transition-colors">
              Privacy Policy
            </Link>
          </p>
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
        className={`w-full bg-white/[0.03] border border-zinc-800 rounded-2xl ${Icon ? 'pl-12' : 'px-4'} pr-4 py-4 text-sm font-medium placeholder:text-zinc-700 outline-none transition-all focus:border-blue-500/60 focus:bg-white/[0.06] focus:ring-4 focus:ring-blue-500/5 disabled:opacity-50 disabled:cursor-not-allowed`}
      />
    </div>
  );
}

function SelectField({ icon: Icon, children, ...props }: any) {
  return (
    <div className="relative w-full group">
      {Icon && (
        <div className="absolute inset-y-0 left-0 flex items-center pl-4 pointer-events-none text-zinc-600 group-focus-within:text-blue-500 transition-colors z-10">
          <HugeiconsIcon icon={Icon} size={18} />
        </div>
      )}
      <select
        {...props}
        className={`w-full bg-white/[0.03] border border-zinc-800 rounded-2xl ${Icon ? 'pl-12' : 'px-4'} pr-10 py-4 text-sm font-medium outline-none transition-all focus:border-blue-500/60 focus:bg-white/[0.06] focus:ring-4 focus:ring-blue-500/5 disabled:opacity-50 disabled:cursor-not-allowed appearance-none cursor-pointer`}
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' fill='none' viewBox='0 0 24 24' stroke='%23666'%3E%3Cpath stroke-linecap='round' stroke-linejoin='round' stroke-width='2' d='M19 9l-7 7-7-7'%3E%3C/path%3E%3C/svg%3E")`,
          backgroundRepeat: 'no-repeat',
          backgroundPosition: 'right 1rem center',
          backgroundSize: '1.25rem',
        }}
      >
        {children}
      </select>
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