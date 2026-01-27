"use client";

import { useState, useEffect, useCallback } from "react";
import Link from "next/link";
import { HugeiconsIcon } from "@hugeicons/react";
import {
  ShoppingCart01Icon,
  Delete01Icon,
  ArrowLeft01Icon,
} from "@hugeicons/core-free-icons";

// Cart Item Type
type CartItem = {
  id: string;
  model: string;
  price: string;
  quantity: number;
  img: string;
};

export default function CartPage() {
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [total, setTotal] = useState(0);
  const [isClient, setIsClient] = useState(false);
  const [taxRate] = useState(0.1); // 10% tax

  // Handle price parsing safely (e.g., "$79,990" -> 79990)
  const parsePrice = (priceStr: string): number => {
    const cleaned = priceStr.replace(/[$,]/g, '');
    const num = parseFloat(cleaned);
    return isNaN(num) ? 0 : num;
  };

  // Calculate total price based on items
  const calculateTotal = (items: CartItem[]) => {
    const sum = items.reduce((acc, item) => {
      const priceNum = parsePrice(item.price);
      return acc + priceNum * item.quantity;
    }, 0);
    setTotal(sum);
  };

  // Centralized Load function - wrapped in useCallback for performance
  const loadCart = useCallback(() => {
    if (typeof window === 'undefined') return;
    
    try {
      const savedCart = localStorage.getItem("cartItems");
      if (savedCart) {
        const parsed: CartItem[] = JSON.parse(savedCart);
        setCartItems(parsed);
        calculateTotal(parsed);
      } else {
        setCartItems([]);
        setTotal(0);
      }
    } catch (error) {
      console.error("Error loading cart:", error);
    }
  }, []);

  useEffect(() => {
    setIsClient(true);
    loadCart();
    
    window.addEventListener("cartUpdated", loadCart);
    window.addEventListener("storage", loadCart); // Syncs if updated in another tab

    return () => {
      window.removeEventListener("cartUpdated", loadCart);
      window.removeEventListener("storage", loadCart);
    };
  }, [loadCart]);

  // Helper to sync all storage keys and notify the Navbar
  const syncStorage = (updatedItems: CartItem[]) => {
    try {
      localStorage.setItem("cartItems", JSON.stringify(updatedItems));
      const totalCount = updatedItems.reduce((sum, item) => sum + item.quantity, 0);
      localStorage.setItem("cartCount", totalCount.toString());
      
      // Dispatch event to update Navbar instantly
      window.dispatchEvent(new Event("cartUpdated"));
    } catch (error) {
      console.error("Error syncing storage:", error);
    }
  };

  // Update quantity
  const updateQuantity = (id: string, delta: number) => {
    const updated = cartItems
      .map((item) =>
        item.id === id 
          ? { ...item, quantity: Math.max(0, item.quantity + delta) } 
          : item
      )
      .filter((item) => item.quantity > 0);

    setCartItems(updated);
    syncStorage(updated);
    calculateTotal(updated);
  };

  // Remove item
  const removeItem = (id: string) => {
    const updated = cartItems.filter((item) => item.id !== id);
    setCartItems(updated);
    syncStorage(updated);
    calculateTotal(updated);
  };

  const taxAmount = total * taxRate;
  const grandTotal = total + taxAmount;

  // Show loading state while checking client-side
  if (!isClient) {
    return (
      <div className="min-h-screen bg-[#101922] text-white py-24 px-8 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-[#258cf4] mx-auto mb-4"></div>
          <p>Loading cart...</p>
        </div>
      </div>
    );
  }

  // Empty cart state
  if (cartItems.length === 0) {
    return (
      <div className="min-h-screen bg-[#101922] text-white py-24 px-8">
        <div className="max-w-4xl mx-auto text-center">
          <HugeiconsIcon 
            icon={ShoppingCart01Icon} 
            size={80} 
            color="#258cf4" 
            className="mx-auto mb-8 opacity-50" 
          />
          <h1 className="text-4xl font-bold mb-4">Your Cart is Empty</h1>
          <p className="text-zinc-400 text-lg mb-12">
            Looks like you haven't added any vehicles yet.
          </p>
          <Link href="/">
            <button className="bg-[#258cf4] px-8 py-4 rounded-lg font-bold text-lg hover:bg-blue-600 transition-all">
              Explore Fleet
            </button>
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#101922] text-white py-24 px-8">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="flex items-center gap-4 mb-12">
          <Link href="/products">
            <button className="p-2 hover:bg-zinc-800 rounded-full transition">
              <HugeiconsIcon icon={ArrowLeft01Icon} size={24} />
            </button>
          </Link>
          <h1 className="text-4xl font-bold">
            Your Cart ({cartItems.reduce((sum, item) => sum + item.quantity, 0)} items)
          </h1>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          {/* Cart Items */}
          <div className="lg:col-span-2 space-y-6">
            {cartItems.map((item) => (
              <div 
                key={item.id} 
                className="bg-[#182634] rounded-xl p-6 flex gap-6 border border-zinc-800 hover:border-zinc-700 transition-colors"
              >
                <div className="w-32 h-32 rounded-lg overflow-hidden flex-shrink-0 relative">
                  <img
                    src={item.img}
                    alt={item.model}
                    className="w-full h-full object-cover"
                    onError={(e) => {
                      (e.target as HTMLImageElement).src = "https://images.unsplash.com/photo-1544636331-e26879cd4d9b?auto=format&fit=crop&q=80&w=300";
                    }}
                  />
                </div>

                <div className="flex-1">
                  <h3 className="text-xl font-bold mb-2">{item.model}</h3>
                  <p className="text-2xl font-semibold text-[#258cf4] mb-4">
                    ${item.price}
                  </p>

                  {/* Quantity Controls */}
                  <div className="flex items-center gap-4">
                    <button
                      onClick={() => updateQuantity(item.id, -1)}
                      className="w-10 h-10 rounded-full bg-zinc-700 hover:bg-zinc-600 transition-colors flex items-center justify-center disabled:opacity-50"
                      disabled={item.quantity <= 1}
                    >
                      -
                    </button>
                    <span className="text-lg font-bold w-12 text-center">
                      {item.quantity}
                    </span>
                    <button
                      onClick={() => updateQuantity(item.id, 1)}
                      className="w-10 h-10 rounded-full bg-[#258cf4] hover:bg-blue-600 transition-colors flex items-center justify-center"
                    >
                      +
                    </button>
                  </div>
                </div>

                <button
                  onClick={() => removeItem(item.id)}
                  className="text-red-500 hover:text-red-400 transition p-2"
                  title="Remove"
                >
                  <HugeiconsIcon icon={Delete01Icon} size={24} />
                </button>
              </div>
            ))}
          </div>

          {/* Summary */}
          <div className="bg-[#182634] rounded-xl p-8 border border-zinc-800 h-fit sticky top-24">
            <h2 className="text-2xl font-bold mb-6">Order Summary</h2>
            <div className="space-y-4 mb-8">
              <div className="flex justify-between">
                <span className="text-zinc-400">Subtotal</span>
                <span className="font-semibold">${total.toLocaleString(undefined, { minimumFractionDigits: 2 })}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-zinc-400">Estimated Shipping</span>
                <span className="font-semibold">$0.00</span>
              </div>
              <div className="flex justify-between">
                <span className="text-zinc-400">Tax (10%)</span>
                <span className="font-semibold">
                  ${taxAmount.toLocaleString(undefined, { minimumFractionDigits: 2 })}
                </span>
              </div>
              <div className="border-t border-zinc-700 pt-4 flex justify-between text-xl font-bold">
                <span>Total</span>
                <span>${grandTotal.toLocaleString(undefined, { minimumFractionDigits: 2 })}</span>
              </div>
            </div>

            <button 
              className="w-full bg-[#258cf4] py-4 rounded-lg font-bold text-lg hover:bg-blue-600 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
              disabled={cartItems.length === 0}
              onClick={() => alert("Checkout would proceed here")}
            >
              Proceed to Checkout
            </button>

            <Link href="/products">
              <button className="w-full mt-4 border border-zinc-700 py-4 rounded-lg font-bold hover:bg-zinc-800 transition-all">
                Continue Shopping
              </button>
            </Link>
            
            <p className="text-xs text-zinc-500 mt-6 text-center">
              *Tax calculation is an estimate. Actual charges may vary.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}