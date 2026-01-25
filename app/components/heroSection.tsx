export default function Hero() {
  return (
    <section className="relative h-screen w-full overflow-hidden bg-black">
      {/* 1. Improved Background with Overlay for text readability */}
      <div 
        className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1563720223185-11003d516935?q=80&w=2000')] bg-cover bg-center"
        aria-hidden="true"
      >
        {/* Subtle dark gradient overlay ensures text is visible regardless of image brightness */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-transparent to-black/60" />
      </div>

      {/* 2. Content Container */}
      <div className="relative z-10 flex h-full flex-col items-center justify-between py-20 text-center text-white">
        
        {/* Top Content */}
        <div className="mt-12 px-4 animate-in fade-in slide-in-from-top-4 duration-1000">
          <h1 className="text-5xl font-bold tracking-[0.2em] md:text-7xl lg:text-[90px] uppercase drop-shadow-xl">
            CYBERTRUCK
          </h1>
          <p className="mt-4 text-lg font-light tracking-wide md:text-xl max-w-xl mx-auto opacity-90">
            Better utility than a truck with more performance than a sports car.
          </p>
          <span className="mt-2 block text-sm uppercase tracking-[0.3em] text-zinc-400">
            Built for any planet
          </span>
        </div>

        {/* 3. Action Buttons - Fixed the width conflict and improved mobile layout */}
        <div className="flex w-full flex-col items-center gap-4 px-10 sm:flex-row sm:justify-center">
          <button className="w-full max-w-[300px] rounded-sm bg-white py-3 text-sm font-bold uppercase tracking-widest text-black transition-all hover:bg-zinc-200 active:scale-95 sm:w-[240px]">
            Reserve Now
          </button>
          
          <button className="w-full max-w-[300px] rounded-sm border-[3px] border-white/20 bg-black/20 py-3 text-sm font-bold uppercase tracking-widest backdrop-blur-md transition-all hover:bg-white hover:text-black sm:w-[240px]">
            Learn More
          </button>
        </div>

        {/* 4. Bottom Scroll Indicator (Classic Tesla Style) */}
        <div className="animate-bounce">
          <div className="h-10 w-px bg-gradient-to-b from-white to-transparent" />
        </div>
      </div>
    </section>
  );
}