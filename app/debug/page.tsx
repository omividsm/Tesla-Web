"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

export default function DebugPage() {
  const [cartData, setCartData] = useState<any>(null);
  const [cartCount, setCartCount] = useState<any>(null);

  useEffect(() => {
    const cart = localStorage.getItem("cartItems");
    const count = localStorage.getItem("cartCount");
    
    setCartData(cart ? JSON.parse(cart) : null);
    setCartCount(count);
  }, []);

  const clearCart = () => {
    localStorage.removeItem("cartItems");
    localStorage.removeItem("cartCount");
    window.dispatchEvent(new Event('cartUpdated'));
    setCartData(null);
    setCartCount(null);
    alert("Cart cleared!");
  };

  const clearCache = () => {
    localStorage.removeItem("products_cache");
    localStorage.removeItem("products_cache_time");
    alert("Product cache cleared! Refresh the page to reload from database.");
  };

  const clearAll = () => {
    localStorage.clear();
    window.dispatchEvent(new Event('cartUpdated'));
    setCartData(null);
    setCartCount(null);
    alert("Everything cleared! Refresh to start fresh.");
  };

  return (
    <div className="min-h-screen bg-[#111111] text-white p-8">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-4xl font-bold mb-8">🔍 Cart Debug Page</h1>
        
        <div className="space-y-6">
          {/* Cart Count */}
          <div className="bg-zinc-900/60 p-6 rounded-lg border border-white/10">
            <h2 className="text-xl font-bold mb-3">Cart Count</h2>
            <p className="text-green-400 text-2xl">{cartCount || "0"}</p>
          </div>

          {/* Cart Items */}
          <div className="bg-zinc-900/60 p-6 rounded-lg border border-white/10">
            <h2 className="text-xl font-bold mb-3">Cart Items (localStorage)</h2>
            {cartData ? (
              <pre className="bg-black/50 p-4 rounded overflow-x-auto text-sm">
                {JSON.stringify(cartData, null, 2)}
              </pre>
            ) : (
              <p className="text-zinc-400">No items in cart</p>
            )}
          </div>

          {/* Actions */}
          <div className="grid grid-cols-2 gap-4">
            <button
              onClick={clearCart}
              className="px-6 py-3 bg-red-600 hover:bg-red-700 rounded font-bold"
            >
              Clear Cart Only
            </button>
            
            <button
              onClick={clearCache}
              className="px-6 py-3 bg-orange-600 hover:bg-orange-700 rounded font-bold"
            >
              Clear Products Cache
            </button>

            <button
              onClick={clearAll}
              className="px-6 py-3 bg-purple-600 hover:bg-purple-700 rounded font-bold"
            >
              Clear Everything
            </button>
            
            <Link href="/" className="contents">
              <button className="px-6 py-3 bg-blue-600 hover:bg-blue-700 rounded font-bold">
                Go to Shop
              </button>
            </Link>
          </div>

          {/* Console Instructions */}
          <div className="bg-zinc-900/60 p-6 rounded-lg border border-white/10">
            <h2 className="text-xl font-bold mb-3">🛠️ Instructions</h2>
            <ol className="list-decimal list-inside space-y-2 text-zinc-300">
              <li>Open Browser DevTools (F12)</li>
              <li>Go to Console tab</li>
              <li>Look for emoji logs (🛒 🏪 📦 etc.)</li>
              <li>Check for errors (❌)</li>
              <li>Report what you see!</li>
            </ol>
          </div>
        </div>
      </div>
    </div>
  );
}
