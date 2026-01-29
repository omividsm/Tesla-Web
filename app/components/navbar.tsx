"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { HugeiconsIcon } from "@hugeicons/react";
import { 
  Search01Icon, 
  ShoppingBag01Icon, 
  UserCircle02Icon,
  Menu01Icon,
  Cancel01Icon,
  Logout01Icon,
} from "@hugeicons/core-free-icons";
import { useAuth } from "../context/authcontext";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [cartCount, setCartCount] = useState(0);
  const [isMounted, setIsMounted] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [showUserMenu, setShowUserMenu] = useState(false);
  const router = useRouter();
  const { user, logout } = useAuth();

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

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      router.push(`/products?search=${encodeURIComponent(searchQuery)}`);
      setIsSearchOpen(false);
      setSearchQuery("");
    }
  };

  const handleLogout = async () => {
    try {
      await logout();
      setShowUserMenu(false);
    } catch (error) {
      console.error("Logout error:", error);
    }
  };

  const iconStyle = { size: 24, color: "white", strokeWidth: 1.5 };

  return (
    <nav className="fixed top-0 left-0 w-full bg-black/90 backdrop-blur-md text-white border-b border-zinc-800 z-50">
      <div className="flex items-center justify-between px-6 py-4 max-w-7xl mx-auto w-full">
        {/* Logo */}
        <div className="flex items-center">
          <Link 
            href="/" 
            className="text-[14px] font-bold tracking-[0.4em] uppercase cursor-pointer hover:text-zinc-300 transition"
          >
            Tesla
          </Link>
        </div>

        {/* Desktop Menu */}
        <ul className="hidden lg:flex items-center gap-10 font-medium text-sm">
          <li className="cursor-pointer hover:text-zinc-300 transition">
            <Link href="/products">Vehicles</Link>
          </li>
          <li className="cursor-pointer hover:text-zinc-300 transition">Energy</li>
          <li className="cursor-pointer hover:text-zinc-300 transition">Charging</li>
          <li className="cursor-pointer hover:text-zinc-300 transition">Discover</li>
          <li className="cursor-pointer hover:text-zinc-300 transition">Shop</li>
        </ul>

        {/* Right Icons */}
        <div className="flex items-center gap-4">
          {/* Search Button */}
          <button 
            onClick={() => setIsSearchOpen(!isSearchOpen)}
            className="hover:bg-zinc-800 p-2 rounded-full transition" 
            aria-label="Search"
          >
            <HugeiconsIcon icon={Search01Icon} {...iconStyle} />
          </button>

          {/* Cart with Badge */}
          <Link href="/cart" className="relative hover:bg-zinc-800 p-2 rounded-full transition" aria-label="Cart">
            <HugeiconsIcon icon={ShoppingBag01Icon} {...iconStyle} />
            {isMounted && cartCount > 0 && (
              <span className="absolute -top-1 -right-1 min-w-[20px] h-5 bg-red-500 text-white text-[10px] font-bold rounded-full flex items-center justify-center shadow-lg animate-pulse px-1">
                {cartCount}
              </span>
            )}
          </Link>

          {/* User Profile/Auth */}
          {isMounted && user ? (
            <div className="relative">
              <button 
                onClick={() => setShowUserMenu(!showUserMenu)}
                className="hidden md:flex items-center gap-2 hover:bg-zinc-800 px-3 py-2 rounded-full transition"
              >
                <HugeiconsIcon icon={UserCircle02Icon} {...iconStyle} />
                <span className="text-sm font-medium max-w-[150px] truncate">
                  {user.email || user.data?.email || "User"}
                </span>
              </button>

              {/* User Dropdown Menu */}
              {showUserMenu && (
                <div className="absolute right-0 mt-2 w-64 bg-zinc-900 border border-zinc-700 rounded-lg shadow-xl overflow-hidden">
                  <div className="p-4 border-b border-zinc-700 bg-zinc-800">
                    <p className="text-white font-semibold truncate">
                      {user.data?.firstName && user.data?.lastName 
                        ? `${user.data.firstName} ${user.data.lastName}`
                        : user.email || user.data?.email
                      }
                    </p>
                    <p className="text-zinc-400 text-xs truncate mt-1">
                      {user.email || user.data?.email}
                    </p>
                    <p className="text-zinc-500 text-xs mt-1 capitalize">
                      {user.role || user.data?.role || "Member"}
                    </p>
                  </div>
                  <div className="py-2">
                    <Link 
                      href={user.role === "sell" || user.data?.role === "sell" ? "/admin" : "/user"}
                      onClick={() => setShowUserMenu(false)}
                      className="block px-4 py-2 text-sm text-zinc-300 hover:bg-zinc-800 hover:text-white transition"
                    >
                      Dashboard
                    </Link>
                    <Link 
                      href="/cart"
                      onClick={() => setShowUserMenu(false)}
                      className="block px-4 py-2 text-sm text-zinc-300 hover:bg-zinc-800 hover:text-white transition"
                    >
                      My Cart
                    </Link>
                    <button
                      onClick={handleLogout}
                      className="w-full text-left px-4 py-2 text-sm text-red-400 hover:bg-zinc-800 hover:text-red-300 transition flex items-center gap-2"
                    >
                      <HugeiconsIcon icon={Logout01Icon} size={16} />
                      Logout
                    </button>
                  </div>
                </div>
              )}
            </div>
          ) : (
            <Link href="/auth/signup" className="hidden md:block">
              <button className="hover:bg-zinc-800 px-4 py-2 rounded-full transition text-sm font-medium" aria-label="Sign In">
                Sign In
              </button>
            </Link>
          )}

          {/* Mobile Menu Toggle */}
          <button
            className="lg:hidden hover:bg-zinc-800 p-2 rounded-full transition"
            onClick={() => setIsOpen(!isOpen)}
            aria-label="Toggle Menu"
          >
            <HugeiconsIcon icon={isOpen ? Cancel01Icon : Menu01Icon} {...iconStyle} />
          </button>
        </div>
      </div>

      {/* Search Bar Dropdown */}
      {isSearchOpen && (
        <div className="border-t border-zinc-800 bg-black/95 backdrop-blur-md">
          <div className="max-w-7xl mx-auto px-6 py-6">
            <form onSubmit={handleSearch} className="relative">
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search for vehicles..."
                className="w-full bg-zinc-900 text-white placeholder-zinc-500 px-6 py-4 rounded-lg border border-zinc-700 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/20 transition-all"
                autoFocus
              />
              <button
                type="submit"
                className="absolute right-3 top-1/2 -translate-y-1/2 bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-lg font-medium transition-colors"
              >
                Search
              </button>
            </form>
          </div>
        </div>
      )}

      {/* Mobile Menu */}
      {isOpen && (
        <div className="absolute top-full left-0 w-full bg-black/95 backdrop-blur-md border-b border-zinc-800 py-8 px-6 lg:hidden">
          {/* User Info in Mobile Menu */}
          {isMounted && user && (
            <div className="mb-6 p-4 bg-zinc-900 rounded-lg border border-zinc-800">
              <div className="flex items-center gap-3 mb-3">
                <div className="w-10 h-10 bg-blue-600 rounded-full flex items-center justify-center">
                  <HugeiconsIcon icon={UserCircle02Icon} size={24} />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-white font-semibold truncate">
                    {user.data?.firstName && user.data?.lastName 
                      ? `${user.data.firstName} ${user.data.lastName}`
                      : "User"
                    }
                  </p>
                  <p className="text-zinc-400 text-xs truncate">{user.email || user.data?.email}</p>
                </div>
              </div>
              <Link 
                href={user.role === "sell" || user.data?.role === "sell" ? "/admin" : "/user"}
                onClick={() => setIsOpen(false)}
              >
                <button className="w-full bg-blue-600 hover:bg-blue-700 text-white py-2 rounded-lg text-sm font-medium transition-colors">
                  Go to Dashboard
                </button>
              </Link>
            </div>
          )}

          <ul className="flex flex-col items-center gap-6 font-medium text-lg mb-6">
            <li>
              <Link href="/products" onClick={() => setIsOpen(false)} className="hover:text-zinc-300 transition">
                Vehicles
              </Link>
            </li>
            <li>
              <Link href="#" onClick={() => setIsOpen(false)} className="hover:text-zinc-300 transition">
                Energy
              </Link>
            </li>
            <li>
              <Link href="#" onClick={() => setIsOpen(false)} className="hover:text-zinc-300 transition">
                Charging
              </Link>
            </li>
            <li>
              <Link href="#" onClick={() => setIsOpen(false)} className="hover:text-zinc-300 transition">
                Discover
              </Link>
            </li>
            <li>
              <Link href="#" onClick={() => setIsOpen(false)} className="hover:text-zinc-300 transition">
                Shop
              </Link>
            </li>
            <li>
              <Link href="/cart" onClick={() => setIsOpen(false)} className="hover:text-zinc-300 transition">
                Cart {cartCount > 0 && `(${cartCount})`}
              </Link>
            </li>
            {isMounted && user ? (
              <li>
                <button 
                  onClick={handleLogout}
                  className="text-red-400 hover:text-red-300 transition flex items-center gap-2"
                >
                  <HugeiconsIcon icon={Logout01Icon} size={20} />
                  Logout
                </button>
              </li>
            ) : (
              <li>
                <Link href="/auth/signup" onClick={() => setIsOpen(false)} className="hover:text-zinc-300 transition">
                  Sign In
                </Link>
              </li>
            )}
          </ul>
          
          {/* Mobile Search */}
          <form onSubmit={handleSearch} className="mt-4">
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search vehicles..."
              className="w-full bg-zinc-900 text-white placeholder-zinc-500 px-4 py-3 rounded-lg border border-zinc-700 focus:border-blue-500 focus:outline-none"
            />
          </form>
        </div>
      )}

      {/* Close dropdown when clicking outside */}
      {showUserMenu && (
        <div 
          className="fixed inset-0 z-40" 
          onClick={() => setShowUserMenu(false)}
        />
      )}
    </nav>
  );
}
