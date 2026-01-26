export default function Hero() {
  return (
    <div className="h-screen w-full bg-[url('https://lh3.googleusercontent.com/aida-public/AB6AXuCXpAdHrL_0AVXJZYC_g4EGNSu8PCD_jHg0SHLQ-dCEw_7fX-4wOFz_cSLkTHWVZ8QgP8mWZcddKwpQlPW_xnh0iW4GKjzXB44LHEFSyTY59XoL3tigVHrTUsN7G010OFv-FwHwU7JPL-kygv6LTCKYTFCLShqfutWMGpAMlGqHxpHraXzNrlWd94ZHmncFx8KG9wSdEkqKQt1ju_Z81Vhh4bl1UCfs9gTE3lK98MCvoOOknErAyl0jbmGCgj9kPCJzQolOlt9ujAY3')] bg-cover bg-center">
      <div className="flex flex-col items-center justify-center h-full text-center">
        <h1 className="text-white text-5xl md:text-7xl lg:text-[90px] font-bold tracking-tighter leading-none mb-4 uppercase drop-shadow-2xl">
          CYBERTRUCK
        </h1>
        <h3 className="text-xl mb-4">
          Better utility than a truck with more performance than a sport car.
        </h3>
        <span className="mb-8">Experience the future of durability</span>
        <div className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto">
          <button className="bg-blue-600 hover:bg-blue-700 text-white min-w-[200px] h-12 rounded px-8 font-bold tracking-wide transition-all transform hover:scale-105 shadow-lg shadow-blue-900 bg-blue-200 md:w-[20px]">
            RESERVE NOW
          </button>
          <button className="bg-white/10 hover:bg-white/20 backdrop-blur-sm text-white border border-white/20 min-w-[200px] h-12 rounded px-8 font-bold tracking-wide transition-all">
            LEARN MORE
          </button>
        </div>
      </div>
    </div>
  );
}
