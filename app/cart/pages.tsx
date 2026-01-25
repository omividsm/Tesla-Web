"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { HugeiconsIcon } from "@hugeicons/react";
import {
  ShoppingCart01Icon,
  Delete01Icon,
  ArrowLeft01Icon,
} from "@hugeicons/core-free-icons";

// Cart Item Type
type CartItem = {
  index: number; // Reference to original product index (for simplicity)
  model: string;
  price: string;
  quantity: number;
  img: string;
};

export default function CartPage() {
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [total, setTotal] = useState(0);

  const products = [
    {
      model: "Model S",
      price: "79,990",
      img: "https://lh3.googleusercontent.com/aida-public/AB6AXuDuy8O6Cpd1dRPJWJonzvjR1Gi1TY3wlKvXlPPrCt8zx_fW-MuG3LLRWH_o6zXAQEX61M9jvhgdivFOOYCufMmO4f-aCGyyELzvdiTuYcPZfk5nVmCkDdyBYYRaN0z1go2Qlk9ZLq7vJZOSCVsx-pwvbEkTJR3yUIUTJoDRyXcyuYZxl5jXUP-C9As97mIOAIAE1XtD_g_7RpXQarmvOzTo0YUJZH-5nq_f63I6czNVk8IwlWJrtXjLNMrMDUil_WfxSPdoTxkJjx_e",
    },
    {
      model: "Model 3",
      price: "109,990",
      img: "https://lh3.googleusercontent.com/aida-public/AB6AXuA-Eec9MP5LlzSPRtnjPVSp05Oij4wIIwcs_STJwxv2zTZNLgEiXKL6bMUAX600FMD8TSwsGsFuD76L0qroxzamjPQxfh4COcXfbogEdo1xjQq4KpN1VUtbSIbPy35TeaYwhEItopFLw7o6cywVnkqgf2Uy7eEX_VLM7vCG34koZcnXLweyiss7GpcN6yCj1FBidVIea5xfbVgMNFxzFXVSGk2MIUvN0OlSPofpKc8jCh6GPWW3YFFiQIN7MveiVlQ0OaJ02VuX7krj",
    },
    {
      model: "Model Y",
      price: "200,000",
      img: "https://lh3.googleusercontent.com/aida-public/AB6AXuDOPtQ_J1p2bp1u3b_9Fjk70TcrM5DbYCb327LWsFqEHTm8TSxOO1q8hurwb04Km_J7_vkbRYQCi5l8VbNCbkW9X3n_g33H8TwkfHzJ5qlo7SXrtSe6Jrvc6gWpZXL6tiehzZJ0dTuksMBTw_tYQEu2RNbQPJBc0ykpUYGiAWPpc8NfleMTTJrSw_wCGjEs_KiS4O866FGiFipEoBpJ4s5JsFaAr1Zpawztgqax1nRr6Pt4Y6IYN858YXJK4RnUfzhoUDFnQikVPwPP",
    },
  ];

  // Load cart from localStorage on mount
  useEffect(() => {
    const loadCart = () => {
      const savedCart = localStorage.getItem("cartItems");
      if (savedCart) {
        const parsed: CartItem[] = JSON.parse(savedCart);
        setCartItems(parsed);
        calculateTotal(parsed);
      }
    };

    loadCart();

    // Listen for updates from other pages
    window.addEventListener("cartUpdated", loadCart);
    return () => window.removeEventListener("cartUpdated", loadCart);
  }, []);

  // Calculate total price
  const calculateTotal = (items: CartItem[]) => {
    const sum = items.reduce((acc, item) => {
      const priceNum = parseFloat(item.price.replace(/[^0-9.-]+/g, ""));
      return acc + priceNum * item.quantity;
    }, 0);
    setTotal(sum);
  };

  // Update quantity
  const updateQuantity = (index: number, delta: number) => {
    const updated = cartItems.map((item, i) =>
      i === index ? { ...item, quantity: Math.max(0, item.quantity + delta) } : item
    ).filter(item => item.quantity > 0); // Remove if 0

    setCartItems(updated);
    localStorage.setItem("cartItems", JSON.stringify(updated));
    localStorage.setItem("cartCount", updated.reduce((sum, item) => sum + item.quantity, 0).toString());
    window.dispatchEvent(new Event("cartUpdated"));
    calculateTotal(updated);
  };

  // Remove item
  const removeItem = (index: number) => {
    const updated = cartItems.filter((_, i) => i !== index);
    setCartItems(updated);
    localStorage.setItem("cartItems", JSON.stringify(updated));
    localStorage.setItem("cartCount", updated.reduce((sum, item) => sum + item.quantity, 0).toString());
    window.dispatchEvent(new Event("cartUpdated"));
    calculateTotal(updated);
  };

  // Empty cart state
  if (cartItems.length === 0) {
    return (
      <div className="min-h-screen bg-[#101922] text-white py-24 px-8">
        <div className="max-w-4xl mx-auto text-center">
          <HugeiconsIcon icon={ShoppingCart01Icon} size={80} color="#258cf4" className="mx-auto mb-8 opacity-50" />
          <h1 className="text-4xl font-bold mb-4">Your Cart is Empty</h1>
          <p className="text-zinc-400 text-lg mb-12">Looks like you haven't added any vehicles yet.</p>
          <Link href="/products">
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
          <h1 className="text-4xl font-bold">Your Cart ({cartItems.reduce((sum, item) => sum + item.quantity, 0)} items)</h1>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          {/* Cart Items */}
          <div className="lg:col-span-2 space-y-6">
            {cartItems.map((item, index) => (
              <div key={index} className="bg-[#182634] rounded-xl p-6 flex gap-6 border border-zinc-800">
                <div className="w-32 h-32 rounded-lg overflow-hidden flex-shrink-0">
                  <img
                    src={products[item.index].img}
                    alt={item.model}
                    className="w-full h-full object-cover"
                  />
                </div>

                <div className="flex-1">
                  <h3 className="text-xl font-bold mb-2">{item.model}</h3>
                  <p className="text-2xl font-semibold text-[#258cf4] mb-4">${item.price}</p>

                  {/* Quantity Controls */}
                  <div className="flex items-center gap-4">
                    <button
                      onClick={() => updateQuantity(index, -1)}
                      className="w-10 h-10 rounded-full bg-zinc-700 hover:bg-zinc-600 transition-colors flex items-center justify-center"
                    >
                      -
                    </button>
                    <span className="text-lg font-bold w-12 text-center">{item.quantity}</span>
                    <button
                      onClick={() => updateQuantity(index, 1)}
                      className="w-10 h-10 rounded-full bg-[#258cf4] hover:bg-blue-600 transition-colors flex items-center justify-center"
                    >
                      +
                    </button>
                  </div>
                </div>

                <button
                  onClick={() => removeItem(index)}
                  className="text-red-500 hover:text-red-400 transition"
                  title="Remove"
                >
                  <HugeiconsIcon icon={Delete01Icon} size={24} />
                </button>
              </div>
            ))}
          </div>

          {/* Summary */}
          <div className="bg-[#182634] rounded-xl p-8 border border-zinc-800 h-fit">
            <h2 className="text-2xl font-bold mb-6">Order Summary</h2>
            <div className="space-y-4 mb-8">
              <div className="flex justify-between">
                <span className="text-zinc-400">Subtotal</span>
                <span className="font-semibold">${total.toLocaleString()}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-zinc-400">Tax</span>
                <span className="font-semibold">$0</span>
              </div>
              <div className="border-t border-zinc-700 pt-4 flex justify-between text-xl font-bold">
                <span>Total</span>
                <span>${total.toLocaleString()}</span>
              </div>
            </div>

            <button className="w-full bg-[#258cf4] py-4 rounded-lg font-bold text-lg hover:bg-blue-600 transition-all">
              Proceed to Checkout
            </button>

            <Link href="/products">
              <button className="w-full mt-4 border border-zinc-700 py-4 rounded-lg font-bold hover:bg-zinc-800 transition-all">
                Continue Shopping
              </button>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}