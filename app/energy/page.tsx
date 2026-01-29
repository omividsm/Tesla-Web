"use client";

import Link from "next/link";
import Navbar from "../components/navbar";

export default function EnergyPage() {
  return (
    <div className="min-h-screen bg-[#111111]">
      <Navbar />
      
      {/* Hero Section */}
      <div className="relative h-screen flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-blue-900/20 via-black to-black" />
        
        <div className="relative z-10 text-center px-6 animate-fade-in">
          <h1 className="text-7xl md:text-9xl font-bold text-white mb-6 tracking-wider">
            SOLAR & ENERGY
          </h1>
          <p className="text-xl md:text-2xl text-zinc-300 mb-8 max-w-3xl mx-auto font-light">
            Power your home with clean, renewable energy
          </p>
          <div className="flex gap-6 justify-center">
            <button className="px-8 py-4 bg-white text-black font-bold rounded-sm hover:bg-zinc-200 transition-all uppercase tracking-widest text-sm">
              Order Solar Panels
            </button>
            <button className="px-8 py-4 bg-white/10 backdrop-blur-md text-white font-bold rounded-sm hover:bg-white/20 transition-all border border-white/20 uppercase tracking-widest text-sm">
              Learn More
            </button>
          </div>
        </div>
      </div>

      {/* Products Section */}
      <section className="py-24 px-6">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-5xl font-bold text-white mb-16 text-center">Our Energy Solutions</h2>
          
          <div className="grid md:grid-cols-2 gap-8">
            {/* Solar Panels */}
            <div className="group bg-zinc-900/60 backdrop-blur-md rounded-sm border border-white/5 hover:border-white/20 transition-all duration-500 overflow-hidden">
              <div className="h-64 bg-gradient-to-br from-blue-500/20 to-purple-500/20" />
              <div className="p-8">
                <h3 className="text-3xl font-bold text-white mb-4">Solar Panels</h3>
                <p className="text-zinc-400 mb-6">Convert sunlight into clean electricity with our industry-leading solar technology</p>
                <Link href="/energy/solar" className="text-blue-400 hover:text-blue-300 font-bold uppercase tracking-widest text-sm">
                  Learn More →
                </Link>
              </div>
            </div>

            {/* Powerwall */}
            <div className="group bg-zinc-900/60 backdrop-blur-md rounded-sm border border-white/5 hover:border-white/20 transition-all duration-500 overflow-hidden">
              <div className="h-64 bg-gradient-to-br from-green-500/20 to-blue-500/20" />
              <div className="p-8">
                <h3 className="text-3xl font-bold text-white mb-4">Powerwall</h3>
                <p className="text-zinc-400 mb-6">Store energy for use anytime—at night or during an outage</p>
                <Link href="/energy/powerwall" className="text-blue-400 hover:text-blue-300 font-bold uppercase tracking-widest text-sm">
                  Learn More →
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
