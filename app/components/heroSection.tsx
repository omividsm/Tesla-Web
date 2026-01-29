"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { HugeiconsIcon } from "@hugeicons/react";
import { 
  ArrowDown01Icon,
  PlayIcon,
  Lightning,
  BatteryChargingIcon,
  SpeedTrain01Icon,
} from "@hugeicons/core-free-icons";

export default function Hero() {
  const [scrollY, setScrollY] = useState(0);

  useEffect(() => {
    const handleScroll = () => setScrollY(window.scrollY);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div className="relative h-screen w-full overflow-hidden bg-black">
      {/* Background Image with Parallax */}
      <div 
        className="absolute inset-0 bg-cover bg-center transition-transform duration-100"
        style={{
          backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuCXpAdHrL_0AVXJZYC_g4EGNSu8PCD_jHg0SHLQ-dCEw_7fX-4wOFz_cSLkTHWVZ8QgP8mWZcddKwpQlPW_xnh0iW4GKjzXB44LHEFSyTY59XoL3tigVHrTUsN7G010OFv-FwHwU7JPL-kygv6LTCKYTFCLShqfutWMGpAMlGqHxpHraXzNrlWd94ZHmncFx8KG9wSdEkqKQt1ju_Z81Vhh4bl1UCfs9gTE3lK98MCvoOOknErAyl0jbmGCgj9kPCJzQolOlt9ujAY3')",
          transform: `translateY(${scrollY * 0.5}px)`,
        }}
      >
        {/* Gradient Overlays */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-transparent to-black/80" />
        <div className="absolute inset-0 bg-gradient-to-r from-black/40 via-transparent to-black/40" />
      </div>

      {/* Content */}
      <div className="relative h-full flex flex-col items-center justify-center text-center px-4 z-10">
        {/* Main Heading with Animation */}
        <div className="mb-8 space-y-4">
          <h1 className="text-white text-6xl md:text-8xl lg:text-[120px] font-black tracking-tighter leading-none uppercase drop-shadow-2xl animate-fade-in">
            CYBERTRUCK
          </h1>
          <div className="h-1 w-32 bg-gradient-to-r from-transparent via-blue-500 to-transparent mx-auto" />
        </div>

        {/* Subtitle */}
        <p className="text-white/90 text-xl md:text-2xl font-light max-w-3xl mb-3 leading-relaxed animate-slide-up">
          Better utility than a truck with more performance than a sports car
        </p>
        <p className="text-blue-400 text-sm md:text-base font-medium uppercase tracking-[0.3em] mb-12 animate-slide-up-delayed">
          Experience the Future of Durability
        </p>

        {/* Stats Row */}
        <div className="flex flex-wrap justify-center gap-8 mb-12 animate-fade-in-delayed">
          <StatBadge icon={Lightning} value="1,020" label="Peak HP" />
          <StatBadge icon={BatteryChargingIcon} value="500+" label="Mile Range" />
          <StatBadge icon={SpeedTrain01Icon} value="2.6s" label="0-60 MPH" />
        </div>

        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto mb-12">
          <Link href="/products">
            <button className="group relative bg-white text-black min-w-[220px] h-14 rounded-lg px-10 font-bold text-sm tracking-wider transition-all duration-300 hover:bg-blue-600 hover:text-white overflow-hidden shadow-2xl">
              <span className="relative z-10 flex items-center justify-center gap-2">
                ORDER NOW
                <span className="group-hover:translate-x-1 transition-transform">→</span>
              </span>
              <div className="absolute inset-0 bg-gradient-to-r from-blue-600 to-blue-700 transform scale-x-0 group-hover:scale-x-100 transition-transform origin-left" />
            </button>
          </Link>
          
          <button className="group relative bg-transparent text-white border-2 border-white/30 backdrop-blur-sm min-w-[220px] h-14 rounded-lg px-10 font-bold text-sm tracking-wider transition-all duration-300 hover:bg-white/10 hover:border-white/60">
            <span className="flex items-center justify-center gap-3">
              <HugeiconsIcon icon={PlayIcon} size={18} />
              WATCH FILM
            </span>
          </button>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
          <HugeiconsIcon icon={ArrowDown01Icon} size={32} className="text-white/60" />
        </div>
      </div>

      {/* Animated Grid Background */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.02)_1px,transparent_1px)] bg-[size:50px_50px] pointer-events-none" />

      {/* CSS Animations */}
      <style jsx>{`
        @keyframes fade-in {
          from {
            opacity: 0;
            transform: translateY(-20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes slide-up {
          from {
            opacity: 0;
            transform: translateY(30px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        .animate-fade-in {
          animation: fade-in 1s ease-out;
        }

        .animate-slide-up {
          animation: slide-up 1s ease-out 0.3s both;
        }

        .animate-slide-up-delayed {
          animation: slide-up 1s ease-out 0.5s both;
        }

        .animate-fade-in-delayed {
          animation: fade-in 1s ease-out 0.7s both;
        }
      `}</style>
    </div>
  );
}

function StatBadge({ icon, value, label }: { icon: any; value: string; label: string }) {
  return (
    <div className="flex flex-col items-center gap-2 px-6 py-4 bg-black/40 backdrop-blur-md rounded-xl border border-white/10 hover:border-blue-500/50 transition-all duration-300 group">
      <div className="p-2 bg-blue-500/20 rounded-lg group-hover:bg-blue-500/30 transition-colors">
        <HugeiconsIcon icon={icon} size={24} className="text-blue-400" />
      </div>
      <div className="text-center">
        <p className="text-white text-2xl font-bold">{value}</p>
        <p className="text-white/60 text-xs uppercase tracking-wider">{label}</p>
      </div>
    </div>
  );
}
