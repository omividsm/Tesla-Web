"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { HugeiconsIcon } from "@hugeicons/react";
import { 
  Search01Icon, 
  ShoppingBag01Icon, 
  UserCircle02Icon,
  Menu01Icon,
  Cancel01Icon,
} from "@hugeicons/core-free-icons";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [cartCount, setCartCount] = useState(0);
  const [isMounted, setIsMounted] = useState(false); // Fixes hydration mismatches

  useEffect(() => {
    setIsMounted(true);
    
    // 1. Function to read data
    const updateCartCount = () => {
      // Safety check for window existence
      if (typeof window !== "undefined") {
        const count = parseInt(localStorage.getItem("cartCount") || "0", 10);
        setCartCount(count);
      }
    };

    updateCartCount(); // Initial load

    // 2. Listener for changes in OTHER tabs
    window.addEventListener("storage", updateCartCount);

    // 3. Listener for changes in THIS tab (Custom Event)
    window.addEventListener("cartUpdated", updateCartCount);

    return () => {
      window.removeEventListener("storage", updateCartCount);
      window.removeEventListener("cartUpdated", updateCartCount);
    };
  }, []);

  const iconStyle = { size: 24, color: "white", strokeWidth: 1.5 };

  // Prevent hydration errors by not rendering cart specific UI until mounted
  // or accept that it starts at 0 and updates (which is what we do here)

  return (
    <nav className="fixed top-0 left-0 w-full bg-zinc-900/80 backdrop-blur-md text-white border-b border-zinc-800 z-50">
      <div className="flex items-center justify-between px-6 py-4 max-w-7xl mx-auto w-full">
        {/* Left: Logo - Moved styling to the Link component */}
        <div className="flex items-center">
          <Link 
            href="/" 
            className="text-[14px] font-bold tracking-[0.4em] uppercase cursor-pointer hover:text-zinc-300 transition"
          >
            Tesla
          </Link>
        </div>

        {/* Middle: Desktop Menu */}
        <ul className="hidden lg:flex items-center gap-10 font-medium text-sm">
          {['Vehicles', 'Energy', 'Charging', 'Discover', 'Shop'].map((item) => (
             <li key={item} className="cursor-pointer hover:text-zinc-300 transition">
               {item}
             </li>
          ))}
        </ul>

        {/* Right: Icons */}
        <div className="flex items-center gap-4">
          <button className="hover:bg-zinc-800 p-2 rounded-full transition" aria-label="Search">
            <HugeiconsIcon icon={Search01Icon} {...iconStyle} />
          </button>

          {/* Cart with Badge */}
          <Link href="/cart" className="relative hover:bg-zinc-800 p-2 rounded-full transition" aria-label="Cart">
            <HugeiconsIcon icon={ShoppingBag01Icon} {...iconStyle} />
            {/* Only show badge if mounted to prevent server/client mismatch */}
            {isMounted && cartCount > 0 && (
              <span className="absolute -top-1 -right-1 min-w-[20px] h-5 bg-red-500 text-white text-[10px] font-bold rounded-full flex items-center justify-center shadow-lg animate-pulse px-1">
                {cartCount}
              </span>
            )}
          </Link>

          <Link href="/admin" className="hidden md:block">
            <button className="hover:bg-zinc-800 p-2 rounded-full transition" aria-label="Account">
              <HugeiconsIcon icon={UserCircle02Icon} {...iconStyle} />
            </button>
          </Link>

          {/* Mobile Menu Toggle */}
          <button
            className="md:hidden hover:bg-zinc-800 p-2 rounded-full transition"
            onClick={() => setIsOpen(!isOpen)}
            aria-label="Toggle Menu"
          >
            <HugeiconsIcon icon={isOpen ? Cancel01Icon : Menu01Icon} {...iconStyle} />
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="absolute top-full left-0 w-full h-screen bg-zinc-900 border-b border-zinc-800 py-8 px-6 md:hidden flex flex-col items-center">
          <ul className="flex flex-col items-right gap-8 font-medium text-lg">
            {['Vehicles', 'Energy', 'Charging', 'Discover', 'Shop'].map((item) => (
                <li key={item}>
                  <Link href="#" onClick={() => setIsOpen(false)} className="hover:text-zinc-300 transition">
                    {item}
                  </Link>
                </li>
            ))}
            <li>
                <Link href="/auth/signup" onClick={() => setIsOpen(false)} className="hover:text-zinc-300 transition">
                    Account
                </Link>
            </li>
          </ul>
        </div>
      )}
    </nav>
  );
}