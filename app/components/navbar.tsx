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
import { useAuth } from "../context/authcontext";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [cartCount, setCartCount] = useState(0);
  const [isMounted, setIsMounted] = useState(false);
  const { user } = useAuth();

  useEffect(() => {
    setIsMounted(true);
    
    const updateCartCount = () => {
      if (typeof window !== "undefined") {
        const count = parseInt(localStorage.getItem("cartCount") || "0", 10);
        setCartCount(count);
      }
    };

    updateCartCount();
    window.addEventListener("storage", updateCartCount);
    window.addEventListener("cartUpdated", updateCartCount);

    return () => {
      window.removeEventListener("storage", updateCartCount);
      window.removeEventListener("cartUpdated", updateCartCount);
    };
  }, []);

  const iconStyle = { size: 24, color: "white", strokeWidth: 1.5 };

  // Determine user dashboard link based on role
  const getUserDashboardLink = () => {
    if (!user) return "/auth/signup";
    return user.role === "sell" ? "/admin" : "/user";
  };

  return (
    <nav className="fixed top-0 left-0 w-full bg-transparent text-white z-50 transition-all duration-300">
      <div className="flex items-center justify-between px-8 py-4 max-w-[1800px] mx-auto w-full">
        {/* Left: Logo */}
        <div className="flex items-center">
          <Link 
            href="/" 
            className="text-[14px] font-bold tracking-[0.4em] uppercase cursor-pointer hover:text-white transition z-50 relative"
          >
            Tesla
          </Link>
        </div>

        {/* Middle: Desktop Menu */}
        <ul className="hidden lg:flex items-center gap-8 font-bold text-[12px] uppercase tracking-widest">
          {[
            { name: 'Vehicles', href: '/' },
            { name: 'Energy', href: '/energy' },
            { name: 'Charging', href: '/charging' },
            { name: 'Discover', href: '/discover' },
            { name: 'Shop', href: '/' }
          ].map((item) => (
             <li key={item.name} className="cursor-pointer hover:bg-black/5 rounded px-3 py-1 transition duration-300 backdrop-blur-sm">
               <Link href={item.href}>{item.name}</Link>
             </li>
          ))}
        </ul>

        {/* Right: Icons */}
        <div className="flex items-center gap-4">
          <button className="hover:bg-zinc-800 p-2 rounded-full transition" aria-label="Search">
            <HugeiconsIcon icon={Search01Icon} {...iconStyle} />
          </button>

          {/* Cart with Badge */}
          <div className="relative">
            <Link href="/cart" className="hover:bg-zinc-800 p-2 rounded-full transition block" aria-label="Cart">
              <HugeiconsIcon icon={ShoppingBag01Icon} {...iconStyle} />
              {isMounted && cartCount > 0 && (
                <span className="absolute -top-1 -right-1 min-w-[20px] h-5 bg-red-500 text-white text-[10px] font-bold rounded-full flex items-center justify-center shadow-lg animate-pulse px-1">
                  {cartCount}
                </span>
              )}
            </Link>
            {/* Clear Cart Button - shown when cart has items */}
            {isMounted && cartCount > 0 && (
              <button
                onClick={() => {
                  if (confirm('Clear all items from cart?')) {
                    localStorage.removeItem('cartItems');
                    localStorage.removeItem('cartCount');
                    window.dispatchEvent(new Event('cartUpdated'));
                    setCartCount(0);
                  }
                }}
                className="absolute -bottom-1 -right-1 w-4 h-4 bg-zinc-700 hover:bg-red-600 rounded-full text-[8px] flex items-center justify-center transition z-10"
                title="Clear cart"
              >
                ×
              </button>
            )}
          </div>

          {/* User Account - Dynamic based on auth status and role */}
          <Link href={getUserDashboardLink()} className="hidden md:block">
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
                <Link href={getUserDashboardLink()} onClick={() => setIsOpen(false)} className="hover:text-zinc-300 transition">
                    {user ? (user.role === "sell" ? "Seller Dashboard" : "My Account") : "Sign Up"}
                </Link>
            </li>
          </ul>
        </div>
      )}
    </nav>
  );
}
