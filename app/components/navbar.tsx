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

  // Real-time cart count from localStorage (syncs across components/pages)
  // This assumes your "Add to Cart" logic in other components updates localStorage
  // Example in Products page: localStorage.setItem('cartCount', newCount);
  useEffect(() => {
    const updateCartCount = () => {
      const count = parseInt(localStorage.getItem("cartCount") || "0", 10);
      setCartCount(count);
    };

    updateCartCount(); // Initial load

    // Listen for storage changes (works across tabs/components)
    window.addEventListener("storage", updateCartCount);

    // Optional: Custom event for same-tab updates
    window.addEventListener("cartUpdated", updateCartCount);

    return () => {
      window.removeEventListener("storage", updateCartCount);
      window.removeEventListener("cartUpdated", updateCartCount);
    };
  }, []);

  const iconStyle = { size: 24, color: "white", strokeWidth: 1.5 };

  return (
    <nav className="fixed top-0 left-0 w-full bg-zinc-900/80 backdrop-blur-md text-white border-b border-zinc-800 z-50">
      <div className="flex items-center justify-between px-6 py-4 max-w-7xl mx-auto w-full">
        {/* Left: Logo */}
        <div className="flex items-center">
          <Link href="/">
            <span className="text-[14px] font-bold tracking-[0.4em] uppercase cursor-pointer">
              Tesla
            </span>
          </Link>
        </div>

        {/* Middle: Desktop Menu */}
        <ul className="hidden lg:flex items-center gap-10 font-medium text-sm">
          <li className="cursor-pointer hover:text-zinc-300 transition">Vehicles</li>
          <li className="cursor-pointer hover:text-zinc-300 transition">Energy</li>
          <li className="cursor-pointer hover:text-zinc-300 transition">Charging</li>
          <li className="cursor-pointer hover:text-zinc-300 transition">Discover</li>
          <li className="cursor-pointer hover:text-zinc-300 transition">Shop</li>
        </ul>

        {/* Right: Icons */}
        <div className="flex items-center gap-4">
          <button className="hover:bg-zinc-800 p-2 rounded-full transition" title="Search">
            <HugeiconsIcon icon={Search01Icon} {...iconStyle} />
          </button>

          {/* Cart with Badge */}
          <Link href="/cart/pages" className="relative hover:bg-zinc-800 p-2 rounded-full transition">
            <HugeiconsIcon icon={ShoppingBag01Icon} {...iconStyle} />
            {cartCount > 0 && (
              <span className="absolute -top-1 -right-1 min-w-[20px] h-5 bg-red-500 text-white text-xs font-bold rounded-full flex items-center justify-center shadow-lg animate-pulse">
                {cartCount}
              </span>
            )}
          </Link>

          <Link href="/auth/signup">
            <button className="hidden md:block hover:bg-zinc-800 p-2 rounded-full transition" title="Account">
              <HugeiconsIcon icon={UserCircle02Icon} {...iconStyle} />
            </button>
          </Link>

          {/* Mobile Menu Toggle */}
          <button
            className="md:hidden hover:bg-zinc-800 p-2 rounded-full transition"
            onClick={() => setIsOpen(!isOpen)}
          >
            <HugeiconsIcon icon={isOpen ? Cancel01Icon : Menu01Icon} {...iconStyle} />
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="absolute top-full left-0 w-full bg-zinc-900/95 backdrop-blur-md border-b border-zinc-800 py-8 px-6 md:hidden">
          <ul className="flex flex-col items-center gap-6 font-medium text-lg">
            <li><Link href="#" onClick={() => setIsOpen(false)} className="hover:text-zinc-300 transition">Vehicles</Link></li>
            <li><Link href="#" onClick={() => setIsOpen(false)} className="hover:text-zinc-300 transition">Energy</Link></li>
            <li><Link href="#" onClick={() => setIsOpen(false)} className="hover:text-zinc-300 transition">Charging</Link></li>
            <li><Link href="#" onClick={() => setIsOpen(false)} className="hover:text-zinc-300 transition">Discover</Link></li>
            <li><Link href="#" onClick={() => setIsOpen(false)} className="hover:text-zinc-300 transition">Shop</Link></li>
            <li><Link href="/auth/signup" onClick={() => setIsOpen(false)} className="hover:text-zinc-300 transition">Account</Link></li>
          </ul>
        </div>
      )}
    </nav>
  );
}