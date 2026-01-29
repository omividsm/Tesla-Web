"use client";

import Link from "next/link";
import Navbar from "../components/navbar";

export default function ChargingPage() {
  return (
    <div className="min-h-screen bg-[#111111]">
      <Navbar />
      
      {/* Hero Section */}
      <div className="relative h-screen flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-red-900/20 via-black to-black" />
        
        <div className="relative z-10 text-center px-6 animate-fade-in">
          <h1 className="text-7xl md:text-9xl font-bold text-white mb-6 tracking-wider">
            CHARGING
          </h1>
          <p className="text-xl md:text-2xl text-zinc-300 mb-8 max-w-3xl mx-auto font-light">
            Fast, convenient charging anywhere you go
          </p>
          <div className="flex gap-6 justify-center">
            <button className="px-8 py-4 bg-white text-black font-bold rounded-sm hover:bg-zinc-200 transition-all uppercase tracking-widest text-sm">
              Find Charging
            </button>
            <button className="px-8 py-4 bg-white/10 backdrop-blur-md text-white font-bold rounded-sm hover:bg-white/20 transition-all border border-white/20 uppercase tracking-widest text-sm">
              Shop Accessories
            </button>
          </div>
        </div>
      </div>

      {/* Charging Options */}
      <section className="py-24 px-6">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-5xl font-bold text-white mb-16 text-center">Charging Solutions</h2>
          
          <div className="grid md:grid-cols-3 gap-8">
            {/* Supercharger */}
            <div className="group bg-zinc-900/60 backdrop-blur-md rounded-sm border border-white/5 hover:border-white/20 transition-all duration-500 p-8">
              <div className="w-16 h-16 bg-red-500/20 rounded-full flex items-center justify-center mb-6">
                <span className="text-4xl">⚡</span>
              </div>
              <h3 className="text-2xl font-bold text-white mb-4">Supercharger</h3>
              <p className="text-zinc-400 mb-4">The fastest charging experience. Add up to 200 miles in 15 minutes.</p>
              <p className="text-red-400 font-bold text-lg">45,000+ Globally</p>
            </div>

            {/* Destination Charging */}
            <div className="group bg-zinc-900/60 backdrop-blur-md rounded-sm border border-white/5 hover:border-white/20 transition-all duration-500 p-8">
              <div className="w-16 h-16 bg-blue-500/20 rounded-full flex items-center justify-center mb-6">
                <span className="text-4xl">🏨</span>
              </div>
              <h3 className="text-2xl font-bold text-white mb-4">Destination Charging</h3>
              <p className="text-zinc-400 mb-4">Charge while you're away at hotels, restaurants and more.</p>
              <p className="text-blue-400 font-bold text-lg">40,000+ Locations</p>
            </div>

            {/* Home Charging */}
            <div className="group bg-zinc-900/60 backdrop-blur-md rounded-sm border border-white/5 hover:border-white/20 transition-all duration-500 p-8">
              <div className="w-16 h-16 bg-green-500/20 rounded-full flex items-center justify-center mb-6">
                <span className="text-4xl">🏠</span>
              </div>
              <h3 className="text-2xl font-bold text-white mb-4">Home Charging</h3>
              <p className="text-zinc-400 mb-4">Install a Wall Connector and wake up to a full charge every day.</p>
              <Link href="/shop/charging" className="text-green-400 font-bold uppercase tracking-widest text-sm">
                Shop Now →
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Map Section */}
      <section className="py-24 px-6 bg-zinc-900/30">
        <div className="max-w-7xl mx-auto text-center">
          <h2 className="text-5xl font-bold text-white mb-8">Find a Charging Station</h2>
          <p className="text-zinc-400 mb-12 text-lg">Locate Superchargers and Destination Charging stations near you</p>
          <button className="px-8 py-4 bg-red-600 hover:bg-red-700 text-white font-bold rounded-sm transition-all uppercase tracking-widest text-sm">
            Open Map
          </button>
        </div>
      </section>
    </div>
  );
}
