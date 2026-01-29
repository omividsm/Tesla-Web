"use client";
import Link from "next/link";
import { HugeiconsIcon } from "@hugeicons/react";
import {
  Car01Icon,
  ZapIcon,
  Alert01Icon,
  ArrowRight01Icon,
  Home01Icon,
  Search01Icon,
} from "@hugeicons/core-free-icons";
import { useEffect, useState } from "react";

export default function NotFound() {
  const [glitch, setGlitch] = useState(false);
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });

  // Glitch effect
  useEffect(() => {
    const interval = setInterval(() => {
      setGlitch(true);
      setTimeout(() => setGlitch(false), 200);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  // Track mouse for parallax effect
  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePosition({
        x: (e.clientX / window.innerWidth - 0.5) * 20,
        y: (e.clientY / window.innerHeight - 0.5) * 20,
      });
    };
    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  return (
    <div className="relative min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-black overflow-hidden flex items-center justify-center">
      {/* Animated Grid Background */}
      <div className="absolute inset-0 opacity-20">
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#4f4f4f2e_1px,transparent_1px),linear-gradient(to_bottom,#4f4f4f2e_1px,transparent_1px)] bg-[size:64px_64px] animate-grid-scroll" />
      </div>

      {/* Floating Particles */}
      <div className="absolute inset-0 overflow-hidden">
        {[...Array(20)].map((_, i) => (
          <div
            key={i}
            className="absolute w-1 h-1 bg-cyan-400/30 rounded-full animate-float"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 5}s`,
              animationDuration: `${5 + Math.random() * 10}s`,
            }}
          />
        ))}
      </div>

      {/* Gradient Orbs */}
      <div
        className="absolute top-1/4 -left-48 w-96 h-96 bg-cyan-500/20 rounded-full blur-3xl animate-pulse-slow"
        style={{
          transform: `translate(${mousePosition.x}px, ${mousePosition.y}px)`,
        }}
      />
      <div
        className="absolute bottom-1/4 -right-48 w-96 h-96 bg-purple-500/20 rounded-full blur-3xl animate-pulse-slow"
        style={{
          transform: `translate(${-mousePosition.x}px, ${-mousePosition.y}px)`,
          animationDelay: "1s",
        }}
      />

      {/* Main Content Container */}
      <div className="relative z-10 max-w-4xl mx-auto px-6 text-center">
        {/* Glitch 404 */}
        <div className="relative mb-8">
          <h1
            className={`text-[12rem] md:text-[16rem] font-black leading-none tracking-tighter transition-all duration-100 ${
              glitch ? "glitch-text" : ""
            }`}
            style={{
              background: "linear-gradient(to right, #06b6d4, #8b5cf6, #06b6d4)",
              backgroundSize: "200% auto",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              backgroundClip: "text",
              animation: "gradient-shift 3s ease infinite",
            }}
          >
            404
          </h1>
          
          {/* Cybertruck Icon */}
          <div className="absolute inset-0 flex items-center justify-center opacity-10">
            <HugeiconsIcon
              icon={Car01Icon}
              className="w-64 h-64 md:w-96 md:h-96 text-cyan-400 animate-spin-slow"
            />
          </div>
        </div>

        {/* Error Card */}
        <div className="relative backdrop-blur-xl bg-white/5 border border-white/10 rounded-3xl p-8 md:p-12 shadow-2xl mb-8 hover:border-cyan-400/50 transition-all duration-300 group">
          {/* Alert Icon */}
          <div className="inline-flex items-center justify-center w-16 h-16 mb-6 rounded-2xl bg-gradient-to-br from-cyan-400/20 to-purple-500/20 border border-cyan-400/30 group-hover:scale-110 transition-transform duration-300">
            <HugeiconsIcon
              icon={Alert01Icon}
              className="w-8 h-8 text-cyan-400 animate-pulse"
            />
          </div>

          {/* Title */}
          <h2 className="text-3xl md:text-5xl font-bold text-white mb-4 tracking-tight">
            Lost in the <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-purple-500">Cyberverse</span>
          </h2>

          {/* Description */}
          <p className="text-lg md:text-xl text-slate-300 max-w-2xl mx-auto leading-relaxed">
            This page has activated <span className="text-cyan-400 font-semibold">Ludicrous Mode</span> and disappeared into the digital void. Even our most advanced autopilot systems couldn't track it down.
          </p>

          {/* Stats */}
          <div className="grid grid-cols-3 gap-4 mt-8 pt-8 border-t border-white/10">
            <div>
              <div className="text-2xl font-bold text-cyan-400">0 mph</div>
              <div className="text-sm text-slate-400">Current Speed</div>
            </div>
            <div>
              <div className="text-2xl font-bold text-purple-400">404</div>
              <div className="text-sm text-slate-400">Error Code</div>
            </div>
            <div>
              <div className="text-2xl font-bold text-rose-400">∞</div>
              <div className="text-sm text-slate-400">Distance Away</div>
            </div>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
          <Link
            href="/"
            className="group relative inline-flex items-center gap-3 px-8 py-4 bg-gradient-to-r from-cyan-500 to-cyan-600 text-white font-semibold rounded-2xl hover:from-cyan-400 hover:to-cyan-500 transition-all duration-300 shadow-lg shadow-cyan-500/50 hover:shadow-cyan-500/75 hover:scale-105"
          >
            <HugeiconsIcon icon={Home01Icon} className="w-5 h-5" />
            <span>Return Home</span>
            <HugeiconsIcon
              icon={ArrowRight01Icon}
              className="w-5 h-5 group-hover:translate-x-1 transition-transform duration-300"
            />
          </Link>

          <button
            onClick={() => window.history.back()}
            className="group relative inline-flex items-center gap-3 px-8 py-4 bg-white/5 backdrop-blur-sm border border-white/10 text-white font-semibold rounded-2xl hover:bg-white/10 hover:border-cyan-400/50 transition-all duration-300 hover:scale-105"
          >
            <HugeiconsIcon icon={Search01Icon} className="w-5 h-5" />
            <span>Go Back</span>
          </button>
        </div>

        {/* Fun Footer */}
        <div className="mt-12 flex items-center justify-center gap-2 text-slate-500">
          <HugeiconsIcon icon={ZapIcon} className="w-4 h-4 text-yellow-400 animate-pulse" />
          <p className="text-sm font-mono">
            Error 404: Page lost at 420 mph in cyberspace
          </p>
          <HugeiconsIcon icon={ZapIcon} className="w-4 h-4 text-yellow-400 animate-pulse" />
        </div>
      </div>

      {/* CSS Animations */}
      <style jsx>{`
        @keyframes gradient-shift {
          0%, 100% {
            background-position: 0% 50%;
          }
          50% {
            background-position: 100% 50%;
          }
        }

        @keyframes grid-scroll {
          0% {
            transform: translateY(0);
          }
          100% {
            transform: translateY(64px);
          }
        }

        @keyframes float {
          0%, 100% {
            transform: translateY(0) translateX(0);
            opacity: 0;
          }
          50% {
            opacity: 1;
          }
          100% {
            transform: translateY(-100vh) translateX(50px);
            opacity: 0;
          }
        }

        .animate-grid-scroll {
          animation: grid-scroll 3s linear infinite;
        }

        .animate-float {
          animation: float 10s ease-in-out infinite;
        }

        .animate-pulse-slow {
          animation: pulse 4s cubic-bezier(0.4, 0, 0.6, 1) infinite;
        }

        .animate-spin-slow {
          animation: spin 20s linear infinite;
        }

        @keyframes spin {
          from {
            transform: rotate(0deg);
          }
          to {
            transform: rotate(360deg);
          }
        }

        .glitch-text {
          text-shadow: 
            2px 2px 0px rgba(6, 182, 212, 0.7),
            -2px -2px 0px rgba(139, 92, 246, 0.7),
            4px 4px 0px rgba(6, 182, 212, 0.4),
            -4px -4px 0px rgba(139, 92, 246, 0.4);
          animation: glitch-anim 0.3s ease-in-out;
        }

        @keyframes glitch-anim {
          0% {
            transform: translate(0);
          }
          20% {
            transform: translate(-2px, 2px);
          }
          40% {
            transform: translate(-2px, -2px);
          }
          60% {
            transform: translate(2px, 2px);
          }
          80% {
            transform: translate(2px, -2px);
          }
          100% {
            transform: translate(0);
          }
        }
      `}</style>
    </div>
  );
}