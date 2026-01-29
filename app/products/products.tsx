"use client";

import { useState, useEffect } from "react";
import { useSearchParams } from "next/navigation";
import { HugeiconsIcon } from "@hugeicons/react";
import { 
  ViewIcon, 
  ShoppingCart01Icon, 
  Cancel01Icon,
  ArtificialIntelligence01Icon,
  ShieldIcon,
  FlashIcon,
  Search01Icon,
  FilterIcon,
} from "@hugeicons/core-free-icons";
import db from "../lib/coco";

type CartItem = {
  productId: string;
  model: string;
  price: string;
  quantity: number;
  img: string;
};

export default function Products() {
  const searchParams = useSearchParams();
  const searchQuery = searchParams?.get("search") || "";

  const [listProducts, setListProducts] = useState<any[]>([]);
  const [filteredProducts, setFilteredProducts] = useState<any[]>([]);
  const [cartItems, setCartItems] = useState<Map<string, number>>(new Map());
  const [selectedProduct, setSelectedProduct] = useState<any | null>(null);
  const [loading, setLoading] = useState(true);
  const [localSearch, setLocalSearch] = useState(searchQuery);
  const [filterCondition, setFilterCondition] = useState<"all" | "new" | "used">("all");
  const [sortBy, setSortBy] = useState<"default" | "price-low" | "price-high" | "range">("default");

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const products = await db.listDocuments("cart");
        setListProducts(products);
        
        // Load existing cart items from localStorage
        const saved = localStorage.getItem("cartItems");
        if (saved) {
          const parsed: CartItem[] = JSON.parse(saved);
          const cartMap = new Map<string, number>();
          parsed.forEach((item) => {
            cartMap.set(item.productId, item.quantity);
          });
          setCartItems(cartMap);
        }
      } catch (error) {
        console.error("Error fetching products:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchProducts();
  }, []);

  // Filter and sort products
  useEffect(() => {
    let filtered = [...listProducts];

    // Apply search filter
    if (localSearch.trim()) {
      const query = localSearch.toLowerCase();
      filtered = filtered.filter(product => 
        product.data.model?.toLowerCase().includes(query) ||
        product.data.carCondition?.toLowerCase().includes(query) ||
        product.data.price?.toString().includes(query)
      );
    }

    // Apply condition filter
    if (filterCondition !== "all") {
      filtered = filtered.filter(product => 
        product.data.carCondition?.toLowerCase() === filterCondition
      );
    }

    // Apply sorting
    switch (sortBy) {
      case "price-low":
        filtered.sort((a, b) => parseFloat(a.data.price.replace(/,/g, '')) - parseFloat(b.data.price.replace(/,/g, '')));
        break;
      case "price-high":
        filtered.sort((a, b) => parseFloat(b.data.price.replace(/,/g, '')) - parseFloat(a.data.price.replace(/,/g, '')));
        break;
      case "range":
        filtered.sort((a, b) => parseFloat(b.data.range) - parseFloat(a.data.range));
        break;
    }

    setFilteredProducts(filtered);
  }, [localSearch, listProducts, filterCondition, sortBy]);

  // Update local search when URL params change
  useEffect(() => {
    setLocalSearch(searchQuery);
  }, [searchQuery]);

  const syncCart = (newCartItems: Map<string, number>) => {
    // Convert Map to array and save to localStorage
    const itemsToSave: CartItem[] = [];
    
    listProducts.forEach((product) => {
      const productId = product.$id || product.id;
      const quantity = newCartItems.get(productId);
      
      if (quantity && quantity > 0) {
        itemsToSave.push({
          productId,
          model: product.data.model,
          price: product.data.price,
          quantity,
          img: product.data.imageUrl,
        });
      }
    });

    localStorage.setItem("cartItems", JSON.stringify(itemsToSave));
    const totalCount = itemsToSave.reduce((sum, item) => sum + item.quantity, 0);
    localStorage.setItem("cartCount", totalCount.toString());
    window.dispatchEvent(new Event("cartUpdated"));
  };

  const updateQuantity = (productId: string, delta: number) => {
    const newCartItems = new Map(cartItems);
    const currentQuantity = newCartItems.get(productId) || 0;
    const newQuantity = Math.max(0, currentQuantity + delta);
    
    if (newQuantity === 0) {
      newCartItems.delete(productId);
    } else {
      newCartItems.set(productId, newQuantity);
    }
    
    setCartItems(newCartItems);
    syncCart(newCartItems);
  };

  const handleAddToCart = (productId: string) => {
    const currentQuantity = cartItems.get(productId) || 0;
    if (currentQuantity === 0) {
      updateQuantity(productId, 1);
    }
  };

  return (
    <div className="py-24 px-8 bg-[#101922] min-h-screen">
      <div className="max-w-7xl mx-auto">
        {/* Header with Search and Filters */}
        <div className="mb-12">
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6 mb-8">
            <div>
              <h1 className="text-white text-4xl md:text-5xl font-bold tracking-tight mb-3">
                Explore the Fleet
              </h1>
              <p className="text-zinc-500 text-lg">
                {filteredProducts.length} vehicle{filteredProducts.length !== 1 ? 's' : ''} available
              </p>
            </div>

            {/* Search Bar */}
            <div className="relative w-full lg:w-96">
              <HugeiconsIcon 
                icon={Search01Icon} 
                size={20} 
                className="absolute left-4 top-1/2 -translate-y-1/2 text-zinc-500" 
              />
              <input
                type="text"
                placeholder="Search vehicles..."
                value={localSearch}
                onChange={(e) => setLocalSearch(e.target.value)}
                className="w-full bg-[#182634] text-white placeholder-zinc-500 pl-12 pr-4 py-3 rounded-lg border border-zinc-700 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/20 transition-all"
              />
            </div>
          </div>

          {/* Filters Row */}
          <div className="flex flex-wrap items-center gap-4">
            <div className="flex items-center gap-2">
              <HugeiconsIcon icon={FilterIcon} size={20} className="text-zinc-500" />
              <span className="text-zinc-400 text-sm font-medium">Filters:</span>
            </div>

            {/* Condition Filter */}
            <div className="flex gap-2">
              <button
                onClick={() => setFilterCondition("all")}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                  filterCondition === "all"
                    ? "bg-blue-600 text-white"
                    : "bg-[#182634] text-zinc-400 hover:text-white border border-zinc-700"
                }`}
              >
                All
              </button>
              <button
                onClick={() => setFilterCondition("new")}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                  filterCondition === "new"
                    ? "bg-blue-600 text-white"
                    : "bg-[#182634] text-zinc-400 hover:text-white border border-zinc-700"
                }`}
              >
                New
              </button>
              <button
                onClick={() => setFilterCondition("used")}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                  filterCondition === "used"
                    ? "bg-blue-600 text-white"
                    : "bg-[#182634] text-zinc-400 hover:text-white border border-zinc-700"
                }`}
              >
                Used
              </button>
            </div>

            {/* Sort Dropdown */}
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as any)}
              className="bg-[#182634] text-white px-4 py-2 rounded-lg border border-zinc-700 focus:border-blue-500 focus:outline-none text-sm font-medium"
            >
              <option value="default">Sort by: Default</option>
              <option value="price-low">Price: Low to High</option>
              <option value="price-high">Price: High to Low</option>
              <option value="range">Range: High to Low</option>
            </select>

            {/* Clear Filters */}
            {(localSearch || filterCondition !== "all" || sortBy !== "default") && (
              <button
                onClick={() => {
                  setLocalSearch("");
                  setFilterCondition("all");
                  setSortBy("default");
                }}
                className="text-blue-400 hover:text-blue-300 text-sm font-medium transition-colors"
              >
                Clear all filters
              </button>
            )}
          </div>
        </div>

        {/* Products Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {!loading ? (
            filteredProducts.length > 0 ? (
              filteredProducts.map((item) => {
                const productId = item.$id || item.id;
                const quantity = cartItems.get(productId) || 0;
                const isInCart = quantity > 0;

                return (
                  <div 
                    key={productId}
                    className="group bg-[#182634] rounded-2xl overflow-hidden border border-zinc-700 hover:border-zinc-600 transition-all hover:shadow-2xl hover:shadow-blue-500/10"
                  >
                    {/* Image */}
                    <div className="relative h-56 overflow-hidden bg-zinc-900">
                      <img 
                        src={item.data.imageUrl} 
                        alt={item.data.model} 
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                      {!item.data.inStock && (
                        <div className="absolute inset-0 bg-black/60 flex items-center justify-center">
                          <span className="bg-red-500 text-white px-4 py-2 rounded-lg font-bold text-sm">
                            OUT OF STOCK
                          </span>
                        </div>
                      )}
                    </div>

                    {/* Content */}
                    <div className="p-6 flex flex-col h-[280px]">
                      <div className="flex items-start justify-between mb-3">
                        <h3 className="text-white text-xl font-bold leading-tight">{item.data.model}</h3>
                      </div>

                      <p className="text-[#258cf4] text-3xl font-bold mb-4">${item.data.price}</p>

                      {/* Specs */}
                      <div className="grid grid-cols-2 gap-3 mb-4 text-xs">
                        <div className="bg-[#101922] rounded-lg p-2">
                          <p className="text-zinc-500 mb-1">Range</p>
                          <p className="text-white font-semibold">{item.data.range} mi</p>
                        </div>
                        <div className="bg-[#101922] rounded-lg p-2">
                          <p className="text-zinc-500 mb-1">Power</p>
                          <p className="text-white font-semibold">{item.data.power} HP</p>
                        </div>
                      </div>

                      {/* Condition Badge */}
                      <div className="mb-3">
                        <span className={`inline-block px-3 py-1 rounded-full text-xs font-bold ${
                          item.data.carCondition?.toLowerCase() === "new" 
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
                            onClick={() => handleAddToCart(productId)}
                            disabled={!item.data.inStock}
                            className={`flex-grow py-3 rounded font-bold text-xs transition-colors flex items-center justify-center gap-2 ${
                              !item.data.inStock 
                                ? "bg-zinc-800 text-zinc-600 cursor-not-allowed"
                                : isInCart 
                                ? "bg-zinc-700 text-zinc-300" 
                                : "bg-[#258cf4] text-white hover:bg-blue-600"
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
                              onClick={() => updateQuantity(productId, -1)}
                              className="w-10 h-10 rounded-full bg-zinc-700 text-white hover:bg-zinc-600 transition-colors"
                            > - </button>
                            <span className="text-white font-bold text-lg min-w-[40px] text-center">{quantity}</span>
                            <button
                              onClick={() => updateQuantity(productId, 1)}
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
              <div className="col-span-full text-center py-20">
                <div className="max-w-md mx-auto">
                  <div className="w-24 h-24 bg-zinc-800 rounded-full flex items-center justify-center mx-auto mb-6">
                    <HugeiconsIcon icon={Search01Icon} size={48} className="text-zinc-600" />
                  </div>
                  <h3 className="text-white text-2xl font-bold mb-3">No vehicles found</h3>
                  <p className="text-zinc-500 mb-6">
                    We couldn't find any vehicles matching "{localSearch}". Try adjusting your search or filters.
                  </p>
                  <button
                    onClick={() => {
                      setLocalSearch("");
                      setFilterCondition("all");
                      setSortBy("default");
                    }}
                    className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg font-medium transition-colors"
                  >
                    Clear Filters
                  </button>
                </div>
              </div>
            )
          ) : (
            <div className="col-span-full text-center py-20 text-zinc-500">
              <div className="animate-spin rounded-full h-16 w-16 border-t-2 border-b-2 border-blue-500 mx-auto mb-4"></div>
              Loading Fleet...
            </div>
          )}
        </div>
      </div>

      {/* Preview Modal */}
      {selectedProduct && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-6">
          <div 
            className="absolute inset-0 bg-black/80 backdrop-blur-md" 
            onClick={() => setSelectedProduct(null)} 
          />
          
          <div className="relative bg-[#182634] w-full max-w-4xl max-h-[90vh] overflow-hidden rounded-2xl border border-zinc-700 shadow-2xl flex flex-col md:flex-row">
            <button 
              onClick={() => setSelectedProduct(null)}
              className="absolute top-4 right-4 z-10 p-2 bg-black/40 text-white rounded-full hover:bg-red-500 transition-colors"
            >
              <HugeiconsIcon icon={Cancel01Icon} size={20} />
            </button>

            <div className="w-full md:w-1/2 h-64 md:h-auto overflow-hidden">
              <img 
                src={selectedProduct.data.imageUrl} 
                alt={selectedProduct.data.model} 
                className="w-full h-full object-cover"
              />
            </div>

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

      {/* Features Row */}
      <div className="bg-[#0d141b] py-20 px-8 mt-20">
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
