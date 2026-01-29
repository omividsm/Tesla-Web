"use client";

import Link from "next/link";
import Navbar from "../components/navbar";

export default function DiscoverPage() {
  return (
    <div className="min-h-screen bg-[#111111]">
      <Navbar />
      
      {/* Hero Section */}
      <div className="relative h-screen flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-purple-900/20 via-black to-black" />
        
        <div className="relative z-10 text-center px-6 animate-fade-in">
          <h1 className="text-7xl md:text-9xl font-bold text-white mb-6 tracking-wider">
            DISCOVER
          </h1>
          <p className="text-xl md:text-2xl text-zinc-300 mb-8 max-w-3xl mx-auto font-light">
            Explore the future of sustainable transportation
          </p>
        </div>
      </div>

      {/* Discovery Grid */}
      <section className="py-24 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-2 gap-8">
            
            {/* Tesla Story */}
            <div className="group bg-zinc-900/60 backdrop-blur-md rounded-sm border border-white/5 hover:border-white/20 transition-all duration-500 overflow-hidden">
              <div className="h-80 bg-gradient-to-br from-blue-600/30 to-purple-600/30 flex items-center justify-center">
                <span className="text-8xl">🚀</span>
              </div>
              <div className="p-8">
                <h3 className="text-3xl font-bold text-white mb-4">Our Mission</h3>
                <p className="text-zinc-400 mb-6 leading-relaxed">
                  To accelerate the world's transition to sustainable energy through increasingly affordable electric vehicles and renewable energy solutions.
                </p>
                <Link href="/about" className="text-blue-400 hover:text-blue-300 font-bold uppercase tracking-widest text-sm">
                  Read More →
                </Link>
              </div>
            </div>

            {/* Innovation */}
            <div className="group bg-zinc-900/60 backdrop-blur-md rounded-sm border border-white/5 hover:border-white/20 transition-all duration-500 overflow-hidden">
              <div className="h-80 bg-gradient-to-br from-green-600/30 to-blue-600/30 flex items-center justify-center">
                <span className="text-8xl">⚡</span>
              </div>
              <div className="p-8">
                <h3 className="text-3xl font-bold text-white mb-4">Innovation</h3>
                <p className="text-zinc-400 mb-6 leading-relaxed">
                  Cutting-edge technology, from Autopilot to battery breakthroughs, pushing the boundaries of what's possible.
                </p>
                <Link href="/technology" className="text-green-400 hover:text-green-300 font-bold uppercase tracking-widest text-sm">
                  Explore Tech →
                </Link>
              </div>
            </div>

            {/* Community */}
            <div className="group bg-zinc-900/60 backdrop-blur-md rounded-sm border border-white/5 hover:border-white/20 transition-all duration-500 overflow-hidden">
              <div className="h-80 bg-gradient-to-br from-red-600/30 to-orange-600/30 flex items-center justify-center">
                <span className="text-8xl">🌍</span>
              </div>
              <div className="p-8">
                <h3 className="text-3xl font-bold text-white mb-4">Global Community</h3>
                <p className="text-zinc-400 mb-6 leading-relaxed">
                  Join millions of Tesla owners worldwide in creating a sustainable future for generations to come.
                </p>
                <Link href="/community" className="text-red-400 hover:text-red-300 font-bold uppercase tracking-widest text-sm">
                  Join Us →
                </Link>
              </div>
            </div>

            {/* Careers */}
            <div className="group bg-zinc-900/60 backdrop-blur-md rounded-sm border border-white/5 hover:border-white/20 transition-all duration-500 overflow-hidden">
              <div className="h-80 bg-gradient-to-br from-purple-600/30 to-pink-600/30 flex items-center justify-center">
                <span className="text-8xl">💼</span>
              </div>
              <div className="p-8">
                <h3 className="text-3xl font-bold text-white mb-4">Careers</h3>
                <p className="text-zinc-400 mb-6 leading-relaxed">
                  Work with the best minds in the world to build the future of transportation and energy.
                </p>
                <Link href="/careers" className="text-purple-400 hover:text-purple-300 font-bold uppercase tracking-widest text-sm">
                  View Openings →
                </Link>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-24 px-6 bg-zinc-900/30">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-4 gap-8 text-center">
            <div>
              <h4 className="text-5xl font-bold text-white mb-2">5M+</h4>
              <p className="text-zinc-400 uppercase tracking-widest text-sm">Vehicles Delivered</p>
            </div>
            <div>
              <h4 className="text-5xl font-bold text-white mb-2">45K+</h4>
              <p className="text-zinc-400 uppercase tracking-widest text-sm">Superchargers</p>
            </div>
            <div>
              <h4 className="text-5xl font-bold text-white mb-2">100%</h4>
              <p className="text-zinc-400 uppercase tracking-widest text-sm">Electric</p>
            </div>
            <div>
              <h4 className="text-5xl font-bold text-white mb-2">∞</h4>
              <p className="text-zinc-400 uppercase tracking-widest text-sm">Possibilities</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
