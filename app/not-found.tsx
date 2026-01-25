"use client";

import Link from "next/link";
import { HugeiconsIcon } from "@hugeicons/react";
import {
  Car01Icon,
  ZapIcon,
  Alert01Icon,
  ArrowRight01Icon,
} from "@hugeicons/core-free-icons";
import { useEffect, useState } from "react";

export default function NotFound() {
  const [glitch, setGlitch] = useState(false);

  // Random glitch effect every few seconds for extra craziness
  useEffect(() => {
    const interval = setInterval(() => {
      setGlitch(true);
      setTimeout(() => setGlitch(false), 300);
    }, 4000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="min-h-screen bg-[#101922] flex items-center justify-center relative overflow-hidden">
      {/* Electric sparks background animation */}
      <div className="absolute inset-0 opacity-30">
        <div className="absolute top-20 left-10 animate-pulse">
          <HugeiconsIcon icon={ZapIcon} size={80} color="#258cf4" />
        </div>
        <div className="absolute bottom-32 right-20 animate-ping delay-300">
          <HugeiconsIcon icon={ZapIcon} size={60} color="#258cf4" />
        </div>
        <div className="absolute top-1/2 left-1/3 animate-bounce">
          <HugeiconsIcon icon={ZapIcon} size={100} color="#258cf4" />
        </div>
      </div>

      {/* Main Content */}
      <div className="relative z-10 text-center px-8 max-w-4xl mx-auto">
        {/* Glitching 404 */}
        <div className={`relative inline-block ${glitch ? "animate-pulse" : ""}`}>
          <h1 className="text-[180px] md:text-[280px] font-bold tracking-tighter text-transparent bg-clip-text bg-gradient-to-r from-[#258cf4] via-red-500 to-[#258cf4] animate-gradient-x">
            404
          </h1>
          {/* Cybertruck "crashed" overlay */}
          <div className="absolute -top-20 -right-40 rotate-45 opacity-80 animate-spin-slow">
            <HugeiconsIcon icon={Car01Icon} size={200} color="#ff0000" />
          </div>
          <div className="absolute top-10 left-20 -rotate-12 opacity-60 animate-bounce">
            <HugeiconsIcon icon={Alert01Icon} size={80} color="#ff0000" />
          </div>
        </div>

        {/* Crazy Message */}
        <h2 className="text-4xl md:text-6xl font-bold text-white mb-6 mt-8">
          Houston, we have a <span className="text-red-500 glitch-text" data-text="PROBLEM">PROBLEM</span>!
        </h2>
        <p className="text-xl md:text-2xl text-zinc-400 mb-12 max-w-2xl mx-auto">
          This page has gone full <span className="text-[#258cf4] font-bold">Ludicrous Mode</span> and vanished into the Cyberverse.
          <br />
          Even Autopilot couldn't find it. 🚗💨
        </p>

        {/* Fun Actions */}
        <div className="flex flex-col sm:flex-row gap-6 justify-center items-center">
          <Link href="/">
            <button className="group flex items-center gap-4 bg-[#258cf4] px-10 py-5 rounded-full text-xl font-bold hover:bg-blue-600 hover:scale-110 transition-all shadow-2xl shadow-[#258cf4]/50">
              <HugeiconsIcon icon={ArrowRight01Icon} size={28} />
              Summon Home
            </button>
          </Link>

          <button className="group flex items-center gap-4 bg-red-600/20 border-2 border-red-500 px-10 py-5 rounded-full text-xl font-bold hover:bg-red-600/40 hover:scale-110 transition-all animate-pulse">
            <HugeiconsIcon icon={ZapIcon} size={28} />
            Honk Horn (It's Fun)
          </button>
        </div>

        {/* Easter Egg Text */}
        <p className="mt-20 text-zinc-600 text-sm uppercase tracking-widest animate-fade-in">
          Error 404: Page lost at 420 mph
        </p>
      </div>

      {/* CSS for custom animations */}
      <style jsx>{`
        @keyframes gradient-x {
          0%, 100% { background-position: 0% 50%; }
          50% { background-position: 100% 50%; }
        }
        .animate-gradient-x {
          background-size: 200% 200%;
          animation: gradient-x 4s ease infinite;
        }
        @keyframes spin-slow {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
        .animate-spin-slow {
          animation: spin-slow 20s linear infinite;
        }
        @keyframes fade-in {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        .animate-fade-in {
          animation: fade-in 3s ease-in-out;
        }
        .glitch-text {
          position: relative;
        }
        .glitch-text::before,
        .glitch-text::after {
          content: attr(data-text);
          position: absolute;
          top: 0;
          left: 0;
          width: 100%;
          height: 100%;
        }
        .glitch-text::before {
          animation: glitch-1 0.5s infinite;
          clip-path: polygon(0 0, 100% 0, 100% 45%, 0 45%);
          color: #ff0000;
          transform: translate(-2px, -2px);
        }
        .glitch-text::after {
          animation: glitch-2 0.5s infinite;
          clip-path: polygon(0 60%, 100% 60%, 100% 100%, 0 100%);
          color: #00ffff;
          transform: translate(2px, 2px);
        }
        @keyframes glitch-1 {
          0%, 100% { transform: translate(0); }
          20% { transform: translate(-5px, 5px); }
          40% { transform: translate(5px, -5px); }
          60% { transform: translate(-5px, 5px); }
          80% { transform: translate(5px, -5px); }
        }
        @keyframes glitch-2 {
          0%, 100% { transform: translate(0); }
          20% { transform: translate(5px, -5px); }
          40% { transform: translate(-5px, 5px); }
          60% { transform: translate(5px, -5px); }
          80% { transform: translate(-5px, 5px); }
        }
      `}</style>
    </div>
  );
}