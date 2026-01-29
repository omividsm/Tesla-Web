"use client";

import { useState, useEffect } from "react";
import { HugeiconsIcon } from "@hugeicons/react";
import {
  ViewIcon,
  Cancel01Icon,
  ShoppingCart01Icon,
  Search01Icon,
  UserCircle02Icon,
  ArtificialIntelligence01Icon,
  ShieldIcon,
  FlashIcon,
} from "@hugeicons/core-free-icons";
import { api, Product, CartItem as ApiCartItem } from "../services/api";
import { showToast } from "./Toast";
import Link from "next/link";
import { useAuth } from "../context/authcontext";

// Local Cart Item Type (UI specific)
type CartItem = {
  index: number;
  id: string; 
  quantity: number;
};

export default function Products() {
  // --- STATE ---
  const [listProducts, setListProducts] = useState<Product[]>([]);
  const [quantities, setQuantities] = useState<number[]>([]);
  const [selectedProduct, setSelectedProduct] = useState<any | null>(null);
  const [loading, setLoading] = useState(true);
  const { user } = useAuth();
  
  // --- SEARCH & FILTER STATE ---
  const [searchQuery, setSearchQuery] = useState("");
  const [filterCondition, setFilterCondition] = useState<"all" | "New" | "Used">("all");
  const [sortBy, setSortBy] = useState<"default" | "price-low" | "price-high" | "name">("default");

  const [error, setError] = useState("");

  // --- INITIAL FETCH WITH SMART CACHING ---
  useEffect(() => {
    const fetchProducts = async () => {
      console.log('🏪 Fetching products...');
      const startTime = performance.now();
      
      // STEP 1: Load from cache IMMEDIATELY (instant!)
      const cached = localStorage.getItem('products_cache');
      const cacheTime = localStorage.getItem('products_cache_time');
      
      if (cached) {
        try {
          const cachedProducts = JSON.parse(cached);
          console.log('⚡ Loaded from cache instantly:', cachedProducts.length, 'products');
          setListProducts(cachedProducts);
          
          // Initialize quantities from cache
          const saved = localStorage.getItem("cartItems");
          const newQuantities = new Array(cachedProducts.length).fill(0);
          
          if (saved) {
            const parsed: CartItem[] = JSON.parse(saved);
            parsed.forEach((item) => {
              const productIndex = cachedProducts.findIndex((p: any) => p.id === item.id);
              if (productIndex !== -1) {
                newQuantities[productIndex] = item.quantity;
              }
            });
          }
          setQuantities(newQuantities);
          setLoading(false); // Show products immediately!
        } catch (e) {
          console.warn('Cache parse error:', e);
        }
      }
      
      // STEP 2: Fetch from DB in background (for updates)
      try {
        const products = await api.inventory.getAll();
        const fetchTime = performance.now() - startTime;
        console.log(`✅ Products loaded from DB in ${fetchTime.toFixed(0)}ms:`, products.length);
        
        if (!products) throw new Error("No response from database");
        
        // Update cache for next time - BUT EXCLUDE IMAGES to prevent QuotaExceededError
        try {
          const lightweightCache = products.map(p => ({
            id: p.id,
            $id: p.$id,
            model: p.model,
            price: p.price,
            carCondition: p.carCondition,
            status: p.status,
            // Store ONLY image URL, not the full base64 data
            imageUrl: p.imageUrl,
          }));
          
          localStorage.setItem('products_cache', JSON.stringify(lightweightCache));
          localStorage.setItem('products_cache_time', Date.now().toString());
          console.log('💾 Cache updated (lightweight, no image data)');
        } catch (cacheError: any) {
          console.warn('⚠️ Could not update cache:', cacheError.message);
          // If cache fails, just continue without it
          if (cacheError.name === 'QuotaExceededError') {
            console.log('🗑️ Clearing old cache to make space...');
            localStorage.removeItem('products_cache');
            localStorage.removeItem('products_cache_time');
          }
        }
        
        // Update displayed products (if different from cache)
        setListProducts(products);
        
        // Re-initialize quantities with fresh data
        const saved = localStorage.getItem("cartItems");
        const newQuantities = new Array(products.length).fill(0);
        
        if (saved) {
          const parsed: CartItem[] = JSON.parse(saved);
          console.log('📌 Restoring cart quantities for', parsed.length, 'items');
          
          parsed.forEach((item) => {
            const productIndex = products.findIndex((p) => p.id === item.id);
            if (productIndex !== -1) {
              newQuantities[productIndex] = item.quantity;
            } else if (item.index < newQuantities.length && !item.id) {
              newQuantities[item.index] = item.quantity;
            }
          });
        }
        setQuantities(newQuantities);
      } catch (error: any) {
        console.error("❌ Error fetching products:", error);
        // If we have cache, we're already showing it, so no error needed
        if (!cached) {
          setError("Failed to load fleet. Please refresh.");
        }
      } finally {
        setLoading(false);
        console.log('🏁 Products page ready');
      }
    };
    fetchProducts();
  }, []);

  // --- CART LOGIC ---
  const syncCart = (updatedQuantities: number[]) => {
    // Store items with essential details for cart display
    const itemsToSave = updatedQuantities
      .map((q, i) => {
        const product = listProducts[i];
        if (!product || q === 0) return null;
        
        // Store ID, quantity, AND essential display data
        const productId = product.$id || product.id || `product-${i}`;
        
        return {
          index: i,
          id: productId,
          quantity: q,
          // Include essential data for cart display
          model: product.model,
          price: product.price,
          img: product.imageUrl,
        };
      })
      .filter((item): item is NonNullable<typeof item> => item !== null);

    console.log('💾 Saving cart items:', itemsToSave);

    try {
      localStorage.setItem("cartItems", JSON.stringify(itemsToSave));
      const totalCount = itemsToSave.reduce((sum, item) => sum + item.quantity, 0);
      localStorage.setItem("cartCount", totalCount.toString());
      window.dispatchEvent(new Event("cartUpdated"));
      console.log('✅ Cart saved. Total items:', totalCount);
    } catch (e: any) {
      console.error("Local Storage Error:", e);
      if (e.name === 'QuotaExceededError') {
        alert("Your cart is too full! Please remove some items.");
      }
    }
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
      const product = listProducts[index];
      showToast(`${product.model} added to cart!`, "success");
    }
  };

  // --- FILTER & SEARCH LOGIC ---
  const filteredProducts = listProducts.filter((item) => {
    const matchesSearch = item.model.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCondition = filterCondition === "all" || item.carCondition === filterCondition;
    return matchesSearch && matchesCondition;
  });

  // --- SORT LOGIC ---
  const sortedProducts = [...filteredProducts].sort((a, b) => {
    switch (sortBy) {
      case "price-low":
        return parseFloat(a.price.replace(/,/g, "")) - parseFloat(b.price.replace(/,/g, ""));
      case "price-high":
        return parseFloat(b.price.replace(/,/g, "")) - parseFloat(a.price.replace(/,/g, ""));
      case "name":
        return a.model.localeCompare(b.model);
      default:
        return 0;
    }
  });

  return (
    <div className="py-24 px-8 bg-[#101922] min-h-screen">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8 flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div>
            <h1 className="text-white text-4xl md:text-5xl font-bold tracking-tight mb-3">
              Explore the Fleet
            </h1>
            <p className="text-zinc-500 text-lg">
              Designed for performance and safety
            </p>
          </div>
          
          <Link href={user ? (user.role === 'sell' ? '/admin' : '/user') : '/auth/login'}>
            <button className="flex items-center gap-2 bg-zinc-800 hover:bg-zinc-700 text-white px-6 py-3 rounded-full transition-all border border-zinc-700">
              <HugeiconsIcon icon={UserCircle02Icon} size={20} />
              <span className="font-medium">
                {user ? "Go to Dashboard" : "Sign In"}
              </span>
            </button>
          </Link>
        </div>

        {/* Search & Filter Section */}
        <div className="mb-8 space-y-4">
          {/* Search Bar */}
          <div className="relative">
            <HugeiconsIcon 
              icon={Search01Icon} 
              size={20} 
              className="absolute left-4 top-1/2 -translate-y-1/2 text-zinc-500" 
            />
            <input
              type="text"
              placeholder="Search by model name..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-[#182634] border border-zinc-800 rounded-xl pl-12 pr-4 py-4 text-white placeholder:text-zinc-600 focus:border-[#258cf4] focus:outline-none transition-colors"
            />
          </div>

          {/* Filters Row */}
          <div className="flex flex-wrap gap-4 items-center">
            {/* Condition Filter */}
            <div className="flex gap-2">
              <button
                onClick={() => setFilterCondition("all")}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                  filterCondition === "all" 
                    ? "bg-[#258cf4] text-white" 
                    : "bg-[#182634] text-zinc-400 hover:text-white border border-zinc-800"
                }`}
              >
                All
              </button>
              <button
                onClick={() => setFilterCondition("New")}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                  filterCondition === "New" 
                    ? "bg-[#258cf4] text-white" 
                    : "bg-[#182634] text-zinc-400 hover:text-white border border-zinc-800"
                }`}
              >
                New
              </button>
              <button
                onClick={() => setFilterCondition("Used")}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                  filterCondition === "Used" 
                    ? "bg-[#258cf4] text-white" 
                    : "bg-[#182634] text-zinc-400 hover:text-white border border-zinc-800"
                }`}
              >
                Used
              </button>
            </div>

            {/* Sort Dropdown */}
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as any)}
              className="bg-[#182634] border border-zinc-800 rounded-lg px-4 py-2 text-white text-sm focus:border-[#258cf4] focus:outline-none cursor-pointer"
            >
              <option value="default">Sort by: Default</option>
              <option value="price-low">Price: Low to High</option>
              <option value="price-high">Price: High to Low</option>
              <option value="name">Name: A-Z</option>
            </select>

            {/* Results Count */}
            <span className="ml-auto text-zinc-500 text-sm">
              {sortedProducts.length} {sortedProducts.length === 1 ? 'vehicle' : 'vehicles'} found
            </span>
          </div>
        </div>

        {/* Product Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
          {error ? (
            <div className="col-span-full flex flex-col items-center justify-center py-20 text-center">
              <HugeiconsIcon icon={Cancel01Icon} size={48} className="text-red-500 mb-4" />
              <h3 className="text-xl font-bold text-white mb-2">Connection Error</h3>
              <p className="text-zinc-400">{error}</p>
            </div>
          ) : !loading ? (
            sortedProducts.length > 0 ? (
              sortedProducts.map((item) => {
                const originalIndex = listProducts.findIndex(p => p === item);
                const quantity = quantities[originalIndex];
                const isInCart = quantity > 0;

                return (
                  <div
                    key={originalIndex}
                    className="group flex flex-col bg-zinc-900/60 backdrop-blur-md rounded-sm overflow-hidden border border-white/5 hover:border-white/20 hover:bg-zinc-900/80 transition-all duration-500 animate-fade-in"
                    style={{ animationDelay: `${originalIndex * 0.05}s` }}
                  >
                  {/* Image Section */}
                  <div className="relative h-64 overflow-hidden">
                    {item.status !== undefined && (
                      <span className={`absolute top-4 left-4 z-20 px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-widest border ${
                        item.status === 'In Stock' 
                        ? "bg-green-600/30 text-green-200 border-green-500/20" 
                        : "bg-red-600/30 text-red-200 border-red-500/20"
                      }`}>
                        {item.status === 'In Stock' ? "In stock" : "Out of stock"}
                      </span>
                    )}
                    <img
                      src={item.imageUrl}
                      alt={item.model}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                    />
                  </div>

                  {/* Content Section */}
                  <div className="p-8 flex flex-col flex-grow">
                    <div className="flex justify-between items-start mb-6">
                      <h2 className="text-white text-2xl font-bold">{item.model}</h2>
                      <div className="text-right">
                        <p className="text-[#258cf4] text-xl font-bold">{item.power || '1,020'}HP</p>
                        <p className="text-zinc-500 text-[10px] uppercase tracking-[0.2em]">{item.range}MI</p>
                      </div>
                    </div>

                    <div className="mb-8">
                      <p className="text-zinc-500 text-[10px] uppercase tracking-[0.2em] mb-1">Starting At</p>
                      <p className="text-white text-2xl font-semibold">${item.price}</p>
                      <span className={`inline-flex items-center rounded-full px-3 py-1 text-xs font-bold mt-4 ${
                        item.carCondition === "New" 
                        ? "text-green-400 bg-green-500/10 border border-green-500/20" 
                        : "text-yellow-400 bg-yellow-500/10 border border-yellow-500/20"
                      }`}>
                        {item.carCondition}
                      </span>
                    </div>

                    {/* Buttons & Quantity */}
                    <div className="mt-auto space-y-3">
                      <div className="flex gap-3">
                        <button
                          onClick={() => handleAddToCart(originalIndex)}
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
                            onClick={() => updateQuantity(originalIndex, -1)}
                            className="w-10 h-10 rounded-full bg-zinc-700 text-white hover:bg-zinc-600 transition-colors"
                          > - </button>
                          <span className="text-white font-bold text-lg min-w-[40px] text-center">{quantity}</span>
                          <button
                            onClick={() => updateQuantity(originalIndex, 1)}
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
            <div className="col-span-full text-center py-20 text-zinc-400">
              <HugeiconsIcon icon={Search01Icon} size={48} className="mx-auto mb-4 opacity-50" />
              <p className="text-lg font-medium">No vehicles found</p>
              <p className="text-sm mt-2">Try adjusting your search or filters</p>
            </div>
          )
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


