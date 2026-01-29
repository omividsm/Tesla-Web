"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { HugeiconsIcon } from "@hugeicons/react";
import {
  ArrowLeft01Icon,
  Delete01Icon,
  ShoppingBag01Icon,
  ArrowRight01Icon,
  PackageIcon,
} from "@hugeicons/core-free-icons";

type CartItem = {
  index: number;
  model: string;
  price: string;
  quantity: number;
  img: string;
  productId: string;
};

export default function CartPage() {
  const router = useRouter();
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadCart();
  }, []);

  const loadCart = () => {
    const saved = localStorage.getItem("cartItems");
    if (saved) {
      const parsed: CartItem[] = JSON.parse(saved);
      setCartItems(parsed);
    }
    setLoading(false);
  };

  const updateQuantity = (index: number, delta: number) => {
    const updated = [...cartItems];
    const item = updated[index];
    item.quantity = Math.max(1, item.quantity + delta);
    
    setCartItems(updated);
    localStorage.setItem("cartItems", JSON.stringify(updated));
    
    const totalCount = updated.reduce((sum, item) => sum + item.quantity, 0);
    localStorage.setItem("cartCount", totalCount.toString());
    window.dispatchEvent(new Event("cartUpdated"));
  };

  const removeItem = (index: number) => {
    const updated = cartItems.filter((_, i) => i !== index);
    setCartItems(updated);
    localStorage.setItem("cartItems", JSON.stringify(updated));
    
    const totalCount = updated.reduce((sum, item) => sum + item.quantity, 0);
    localStorage.setItem("cartCount", totalCount.toString());
    window.dispatchEvent(new Event("cartUpdated"));
  };

  const clearCart = () => {
    if (confirm("Are you sure you want to clear your cart?")) {
      setCartItems([]);
      localStorage.removeItem("cartItems");
      localStorage.setItem("cartCount", "0");
      window.dispatchEvent(new Event("cartUpdated"));
    }
  };

  const subtotal = cartItems.reduce((sum, item) => {
    return sum + parseFloat(item.price.replace(/,/g, "")) * item.quantity;
  }, 0);

  const tax = subtotal * 0.08;
  const shipping = subtotal > 50000 ? 0 : 1500;
  const total = subtotal + tax + shipping;

  if (loading) {
    return (
      <div className="min-h-screen bg-[#101922] flex items-center justify-center">
        <div className="animate-spin rounded-full h-16 w-16 border-t-2 border-b-2 border-blue-500"></div>
      </div>
    );
  }

  if (cartItems.length === 0) {
    return (
      <div className="min-h-screen bg-[#101922] flex items-center justify-center px-4">
        <div className="text-center max-w-md">
          <div className="w-32 h-32 bg-zinc-800 rounded-full flex items-center justify-center mx-auto mb-8">
            <HugeiconsIcon icon={ShoppingBag01Icon} size={64} className="text-zinc-600" />
          </div>
          <h1 className="text-white text-4xl font-bold mb-4">Your Cart is Empty</h1>
          <p className="text-zinc-400 text-lg mb-8">
            Looks like you haven't added any vehicles to your cart yet.
          </p>
          <Link href="/products">
            <button className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-4 rounded-lg font-bold text-lg transition-colors inline-flex items-center gap-2">
              <HugeiconsIcon icon={PackageIcon} size={24} />
              Browse Vehicles
            </button>
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#101922] py-24 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <Link href="/products">
            <button className="flex items-center gap-2 text-zinc-400 hover:text-white transition-colors mb-4">
              <HugeiconsIcon icon={ArrowLeft01Icon} size={20} />
              Continue Shopping
            </button>
          </Link>
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-white text-4xl font-bold">Shopping Cart</h1>
              <p className="text-zinc-400 mt-2">{cartItems.length} item{cartItems.length !== 1 ? 's' : ''} in your cart</p>
            </div>
            {cartItems.length > 0 && (
              <button
                onClick={clearCart}
                className="text-red-500 hover:text-red-400 text-sm font-medium transition-colors"
              >
                Clear Cart
              </button>
            )}
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Cart Items */}
          <div className="lg:col-span-2 space-y-4">
            {cartItems.map((item, index) => (
              <div
                key={index}
                className="bg-[#182634] rounded-xl border border-zinc-700 p-6 hover:border-zinc-600 transition-all"
              >
                <div className="flex gap-6">
                  {/* Image */}
                  <div className="w-48 h-32 rounded-lg overflow-hidden flex-shrink-0 bg-zinc-900">
                    <img
                      src={item.img}
                      alt={item.model}
                      className="w-full h-full object-cover"
                    />
                  </div>

                  {/* Details */}
                  <div className="flex-1 flex flex-col justify-between">
                    <div>
                      <h3 className="text-white text-2xl font-bold mb-2">{item.model}</h3>
                      <p className="text-blue-400 text-2xl font-bold">${item.price}</p>
                    </div>

                    <div className="flex items-center justify-between mt-4">
                      {/* Quantity Controls */}
                      <div className="flex items-center gap-4 bg-[#101922] rounded-lg p-2">
                        <button
                          onClick={() => updateQuantity(index, -1)}
                          className="w-8 h-8 rounded-md bg-zinc-700 text-white hover:bg-zinc-600 transition-colors flex items-center justify-center font-bold"
                        >
                          -
                        </button>
                        <span className="text-white font-bold text-lg min-w-[40px] text-center">
                          {item.quantity}
                        </span>
                        <button
                          onClick={() => updateQuantity(index, 1)}
                          className="w-8 h-8 rounded-md bg-blue-600 text-white hover:bg-blue-700 transition-colors flex items-center justify-center font-bold"
                        >
                          +
                        </button>
                      </div>

                      {/* Total & Remove */}
                      <div className="flex items-center gap-6">
                        <div className="text-right">
                          <p className="text-zinc-500 text-sm">Total</p>
                          <p className="text-white text-xl font-bold">
                            ${(parseFloat(item.price.replace(/,/g, "")) * item.quantity).toLocaleString()}
                          </p>
                        </div>
                        <button
                          onClick={() => removeItem(index)}
                          className="text-red-500 hover:text-red-400 transition-colors p-2"
                          title="Remove item"
                        >
                          <HugeiconsIcon icon={Delete01Icon} size={24} />
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Order Summary */}
          <div className="lg:col-span-1">
            <div className="bg-[#182634] rounded-xl border border-zinc-700 p-8 sticky top-24">
              <h2 className="text-white text-2xl font-bold mb-6">Order Summary</h2>

              <div className="space-y-4 mb-6">
                <div className="flex justify-between text-zinc-400">
                  <span>Subtotal</span>
                  <span className="text-white font-semibold">${subtotal.toLocaleString()}</span>
                </div>
                <div className="flex justify-between text-zinc-400">
                  <span>Tax (8%)</span>
                  <span className="text-white font-semibold">
                    ${tax.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                  </span>
                </div>
                <div className="flex justify-between text-zinc-400">
                  <span>Shipping</span>
                  <span className="text-white font-semibold">
                    {shipping === 0 ? (
                      <span className="text-green-500">FREE</span>
                    ) : (
                      `$${shipping.toLocaleString()}`
                    )}
                  </span>
                </div>
                {subtotal < 50000 && subtotal > 0 && (
                  <div className="bg-blue-500/10 border border-blue-500/20 rounded-lg p-3">
                    <p className="text-blue-400 text-xs">
                      Add ${(50000 - subtotal).toLocaleString()} more for FREE shipping
                    </p>
                  </div>
                )}
              </div>

              <div className="border-t border-zinc-700 pt-6 mb-6">
                <div className="flex justify-between text-white text-2xl font-bold">
                  <span>Total</span>
                  <span>
                    ${total.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                  </span>
                </div>
              </div>

              <Link href="/checkout">
                <button className="w-full bg-blue-600 hover:bg-blue-700 text-white py-4 rounded-lg font-bold text-lg transition-colors flex items-center justify-center gap-2 shadow-lg shadow-blue-500/20">
                  Proceed to Checkout
                  <HugeiconsIcon icon={ArrowRight01Icon} size={24} />
                </button>
              </Link>

              <div className="mt-6 space-y-3">
                <div className="flex items-center gap-2 text-zinc-400 text-sm">
                  <span>🔒</span>
                  <span>Secure checkout</span>
                </div>
                <div className="flex items-center gap-2 text-zinc-400 text-sm">
                  <span>✓</span>
                  <span>Free returns within 30 days</span>
                </div>
                <div className="flex items-center gap-2 text-zinc-400 text-sm">
                  <span>⚡</span>
                  <span>Fast delivery nationwide</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
