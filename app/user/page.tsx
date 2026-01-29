"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { HugeiconsIcon } from "@hugeicons/react";
import {
  UserCircle02Icon,
  ShoppingBag01Icon,
  FavouriteIcon,
  Settings01Icon,
  Location01Icon,
  CreditCardIcon,
  Notification01Icon,
  TrendingUp,
  StarIcon,
  CheckmarkCircle01Icon,
  Clock01Icon,
  TruckIcon,
  Cancel01Icon,
  Edit01Icon,
  AddCircleIcon,
  Delete01Icon,
  ArrowLeft01Icon,
} from "@hugeicons/core-free-icons";

// Types
type Order = {
  id: string;
  date: string;
  model: string;
  price: string;
  status: "Delivered" | "Processing" | "Shipped" | "Cancelled";
  estimatedDelivery: string;
  imageUrl: string;
};

type WishlistItem = {
  id: string;
  model: string;
  price: string;
  imageUrl: string;
  addedDate: string;
};

type Address = {
  id: string;
  name: string;
  street: string;
  city: string;
  state: string;
  zipCode: string;
  phone: string;
  isDefault: boolean;
};

type PaymentMethod = {
  id: string;
  type: "Visa" | "Mastercard" | "Amex" | "PayPal";
  lastFour: string;
  expiry: string;
  isDefault: boolean;
};

export default function UserDashboard() {
  const [activeTab, setActiveTab] = useState<"overview" | "orders" | "wishlist" | "addresses" | "payments" | "settings">("overview");
  const [user, setUser] = useState({
    name: "Elon Musk",
    email: "elon@tesla.com",
    memberSince: "2023-01-15",
    tier: "Premium",
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&h=200&fit=crop&crop=face",
    notifications: 3,
  });

  const [orders, setOrders] = useState<Order[]>([
    {
      id: "TSLA-001",
      date: "2024-03-15",
      model: "Model S Plaid",
      price: "94,990",
      status: "Delivered",
      estimatedDelivery: "2024-03-20",
      imageUrl: "https://images.unsplash.com/photo-1617788138017-80ad40651399?w=300&h=200&fit=crop",
    },
    {
      id: "TSLA-002",
      date: "2024-03-10",
      model: "Model 3 Performance",
      price: "53,240",
      status: "Processing",
      estimatedDelivery: "2024-04-05",
      imageUrl: "https://images.unsplash.com/photo-1560958089-b8a1929cea89?w=300&h=200&fit=crop",
    },
    {
      id: "TSLA-003",
      date: "2024-02-28",
      model: "Model X",
      price: "79,990",
      status: "Shipped",
      estimatedDelivery: "2024-03-25",
      imageUrl: "https://images.unsplash.com/photo-1568605117036-5fe5e7bab0b7?w=300&h=200&fit=crop",
    },
  ]);

  const [wishlist, setWishlist] = useState<WishlistItem[]>([
    {
      id: "W-001",
      model: "Cybertruck",
      price: "79,990",
      imageUrl: "https://images.unsplash.com/photo-1631278548547-8d8c7f4bd9c7?w=300&h=200&fit=crop",
      addedDate: "2024-03-18",
    },
    {
      id: "W-002",
      model: "Model S Plaid+",
      price: "149,990",
      imageUrl: "https://images.unsplash.com/photo-1617704548623-340376564e68?w=300&h=200&fit=crop",
      addedDate: "2024-03-12",
    },
  ]);

  const [addresses, setAddresses] = useState<Address[]>([
    {
      id: "A-001",
      name: "Home",
      street: "123 Tesla Road",
      city: "Palo Alto",
      state: "CA",
      zipCode: "94304",
      phone: "(650) 123-4567",
      isDefault: true,
    },
    {
      id: "A-002",
      name: "Office",
      street: "1 SpaceX Way",
      city: "Hawthorne",
      state: "CA",
      zipCode: "90250",
      phone: "(310) 987-6543",
      isDefault: false,
    },
  ]);

  const [paymentMethods, setPaymentMethods] = useState<PaymentMethod[]>([
    {
      id: "P-001",
      type: "Visa",
      lastFour: "4242",
      expiry: "05/26",
      isDefault: true,
    },
    {
      id: "P-002",
      type: "Mastercard",
      lastFour: "8888",
      expiry: "08/25",
      isDefault: false,
    },
  ]);

  const [stats, setStats] = useState({
    totalSpent: 0,
    totalOrders: 0,
    wishlistCount: 0,
    loyaltyPoints: 1250,
  });

  // Calculate stats
  useEffect(() => {
    const totalSpent = orders.reduce((sum, order) => {
      return sum + parseFloat(order.price.replace(/,/g, ""));
    }, 0);

    setStats({
      totalSpent,
      totalOrders: orders.length,
      wishlistCount: wishlist.length,
      loyaltyPoints: 1250,
    });
  }, [orders, wishlist]);

  const getStatusColor = (status: Order["status"]) => {
    switch (status) {
      case "Delivered": return "text-emerald-500 bg-emerald-500/10 border-emerald-500/20";
      case "Processing": return "text-blue-500 bg-blue-500/10 border-blue-500/20";
      case "Shipped": return "text-amber-500 bg-amber-500/10 border-amber-500/20";
      case "Cancelled": return "text-red-500 bg-red-500/10 border-red-500/20";
      default: return "text-gray-500 bg-gray-500/10 border-gray-500/20";
    }
  };

  const getStatusIcon = (status: Order["status"]) => {
    switch (status) {
      case "Delivered": return <HugeiconsIcon icon={CheckmarkCircle01Icon} size={16} />;
      case "Processing": return <HugeiconsIcon icon={Clock01Icon} size={16} />;
      case "Shipped": return <HugeiconsIcon icon={TruckIcon} size={16} />;
      case "Cancelled": return <HugeiconsIcon icon={Cancel01Icon} size={16} />;
      default: return null;
    }
  };

  const handleRemoveWishlist = (id: string) => {
    setWishlist(wishlist.filter(item => item.id !== id));
  };

  const handleSetDefaultAddress = (id: string) => {
    setAddresses(addresses.map(addr => ({
      ...addr,
      isDefault: addr.id === id
    })));
  };

  const handleSetDefaultPayment = (id: string) => {
    setPaymentMethods(paymentMethods.map(payment => ({
      ...payment,
      isDefault: payment.id === id
    })));
  };

  const handleAddAddress = () => {
    const newAddress: Address = {
      id: `A-00${addresses.length + 1}`,
      name: "New Address",
      street: "",
      city: "",
      state: "",
      zipCode: "",
      phone: "",
      isDefault: false,
    };
    setAddresses([...addresses, newAddress]);
  };

  return (
    <div className="min-h-screen bg-[#101922] text-white">
      {/* Header */}
      <header className="sticky top-0 z-50 border-b border-[#2b3b4d] bg-[#101922]/90 backdrop-blur-md">
        <div className="mx-auto max-w-7xl px-4 py-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="h-10 w-10 rounded-lg bg-[#258cf4] flex items-center justify-center">
                <HugeiconsIcon icon={UserCircle02Icon} size={24} />
              </div>
              <div>
                <h1 className="text-xl font-bold">My Account</h1>
                <p className="text-sm text-slate-400">Manage your Tesla experience</p>
              </div>
            </div>
            
            <div className="flex items-center gap-4">
              <button className="relative p-2 text-slate-400 hover:text-white">
                <HugeiconsIcon icon={Notification01Icon} size={22} />
                {user.notifications > 0 && (
                  <span className="absolute top-1 right-1 h-2 w-2 rounded-full bg-[#258cf4] ring-2 ring-[#101922]" />
                )}
              </button>
              <Link href="/">
                <button className="rounded-lg border border-[#2b3b4d] px-4 py-2 text-sm hover:bg-[#1a2632]">
                  Back to Store
                </button>
              </Link>
            </div>
          </div>
        </div>
      </header>

      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-4">
          {/* Sidebar */}
          <div className="lg:col-span-1">
            <div className="rounded-xl border border-[#2b3b4d] bg-[#1a2632] p-6">
              {/* User Profile */}
              <div className="mb-8 flex items-center gap-4">
                <div className="h-16 w-16 overflow-hidden rounded-full border-2 border-[#258cf4]">
                  <img
                    src={user.avatar}
                    alt={user.name}
                    className="h-full w-full object-cover"
                  />
                </div>
                <div>
                  <h2 className="text-lg font-bold">{user.name}</h2>
                  <p className="text-sm text-slate-400">{user.email}</p>
                  <span className="mt-1 inline-block rounded-full bg-[#258cf4]/20 px-3 py-1 text-xs font-medium text-[#258cf4]">
                    {user.tier} Member
                  </span>
                </div>
              </div>

              {/* Navigation */}
              <nav className="space-y-2">
                <button
                  onClick={() => setActiveTab("overview")}
                  className={`flex w-full items-center gap-3 rounded-lg px-4 py-3 text-left transition-colors ${activeTab === "overview" ? "bg-[#258cf4] text-white" : "text-slate-400 hover:bg-[#2b3b4d] hover:text-white"}`}
                >
                  <HugeiconsIcon icon={TrendingUp} size={20} />
                  <span>Overview</span>
                </button>
                
                <button
                  onClick={() => setActiveTab("orders")}
                  className={`flex w-full items-center gap-3 rounded-lg px-4 py-3 text-left transition-colors ${activeTab === "orders" ? "bg-[#258cf4] text-white" : "text-slate-400 hover:bg-[#2b3b4d] hover:text-white"}`}
                >
                  <HugeiconsIcon icon={ShoppingBag01Icon} size={20} />
                  <span>Orders</span>
                  <span className="ml-auto rounded-full bg-slate-700 px-2 py-1 text-xs">
                    {orders.length}
                  </span>
                </button>
                
                <button
                  onClick={() => setActiveTab("wishlist")}
                  className={`flex w-full items-center gap-3 rounded-lg px-4 py-3 text-left transition-colors ${activeTab === "wishlist" ? "bg-[#258cf4] text-white" : "text-slate-400 hover:bg-[#2b3b4d] hover:text-white"}`}
                >
                  <HugeiconsIcon icon={FavouriteIcon} size={20} />
                  <span>Wishlist</span>
                  <span className="ml-auto rounded-full bg-slate-700 px-2 py-1 text-xs">
                    {wishlist.length}
                  </span>
                </button>
                
                <button
                  onClick={() => setActiveTab("addresses")}
                  className={`flex w-full items-center gap-3 rounded-lg px-4 py-3 text-left transition-colors ${activeTab === "addresses" ? "bg-[#258cf4] text-white" : "text-slate-400 hover:bg-[#2b3b4d] hover:text-white"}`}
                >
                  <HugeiconsIcon icon={Location01Icon} size={20} />
                  <span>Addresses</span>
                </button>
                
                <button
                  onClick={() => setActiveTab("payments")}
                  className={`flex w-full items-center gap-3 rounded-lg px-4 py-3 text-left transition-colors ${activeTab === "payments" ? "bg-[#258cf4] text-white" : "text-slate-400 hover:bg-[#2b3b4d] hover:text-white"}`}
                >
                  <HugeiconsIcon icon={CreditCardIcon} size={20} />
                  <span>Payment Methods</span>
                </button>
                
                <button
                  onClick={() => setActiveTab("settings")}
                  className={`flex w-full items-center gap-3 rounded-lg px-4 py-3 text-left transition-colors ${activeTab === "settings" ? "bg-[#258cf4] text-white" : "text-slate-400 hover:bg-[#2b3b4d] hover:text-white"}`}
                >
                  <HugeiconsIcon icon={Settings01Icon} size={20} />
                  <span>Settings</span>
                </button>
              </nav>

              {/* Logout Button */}
              <button className="mt-8 flex w-full items-center gap-3 rounded-lg border border-red-500/30 px-4 py-3 text-red-500 transition-colors hover:bg-red-500/10">
                <HugeiconsIcon icon={ArrowLeft01Icon} size={20} />
                <span>Sign Out</span>
              </button>
            </div>

            {/* Loyalty Points */}
            <div className="mt-6 rounded-xl border border-[#2b3b4d] bg-gradient-to-r from-[#1a2632] to-[#1e2a38] p-6">
              <div className="flex items-center gap-3">
                <div className="rounded-lg bg-[#258cf4]/20 p-3">
                  <HugeiconsIcon icon={StarIcon} size={24} className="text-[#258cf4]" />
                </div>
                <div>
                  <p className="text-sm text-slate-400">Loyalty Points</p>
                  <p className="text-2xl font-bold">{stats.loyaltyPoints}</p>
                  <p className="text-xs text-slate-500">≈ $125 in rewards</p>
                </div>
              </div>
              <button className="mt-4 w-full rounded-lg bg-[#258cf4] py-2 text-sm font-medium hover:bg-blue-600">
                Redeem Points
              </button>
            </div>
          </div>

          {/* Main Content */}
          <div className="lg:col-span-3">
            {/* Stats Overview */}
            {activeTab === "overview" && (
              <div className="space-y-8">
                <div className="grid grid-cols-1 gap-6 sm:grid-cols-3">
                  <div className="rounded-xl border border-[#2b3b4d] bg-[#1a2632] p-6">
                    <div className="flex items-center gap-4">
                      <div className="rounded-lg bg-emerald-500/20 p-3">
                        <HugeiconsIcon icon={ShoppingBag01Icon} size={24} className="text-emerald-500" />
                      </div>
                      <div>
                        <p className="text-sm text-slate-400">Total Orders</p>
                        <p className="text-2xl font-bold">{stats.totalOrders}</p>
                      </div>
                    </div>
                  </div>
                  
                  <div className="rounded-xl border border-[#2b3b4d] bg-[#1a2632] p-6">
                    <div className="flex items-center gap-4">
                      <div className="rounded-lg bg-blue-500/20 p-3">
                        <HugeiconsIcon icon={CreditCardIcon} size={24} className="text-blue-500" />
                      </div>
                      <div>
                        <p className="text-sm text-slate-400">Total Spent</p>
                        <p className="text-2xl font-bold">${stats.totalSpent.toLocaleString()}</p>
                      </div>
                    </div>
                  </div>
                  
                  <div className="rounded-xl border border-[#2b3b4d] bg-[#1a2632] p-6">
                    <div className="flex items-center gap-4">
                      <div className="rounded-lg bg-purple-500/20 p-3">
                        <HugeiconsIcon icon={FavouriteIcon} size={24} className="text-purple-500" />
                      </div>
                      <div>
                        <p className="text-sm text-slate-400">Wishlist Items</p>
                        <p className="text-2xl font-bold">{stats.wishlistCount}</p>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Recent Orders */}
                <div className="rounded-xl border border-[#2b3b4d] bg-[#1a2632]">
                  <div className="border-b border-[#2b3b4d] p-6">
                    <h3 className="text-lg font-semibold">Recent Orders</h3>
                  </div>
                  <div className="divide-y divide-[#2b3b4d]">
                    {orders.slice(0, 3).map((order) => (
                      <div key={order.id} className="p-6">
                        <div className="flex items-center gap-4">
                          <div className="h-16 w-24 overflow-hidden rounded-lg">
                            <img
                              src={order.imageUrl}
                              alt={order.model}
                              className="h-full w-full object-cover"
                            />
                          </div>
                          <div className="flex-1">
                            <div className="flex items-start justify-between">
                              <div>
                                <h4 className="font-medium">{order.model}</h4>
                                <p className="text-sm text-slate-400">Order #{order.id}</p>
                              </div>
                              <div className="text-right">
                                <p className="font-bold">${order.price}</p>
                                <p className="text-sm text-slate-400">{order.date}</p>
                              </div>
                            </div>
                            <div className="mt-3 flex items-center gap-4">
                              <span className={`inline-flex items-center gap-1 rounded-full border px-3 py-1 text-xs font-medium ${getStatusColor(order.status)}`}>
                                {getStatusIcon(order.status)}
                                {order.status}
                              </span>
                              <span className="text-sm text-slate-400">
                                Est. delivery: {order.estimatedDelivery}
                              </span>
                            </div>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                  <div className="border-t border-[#2b3b4d] p-6">
                    <button 
                      onClick={() => setActiveTab("orders")}
                      className="w-full rounded-lg border border-[#2b3b4d] py-3 hover:bg-[#2b3b4d]"
                    >
                      View All Orders
                    </button>
                  </div>
                </div>
              </div>
            )}

            {/* Other tabs content can be added here */}
            {activeTab !== "overview" && (
              <div className="rounded-xl border border-[#2b3b4d] bg-[#1a2632] p-8 text-center">
                <h2 className="text-2xl font-bold mb-4">{activeTab.charAt(0).toUpperCase() + activeTab.slice(1)}</h2>
                <p className="text-slate-400">This section is under development.</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}