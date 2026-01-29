export default function Hero() {
  return (
    <div className="relative h-screen w-full overflow-hidden">
      {/* Background Image - Cinematic & Fixed */}
      <div 
        className="absolute inset-0 bg-[url('https://lh3.googleusercontent.com/aida-public/AB6AXuCXpAdHrL_0AVXJZYC_g4EGNSu8PCD_jHg0SHLQ-dCEw_7fX-4wOFz_cSLkTHWVZ8QgP8mWZcddKwpQlPW_xnh0iW4GKjzXB44LHEFSyTY59XoL3tigVHrTUsN7G010OFv-FwHwU7JPL-kygv6LTCKYTFCLShqfutWMGpAMlGqHxpHraXzNrlWd94ZHmncFx8KG9wSdEkqKQt1ju_Z81Vhh4bl1UCfs9gTE3lK98MCvoOOknErAyl0jbmGCgj9kPCJzQolOlt9ujAY3')] bg-cover bg-center"
      >
        {/* Dark Gradient Overlay for text readability */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-black/30" />
      </div>

      {/* Content */}
      <div className="relative z-10 flex flex-col items-center justify-between h-full py-24 text-center">
        
        {/* Header Text - Floating Top */}
        <div className="mt-20 animate-fade-in-up">
          <h1 className="text-white text-6xl md:text-8xl font-bold tracking-widest uppercase drop-shadow-2xl">
            Cybertruck
          </h1>
          <p className="text-zinc-300 text-lg md:text-xl mt-4 font-light tracking-[0.2em] uppercase">
            Built for any planet
          </p>
        </div>

        {/* Action Buttons - Bottom */}
        <div className="flex flex-col md:flex-row gap-6 w-full max-w-xl px-6 mb-12">
          <button className="flex-1 bg-[#1a1a1a]/80 backdrop-blur-md hover:bg-[#2a2a2a] text-white py-4 rounded-sm font-bold tracking-widest text-sm uppercase transition-all border-t border-zinc-700">
            Order Now
          </button>
          <button className="flex-1 bg-white/10 backdrop-blur-md hover:bg-white/20 text-white py-4 rounded-sm font-bold tracking-widest text-sm uppercase transition-all border border-white/10">
            Demo Drive
          </button>
        </div>
      </div>
    </div>
  );
}
