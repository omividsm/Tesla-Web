"use client";

import { useState, useEffect } from "react";
import { HugeiconsIcon } from "@hugeicons/react";
import { ViewIcon, ShoppingCart01Icon } from "@hugeicons/core-free-icons";

// Cart Item Type (for localStorage sync)
type CartItem = {
  index: number;
  model: string;
  price: string;
  quantity: number;
  img: string;
};

export default function Products() {
  // Per-product quantity state (0 = not in cart)
  const [quantities, setQuantities] = useState<number[]>([0, 0, 0]);

  const products = [
    {
      model: "Model S",
      time: "2.6s",
      miles: "0-60 mph",
      price: "79,990",
      img: "https://lh3.googleusercontent.com/aida-public/AB6AXuDuy8O6Cpd1dRPJWJonzvjR1Gi1TY3wlKvXlPPrCt8zx_fW-MuG3LLRWH_o6zXAQEX61M9jvhgdivFOOYCufMmO4f-aCGyyELzvdiTuYcPZfk5nVmCkDdyBYYRaN0z1go2Qlk9ZLq7vJZOSCVsx-pwvbEkTJR3yUIUTJoDRyXcyuYZxl5jXUP-C9As97mIOAIAE1XtD_g_7RpXQarmvOzTo0YUJZH-5nq_f63I6czNVk8IwlWJrtXjLNMrMDUil_WfxSPdoTxkJjx_e",
      tag: "Best Seller",
      tagColor: "bg-blue-600",
    },
    {
      model: "Model 3",
      time: "1.99s",
      miles: "0-60 mph",
      price: "109,990",
      img: "https://lh3.googleusercontent.com/aida-public/AB6AXuA-Eec9MP5LlzSPRtnjPVSp05Oij4wIIwcs_STJwxv2zTZNLgEiXKL6bMUAX600FMD8TSwsGsFuD76L0qroxzamjPQxfh4COcXfbogEdo1xjQq4KpN1VUtbSIbPy35TeaYwhEItopFLw7o6cywVnkqgf2Uy7eEX_VLM7vCG34koZcnXLweyiss7GpcN6yCj1FBidVIea5xfbVgMNFxzFXVSGk2MIUvN0OlSPofpKc8jCh6GPWW3YFFiQIN7MveiVlQ0OaJ02VuX7krj",
    },
    {
      model: "Model Y",
      time: "1.1s",
      miles: "0-60 mph",
      price: "200,000",
      img: "https://lh3.googleusercontent.com/aida-public/AB6AXuDOPtQ_J1p2bp1u3b_9Fjk70TcrM5DbYCb327LWsFqEHTm8TSxOO1q8hurwb04Km_J7_vkbRYQCi5l8VbNCbkW9X3n_g33H8TwkfHzJ5qlo7SXrtSe6Jrvc6gWpZXL6tiehzZJ0dTuksMBTw_tYQEu2RNbQPJBc0ykpUYGiAWPpc8NfleMTTJrSw_wCGjEs_KiS4O866FGiFipEoBpJ4s5JsFaAr1Zpawztgqax1nRr6Pt4Y6IYN858YXJK4RnUfzhoUDFnQikVPwPP",
    },
  ];

  // Load quantities from localStorage on mount (persist across refreshes)
  useEffect(() => {
    const saved = localStorage.getItem("cartItems");
    if (saved) {
      const parsed: CartItem[] = JSON.parse(saved);
      const newQuantities = [0, 0, 0];
      parsed.forEach((item) => {
        if (item.index < newQuantities.length) {
          newQuantities[item.index] = item.quantity;
        }
      });
      setQuantities(newQuantities);
    }
  }, []);

  // Full cart sync: saves items + updates count + dispatches event
  const syncCart = () => {
    const cartItems: CartItem[] = quantities
      .map((q, i) => ({
        index: i,
        model: products[i].model,
        price: products[i].price,
        quantity: q,
        img: products[i].img,
      }))
      .filter((item) => item.quantity > 0);

    localStorage.setItem("cartItems", JSON.stringify(cartItems));
    const totalCount = cartItems.reduce((sum, item) => sum + item.quantity, 0);
    localStorage.setItem("cartCount", totalCount.toString());
    window.dispatchEvent(new Event("cartUpdated"));
  };

  // Handle quantity change
  const updateQuantity = (index: number, delta: number) => {
    setQuantities((prev) => {
      const newQuantities = [...prev];
      newQuantities[index] = Math.max(0, newQuantities[index] + delta);
      return newQuantities;
    });
    syncCart(); // Sync full cart after every change
  };

  // Add to cart
  const handleAddToCart = (index: number) => {
    if (quantities[index] === 0) {
      updateQuantity(index, 1);
    }
  };

  return (
    <div className="py-24 px-8 bg-[#101922] min-h-screen">
      <div className="max-w-7xl mx-auto">
        <div className="mb-16">
          <h1 className="text-white text-4xl md:text-5xl font-bold tracking-tight mb-3">
            Explore the Fleet
          </h1>
          <p className="text-zinc-500 text-lg">Designed for performance and safety</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
          {products.map((item, index) => {
            const quantity = quantities[index];
            const isInCart = quantity > 0;

            return (
              <div
                key={index}
                className="group flex flex-col bg-[#182634] rounded-xl overflow-hidden border border-zinc-800 hover:border-zinc-500 transition-all duration-300"
              >
                {/* Image */}
                <div className="relative h-64 overflow-hidden">
                  {item.tag && (
                    <span
                      className={`absolute top-4 left-4 z-20 ${item.tagColor} text-white text-[10px] font-bold uppercase tracking-widest px-3 py-1 rounded-full shadow-lg`}
                    >
                      {item.tag}
                    </span>
                  )}
                  <img
                    src={item.img}
                    alt={item.model}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                  />
                </div>

                {/* Content */}
                <div className="p-8 flex flex-col flex-grow">
                  <div className="flex justify-between items-start mb-6">
                    <h2 className="text-white text-2xl font-bold">{item.model}</h2>
                    <div className="text-right">
                      <p className="text-[#258cf4] text-xl font-bold">{item.time}</p>
                      <p className="text-zinc-500 text-[10px] uppercase tracking-[0.2em]">
                        {item.miles}
                      </p>
                    </div>
                  </div>

                  <div className="mb-8">
                    <p className="text-zinc-500 text-[10px] uppercase tracking-[0.2em] mb-1">
                      Starting At
                    </p>
                    <p className="text-white text-2xl font-semibold">${item.price}</p>
                  </div>

                  {/* Buttons & Quantity */}
                  <div className="mt-auto space-y-3">
                    <div className="flex gap-3">
                      <button
                        onClick={() => handleAddToCart(index)}
                        className={`flex-grow py-3 rounded font-bold text-xs transition-colors flex items-center justify-center gap-2 ${
                          isInCart
                            ? "bg-zinc-700 text-zinc-300"
                            : "bg-[#258cf4] text-white hover:bg-blue-600"
                        }`}
                      >
                        <HugeiconsIcon icon={ShoppingCart01Icon} size={18} />
                        {isInCart ? "ADDED TO CART" : "ADD TO CART"}
                      </button>
                      <button
                        className="aspect-square bg-[#258cf4] text-white p-3 rounded hover:bg-blue-600 transition-all flex items-center justify-center"
                        title="View Specs"
                      >
                        <HugeiconsIcon icon={ViewIcon} size={20} />
                      </button>
                    </div>

                    {/* Quantity Controls */}
                    {isInCart && (
                      <div className="flex items-center justify-center gap-4 bg-[#1a2632] rounded-lg py-2">
                        <button
                          onClick={() => updateQuantity(index, -1)}
                          className="w-10 h-10 rounded-full bg-zinc-700 text-white font-bold hover:bg-zinc-600 transition-colors"
                        >
                          -
                        </button>
                        <span className="text-white font-bold text-lg min-w-[40px] text-center">
                          {quantity}
                        </span>
                        <button
                          onClick={() => updateQuantity(index, 1)}
                          className="w-10 h-10 rounded-full bg-[#258cf4] text-white font-bold hover:bg-blue-600 transition-colors"
                        >
                          +
                        </button>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

          <div>
            
          </div>
<footer>

</footer>
    </div>
  );
}