"use client";

import { useState, useEffect } from "react";
import { HugeiconsIcon } from "@hugeicons/react";
import { 
  ViewIcon, 
  ShoppingCart01Icon, 
  Cancel01Icon,
  // DashboardSpeed02Icon,
  // LicenseIcon,
  // Refresh03FreeIcons,
  ArtificialIntelligence01Icon,
  ShieldIcon,
  FlashIcon,
  TwitterIcon,
  Facebook02Icon,
  InstagramIcon
} from "@hugeicons/core-free-icons";
import db from "../lib/coco";

// Cart Item Type
type CartItem = {
  index: number;
  model: string;
  price: string;
  quantity: number;
  img: string;
};

export default function Products() {
  // --- STATE ---
  const [listProducts, setListProducts] = useState<any[]>([]);
  const [quantities, setQuantities] = useState<number[]>([]);
  const [selectedProduct, setSelectedProduct] = useState<any | null>(null);
  const [loading, setLoading] = useState(true);

  // --- INITIAL FETCH ---
  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const products = await db.listDocuments("cart");
        setListProducts(products);
        
        // Initialize quantities array based on fetched products
        const saved = localStorage.getItem("cartItems");
        const newQuantities = new Array(products.length).fill(0);
        
        if (saved) {
          const parsed: CartItem[] = JSON.parse(saved);
          parsed.forEach((item) => {
            if (item.index < newQuantities.length) {
              newQuantities[item.index] = item.quantity;
            }
          });
        }
        setQuantities(newQuantities);
      } catch (error) {
        console.error("Error fetching products:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchProducts();
  }, []);

  // --- CART LOGIC ---
  const syncCart = (updatedQuantities: number[]) => {
    const itemsToSave: CartItem[] = updatedQuantities
      .map((q, i) => ({
        index: i,
        model: listProducts[i].data.model,
        price: listProducts[i].data.price,
        quantity: q,
        img: listProducts[i].data.imageUrl,
      }))
      .filter((item) => item.quantity > 0);

    localStorage.setItem("cartItems", JSON.stringify(itemsToSave));
    const totalCount = itemsToSave.reduce((sum, item) => sum + item.quantity, 0);
    localStorage.setItem("cartCount", totalCount.toString());
    window.dispatchEvent(new Event("cartUpdated"));
  };

  const updateQuantity = (index: number, delta: number) => {
    const newQuantities = [...quantities];
    newQuantities[index] = Math.max(0, newQuantities[index] + delta);
    setQuantities(newQuantities);
    syncCart(newQuantities);
  };

  const handleAddToCart = (index: number) => {
    if (quantities[index] === 0) {
      updateQuantity(index, 1);
    }
  };

  return (
    <div className="py-24 px-8 bg-[#101922] min-h-screen">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-16">
          <h1 className="text-white text-4xl md:text-5xl font-bold tracking-tight mb-3">
            Explore the Fleet
          </h1>
          <p className="text-zinc-500 text-lg">
            Designed for performance and safety
          </p>
        </div>

        {/* Product Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
          {!loading ? (
            listProducts.map((item, index) => {
              const quantity = quantities[index];
              const isInCart = quantity > 0;

              return (
                <div
                  key={index}
                  className="group flex flex-col bg-[#182634] rounded-xl overflow-hidden border border-zinc-800 hover:border-zinc-500 transition-all duration-300"
                >
                  {/* Image Section */}
                  <div className="relative h-64 overflow-hidden">
                    {item.data.inStock !== undefined && (
                      <span className={`absolute top-4 left-4 z-20 px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-widest border ${
                        item.data.inStock 
                        ? "bg-green-600/30 text-green-200 border-green-500/20" 
                        : "bg-red-600/30 text-red-200 border-red-500/20"
                      }`}>
                        {item.data.inStock ? "In stock" : "Out of stock"}
                      </span>
                    )}
                    <img
                      src={item.data.imageUrl}
                      alt={item.data.model}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                    />
                  </div>

                  {/* Content Section */}
                  <div className="p-8 flex flex-col flex-grow">
                    <div className="flex justify-between items-start mb-6">
                      <h2 className="text-white text-2xl font-bold">{item.data.model}</h2>
                      <div className="text-right">
                        <p className="text-[#258cf4] text-xl font-bold">{item.data.power}HP</p>
                        <p className="text-zinc-500 text-[10px] uppercase tracking-[0.2em]">{item.data.range}MI</p>
                      </div>
                    </div>

                    <div className="mb-8">
                      <p className="text-zinc-500 text-[10px] uppercase tracking-[0.2em] mb-1">Starting At</p>
                      <p className="text-white text-2xl font-semibold">${item.data.price}</p>
                      <span className={`inline-flex items-center rounded-full px-3 py-1 text-xs font-bold mt-4 ${
                        item.data.carCondition === "New" 
                        ? "bg-green-600/30 text-green-200 border border-green-500/20" 
                        : "bg-yellow-600/30 text-yellow-200 border border-yellow-500/20"
                      }`}>
                        {item.data.carCondition}
                      </span>
                    </div>

                    {/* Buttons & Quantity */}
                    <div className="mt-auto space-y-3">
                      <div className="flex gap-3">
                        <button
                          onClick={() => handleAddToCart(index)}
                          className={`flex-grow py-3 rounded font-bold text-xs transition-colors flex items-center justify-center gap-2 ${
                            isInCart ? "bg-zinc-700 text-zinc-300" : "bg-[#258cf4] text-white hover:bg-blue-600"
                          }`}
                        >
                          <HugeiconsIcon icon={ShoppingCart01Icon} size={18} />
                          {isInCart ? "ADDED TO CART" : "ADD TO CART"}
                        </button>
                        <button
                          onClick={() => setSelectedProduct(item)}
                          className="aspect-square bg-[#258cf4] text-white p-3 rounded hover:bg-blue-600 transition-all flex items-center justify-center"
                        >
                          <HugeiconsIcon icon={ViewIcon} size={20} />
                        </button>
                      </div>

                      {isInCart && (
                        <div className="flex items-center justify-center gap-4 bg-[#1a2632] rounded-lg py-2">
                          <button
                            onClick={() => updateQuantity(index, -1)}
                            className="w-10 h-10 rounded-full bg-zinc-700 text-white hover:bg-zinc-600 transition-colors"
                          > - </button>
                          <span className="text-white font-bold text-lg min-w-[40px] text-center">{quantity}</span>
                          <button
                            onClick={() => updateQuantity(index, 1)}
                            className="w-10 h-10 rounded-full bg-[#258cf4] text-white hover:bg-blue-600 transition-colors"
                          > + </button>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              );
            })
          ) : (
            <div className="col-span-full text-center py-20 text-zinc-500">Loading Fleet...</div>
          )}
        </div>
      </div>

      {/* --- PREVIEW MODAL --- */}
      {selectedProduct && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-6">
          {/* Blur Backdrop */}
          <div 
            className="absolute inset-0 bg-black/80 backdrop-blur-md" 
            onClick={() => setSelectedProduct(null)} 
          />
          
          {/* Modal Container */}
          <div className="relative bg-[#182634] w-full max-w-4xl max-h-[90vh] overflow-hidden rounded-2xl border border-zinc-700 shadow-2xl flex flex-col md:flex-row">
            {/* Close Button */}
            <button 
              onClick={() => setSelectedProduct(null)}
              className="absolute top-4 right-4 z-10 p-2 bg-black/40 text-white rounded-full hover:bg-red-500 transition-colors"
            >
              <HugeiconsIcon icon={Cancel01Icon} size={20} />
            </button>

            {/* Modal Image */}
            <div className="w-full md:w-1/2 h-64 md:h-auto overflow-hidden">
              <img 
                src={selectedProduct.data.imageUrl} 
                alt={selectedProduct.data.model} 
                className="w-full h-full object-cover"
              />
            </div>

            {/* Modal Content */}
            <div className="w-full md:w-1/2 p-8 md:p-12 overflow-y-auto">
              <div className="mb-8">
                <p className="text-[#258cf4] text-xs font-bold uppercase tracking-widest mb-2">Technical Specifications</p>
                <h2 className="text-white text-4xl font-bold mb-4">{selectedProduct.data.model}</h2>
                <p className="text-zinc-400 text-sm leading-relaxed">
                  Precision engineered for the future. The {selectedProduct.data.model} combines 
                  advanced aerodynamics with a high-performance powertrain.
                </p>
              </div>

              <div className="grid grid-cols-2 gap-6 mb-10">
                <div className="border-l border-zinc-700 pl-4">
                  <p className="text-zinc-500 text-[10px] uppercase tracking-widest mb-1">Performance</p>
                  <p className="text-white text-lg font-bold">{selectedProduct.data.power} HP</p>
                </div>
                <div className="border-l border-zinc-700 pl-4">
                  <p className="text-zinc-500 text-[10px] uppercase tracking-widest mb-1">Total Range</p>
                  <p className="text-white text-lg font-bold">{selectedProduct.data.range} MI</p>
                </div>
                <div className="border-l border-zinc-700 pl-4">
                  <p className="text-zinc-500 text-[10px] uppercase tracking-widest mb-1">Configuration</p>
                  <p className="text-white text-lg font-bold">AWD Dual Motor</p>
                </div>
                <div className="border-l border-zinc-700 pl-4">
                  <p className="text-zinc-500 text-[10px] uppercase tracking-widest mb-1">Est. Value</p>
                  <p className="text-[#258cf4] text-lg font-bold">${selectedProduct.data.price}</p>
                </div>
              </div>

              <button 
                onClick={() => setSelectedProduct(null)}
                className="w-full py-4 bg-white text-black font-bold rounded-lg hover:bg-blue-600 hover:text-white transition-all text-xs uppercase tracking-widest"
              >
                Close Details
              </button>
            </div>
          </div>
        </div>
      )}

      {/* --- FEATURES ROW --- */}
      <div className="bg-[#0d141b] py-20 px-8  mt-20">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-12">
          <div className="flex flex-col items-center text-center group">
            <div className="w-16 h-16 bg-[#182634] rounded-2xl flex items-center justify-center mb-6 border border-zinc-800 group-hover:border-[#258cf4] transition-all">
              <HugeiconsIcon icon={ArtificialIntelligence01Icon} size={32} className="text-[#258cf4]" />
            </div>
            <h3 className="text-white text-xl font-bold mb-3 tracking-widest uppercase">Autopilot</h3>
            <p className="text-zinc-500 text-sm leading-relaxed max-w-xs">Full self-driving capability enabled through a sophisticated AI-neural network.</p>
          </div>
          <div className="flex flex-col items-center text-center group">
            <div className="w-16 h-16 bg-[#182634] rounded-2xl flex items-center justify-center mb-6 border border-zinc-800 group-hover:border-green-500 transition-all">
              <HugeiconsIcon icon={ShieldIcon} size={32} className="text-green-500" />
            </div>
            <h3 className="text-white text-xl font-bold mb-3 tracking-widest uppercase">5-Star Safety</h3>
            <p className="text-zinc-500 text-sm leading-relaxed max-w-xs">Engineered to exceed safety standards with fortified battery-pack protection.</p>
          </div>
          <div className="flex flex-col items-center text-center group">
            <div className="w-16 h-16 bg-[#182634] rounded-2xl flex items-center justify-center mb-6 border border-zinc-800 group-hover:border-yellow-500 transition-all">
              <HugeiconsIcon icon={FlashIcon} size={32} className="text-yellow-500" />
            </div>
            <h3 className="text-white text-xl font-bold mb-3 tracking-widest uppercase">Charging</h3>
            <p className="text-zinc-500 text-sm leading-relaxed max-w-xs">Charge up to 200 miles in 15 minutes at our ultra-fast global network hubs.</p>
          </div>
        </div>
      </div>

         
    </div>
  );
}


