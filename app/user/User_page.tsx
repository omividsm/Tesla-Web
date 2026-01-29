"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { HugeiconsIcon } from "@hugeicons/react";
import {
  User02Icon,
  ShoppingBag01Icon,
  Settings01Icon,
  CreditCardIcon,
  TradeUpIcon,
  StarAward02Icon,
  CheckmarkCircle01Icon,
  Cancel01Icon,
  Edit01Icon,
  Delete01Icon,
  Logout01Icon,
  Car01Icon,
  Clock01Icon,
  Location01Icon,
  Notification01Icon,
  PlusSignIcon,
  TruckDeliveryIcon,
  Heart,
  Package01Icon,
} from "@hugeicons/core-free-icons";
import { useAuth } from "../context/authcontext";
import db from "../lib/coco";
import ProtectedRoute from "../ProtectedRoutes";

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

function UserDashboardContent() {
  const { user, logout } = useAuth();
  const router = useRouter();
  const [activeTab, setActiveTab] = useState<"overview" | "orders" | "wishlist" | "addresses" | "payments" | "settings">("overview");
  
  const [userData, setUserData] = useState({
    name: "",
    email: "",
    firstName: "",
    lastName: "",
    memberSince: "",
    tier: "Premium",
    avatar: "",
    notifications: 0,
  });

  const [orders, setOrders] = useState<Order[]>([]);
  const [wishlist, setWishlist] = useState<WishlistItem[]>([]);
  const [addresses, setAddresses] = useState<Address[]>([]);
  const [paymentMethods, setPaymentMethods] = useState<PaymentMethod[]>([]);
  const [loading, setLoading] = useState(true);

  const [stats, setStats] = useState({
    totalSpent: 0,
    totalOrders: 0,
    wishlistCount: 0,
    loyaltyPoints: 1250,
  });

  // Load user data and orders on mount
  useEffect(() => {
    if (user) {
      loadUserData();
      loadUserOrders();
      loadUserWishlist();
    }
  }, [user]);

  const loadUserData = () => {
    if (!user) return;

    const fullName = `${user.firstName || ""} ${user.lastName || ""}`.trim();
    const memberSince = user.createdAt 
      ? new Date(user.createdAt).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })
      : new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' });

    setUserData({
      name: fullName || "Tesla User",
      email: user.email || "",
      firstName: user.firstName || "",
      lastName: user.lastName || "",
      memberSince,
      tier: user.tier || "Premium",
      avatar: user.avatar || `https://ui-avatars.com/api/?name=${encodeURIComponent(fullName || user.email)}&background=258cf4&color=fff&size=200`,
      notifications: 0,
    });
  };

  const loadUserOrders = async () => {
    try {
      setLoading(true);
      // Fetch orders from database - Fixed userId reference
      const currentUser = db.auth.user;
      if (!currentUser) {
        console.log("No authenticated user found");
        setLoading(false);
        return;
      }

      const ordersData = await db.listDocuments("orders", {
        filters: { userId: currentUser.id },
      });

      const mappedOrders: Order[] = (ordersData || []).map((doc: any) => ({
        id: doc.$id || doc.id,
        date: new Date(doc.createdAt || Date.now()).toLocaleDateString(),
        model: doc.model || "Unknown Model",
        price: doc.price || "0",
        status: doc.status || "Processing",
        estimatedDelivery: doc.estimatedDelivery || "TBD",
        imageUrl: doc.imageUrl || "https://images.unsplash.com/photo-1617788138017-80ad40651399?w=300&h=200&fit=crop",
      }));

      setOrders(mappedOrders);

      // Calculate stats
      const totalSpent = mappedOrders.reduce((sum, order) => {
        return sum + parseFloat(order.price.replace(/,/g, ""));
      }, 0);

      setStats(prev => ({
        ...prev,
        totalSpent,
        totalOrders: mappedOrders.length,
      }));
    } catch (error) {
      console.error("Error loading orders:", error);
    } finally {
      setLoading(false);
    }
  };

  const loadUserWishlist = async () => {
    try {
      // Fetch wishlist from database - Fixed userId reference
      const currentUser = db.auth.user;
      if (!currentUser) return;

      const wishlistData = await db.listDocuments("wishlist", {
        filters: { userId: currentUser.id },
      });

      const mappedWishlist: WishlistItem[] = (wishlistData || []).map((doc: any) => ({
        id: doc.$id || doc.id,
        model: doc.model || "Unknown Model",
        price: doc.price || "0",
        imageUrl: doc.imageUrl || "https://images.unsplash.com/photo-1631278548547-8d8c7f4bd9c7?w=300&h=200&fit=crop",
        addedDate: new Date(doc.createdAt || Date.now()).toLocaleDateString(),
      }));

      setWishlist(mappedWishlist);
      setStats(prev => ({
        ...prev,
        wishlistCount: mappedWishlist.length,
      }));
    } catch (error) {
      console.error("Error loading wishlist:", error);
    }
  };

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
      case "Shipped": return <HugeiconsIcon icon={TruckDeliveryIcon} size={16} />;
      case "Cancelled": return <HugeiconsIcon icon={Cancel01Icon} size={16} />;
      default: return null;
    }
  };

  const handleRemoveWishlist = async (id: string) => {
    try {
      await db.deleteDocument("wishlist", id);
      setWishlist(wishlist.filter(item => item.id !== id));
      setStats(prev => ({ ...prev, wishlistCount: prev.wishlistCount - 1 }));
    } catch (error) {
      console.error("Error removing from wishlist:", error);
    }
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

  const handleLogout = async () => {
    try {
      await logout();
    } catch (error) {
      console.error("Logout error:", error);
    }
  };

  const handleUpdateProfile = async () => {
    try {
      // Update user profile in database - Fixed userId reference
      const currentUser = db.auth.user;
      if (!currentUser) {
        alert("User not authenticated");
        return;
      }

      await db.updateDocument("users", currentUser.id, {
        firstName: userData.firstName,
        lastName: userData.lastName,
        email: userData.email,
      });
      alert("Profile updated successfully!");
    } catch (error) {
      console.error("Error updating profile:", error);
      alert("Failed to update profile");
    }
  };

  if (loading) {
    return (
      <div className="flex h-screen items-center justify-center bg-[#101922]">
        <div className="text-center">
          <div className="animate-spin rounded-full h-16 w-16 border-t-2 border-b-2 border-[#258cf4] mx-auto mb-4"></div>
          <p className="text-white text-lg">Loading your dashboard...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#101922] text-white">
      {/* Header */}
      <header className="sticky top-0 z-50 border-b border-[#2b3b4d] bg-[#101922]/95 backdrop-blur-md">
        <div className="mx-auto max-w-7xl px-4 py-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="h-12 w-12 rounded-xl bg-gradient-to-br from-[#258cf4] to-blue-600 flex items-center justify-center shadow-lg shadow-[#258cf4]/20">
                <HugeiconsIcon icon={User02Icon} size={28} />
              </div>
              <div>
                <h1 className="text-2xl font-bold bg-gradient-to-r from-white to-slate-300 bg-clip-text text-transparent">
                  Welcome Back, {userData.firstName || "User"}!
                </h1>
                <p className="text-sm text-slate-400">Manage your Tesla experience</p>
              </div>
            </div>
            
            <div className="flex items-center gap-4">
              <button className="relative p-2.5 text-slate-400 hover:text-white transition-colors rounded-lg hover:bg-[#1a2632]">
                <HugeiconsIcon icon={Notification01Icon} size={22} />
                {userData.notifications > 0 && (
                  <span className="absolute top-1.5 right-1.5 h-2.5 w-2.5 rounded-full bg-[#258cf4] ring-2 ring-[#101922] animate-pulse" />
                )}
              </button>
              <Link href="/">
                <button className="rounded-lg border border-[#2b3b4d] px-5 py-2.5 text-sm font-medium hover:bg-[#1a2632] transition-colors">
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
          <div className="lg:col-span-1 space-y-6">
            <div className="rounded-2xl border border-[#2b3b4d] bg-gradient-to-br from-[#1a2632] to-[#101922] p-6 shadow-xl">
              {/* User Profile */}
              <div className="mb-8 text-center">
                <div className="relative mx-auto h-24 w-24 mb-4">
                  <div className="absolute inset-0 rounded-full bg-gradient-to-br from-[#258cf4] to-blue-600 blur-md opacity-50"></div>
                  <div className="relative h-full w-full overflow-hidden rounded-full border-4 border-[#258cf4] shadow-lg">
                    <img
                      src={userData.avatar}
                      alt={userData.name}
                      className="h-full w-full object-cover"
                    />
                  </div>
                </div>
                <h2 className="text-xl font-bold">{userData.name || "Tesla User"}</h2>
                <p className="text-sm text-slate-400 mt-1">{userData.email}</p>
                <span className="mt-3 inline-block rounded-full bg-gradient-to-r from-[#258cf4] to-blue-600 px-4 py-1.5 text-xs font-bold uppercase tracking-wider shadow-lg shadow-[#258cf4]/20">
                  {userData.tier} Member
                </span>
                <p className="text-xs text-slate-500 mt-3">
                  Member since {userData.memberSince}
                </p>
              </div>

              {/* Navigation */}
              <nav className="space-y-1.5">
                <NavButton
                  icon={TradeUpIcon}
                  label="Overview"
                  active={activeTab === "overview"}
                  onClick={() => setActiveTab("overview")}
                />
                
                <NavButton
                  icon={ShoppingBag01Icon}
                  label="Orders"
                  active={activeTab === "orders"}
                  onClick={() => setActiveTab("orders")}
                  badge={orders.length}
                />
                
                <NavButton
                  icon={Heart}
                  label="Wishlist"
                  active={activeTab === "wishlist"}
                  onClick={() => setActiveTab("wishlist")}
                  badge={wishlist.length}
                />
                
                <NavButton
                  icon={Location01Icon}
                  label="Addresses"
                  active={activeTab === "addresses"}
                  onClick={() => setActiveTab("addresses")}
                />
                
                <NavButton
                  icon={CreditCardIcon}
                  label="Payment Methods"
                  active={activeTab === "payments"}
                  onClick={() => setActiveTab("payments")}
                />
                
                <NavButton
                  icon={Settings01Icon}
                  label="Settings"
                  active={activeTab === "settings"}
                  onClick={() => setActiveTab("settings")}
                />
              </nav>

              {/* Logout Button */}
              <button
                onClick={handleLogout}
                className="mt-6 flex w-full items-center justify-center gap-3 rounded-xl border border-red-500/30 bg-red-500/5 px-4 py-3 text-red-400 font-medium transition-all hover:bg-red-500/10 hover:border-red-500/50"
              >
                <HugeiconsIcon icon={Logout01Icon} size={20} />
                <span>Sign Out</span>
              </button>
            </div>

            {/* Loyalty Points Card */}
            <div className="rounded-2xl border border-[#2b3b4d] bg-gradient-to-br from-amber-500/10 to-orange-500/10 p-6 shadow-xl">
              <div className="flex items-center gap-4">
                <div className="rounded-xl bg-gradient-to-br from-amber-500 to-orange-500 p-3.5 shadow-lg">
                  <HugeiconsIcon icon={StarAward02Icon} size={28} className="text-white" />
                </div>
                <div className="flex-1">
                  <p className="text-sm text-slate-400 font-medium">Loyalty Points</p>
                  <p className="text-3xl font-bold bg-gradient-to-r from-amber-400 to-orange-400 bg-clip-text text-transparent">
                    {stats.loyaltyPoints.toLocaleString()}
                  </p>
                  <p className="text-xs text-slate-500 mt-0.5">≈ ${(stats.loyaltyPoints / 10).toLocaleString()} in rewards</p>
                </div>
              </div>
              <button className="mt-4 w-full rounded-xl bg-gradient-to-r from-amber-500 to-orange-500 py-2.5 text-sm font-bold text-white shadow-lg shadow-amber-500/20 hover:shadow-amber-500/40 transition-all">
                Redeem Points
              </button>
            </div>
          </div>

          {/* Main Content */}
          <div className="lg:col-span-3">
            {/* Overview Tab */}
            {activeTab === "overview" && (
              <div className="space-y-8">
                {/* Stats Grid */}
                <div className="grid grid-cols-1 gap-6 sm:grid-cols-3">
                  <StatCard
                    icon={ShoppingBag01Icon}
                    label="Total Orders"
                    value={stats.totalOrders}
                    color="emerald"
                  />
                  
                  <StatCard
                    icon={CreditCardIcon}
                    label="Total Spent"
                    value={`$${stats.totalSpent.toLocaleString()}`}
                    color="blue"
                  />
                  
                  <StatCard
                    icon={Heart}
                    label="Wishlist Items"
                    value={stats.wishlistCount}
                    color="purple"
                  />
                </div>

                {/* Recent Orders */}
                <div className="rounded-2xl border border-[#2b3b4d] bg-[#1a2632] shadow-xl overflow-hidden">
                  <div className="border-b border-[#2b3b4d] p-6 bg-gradient-to-r from-[#1a2632] to-[#1e2a38]">
                    <h3 className="text-xl font-bold">Recent Orders</h3>
                    <p className="text-sm text-slate-400 mt-1">Track your latest purchases</p>
                  </div>
                  <div className="divide-y divide-[#2b3b4d]">
                    {orders.length === 0 ? (
                      <div className="p-12 text-center">
                        <HugeiconsIcon icon={Package01Icon} size={64} className="text-slate-700 mx-auto mb-4" />
                        <p className="text-slate-400 text-lg">No orders yet</p>
                        <p className="text-slate-500 text-sm mt-2">Start shopping to see your orders here</p>
                        <Link href="/page">
                          <button className="mt-6 rounded-xl bg-[#258cf4] px-6 py-3 font-medium hover:bg-blue-600 transition-colors">
                            Browse Vehicles
                          </button>
                        </Link>
                      </div>
                    ) : (
                      orders.slice(0, 3).map((order) => (
                        <div key={order.id} className="p-6 hover:bg-[#101922]/50 transition-colors">
                          <div className="flex items-center gap-4">
                            <div className="h-20 w-32 overflow-hidden rounded-xl border border-[#2b3b4d] shadow-md">
                              <img
                                src={order.imageUrl}
                                alt={order.model}
                                className="h-full w-full object-cover"
                              />
                            </div>
                            <div className="flex-1">
                              <div className="flex items-start justify-between">
                                <div>
                                  <h4 className="font-bold text-lg">{order.model}</h4>
                                  <p className="text-sm text-slate-400">Order #{order.id}</p>
                                </div>
                                <div className="text-right">
                                  <p className="font-bold text-xl text-[#258cf4]">${order.price}</p>
                                  <p className="text-sm text-slate-400">{order.date}</p>
                                </div>
                              </div>
                              <div className="mt-4 flex items-center gap-4">
                                <span className={`inline-flex items-center gap-1.5 rounded-full border px-4 py-1.5 text-xs font-bold ${getStatusColor(order.status)}`}>
                                  {getStatusIcon(order.status)}
                                  {order.status}
                                </span>
                                <span className="text-sm text-slate-400 flex items-center gap-1.5">
                                  <HugeiconsIcon icon={Clock01Icon} size={14} />
                                  Est. delivery: {order.estimatedDelivery}
                                </span>
                              </div>
                            </div>
                          </div>
                        </div>
                      ))
                    )}
                  </div>
                  {orders.length > 0 && (
                    <div className="border-t border-[#2b3b4d] p-6 bg-[#101922]/50">
                      <button
                        onClick={() => setActiveTab("orders")}
                        className="w-full rounded-xl border border-[#2b3b4d] py-3 font-medium hover:bg-[#2b3b4d] transition-colors"
                      >
                        View All Orders
                      </button>
                    </div>
                  )}
                </div>
              </div>
            )}

            {/* Orders Tab */}
            {activeTab === "orders" && (
              <div className="space-y-6">
                <div className="flex items-center justify-between">
                  <div>
                    <h2 className="text-3xl font-bold">Order History</h2>
                    <p className="text-slate-400 mt-1">Track and manage your orders</p>
                  </div>
                  <button className="rounded-xl bg-[#258cf4] px-5 py-3 text-sm font-bold hover:bg-blue-600 transition-colors shadow-lg shadow-[#258cf4]/20">
                    <HugeiconsIcon icon={PlusSignIcon} size={16} className="mr-2 inline" />
                    Track New Order
                  </button>
                </div>
                
                <div className="rounded-2xl border border-[#2b3b4d] bg-[#1a2632] overflow-hidden shadow-xl">
                  {orders.length === 0 ? (
                    <div className="p-16 text-center">
                      <HugeiconsIcon icon={Package01Icon} size={80} className="text-slate-700 mx-auto mb-6" />
                      <h3 className="text-2xl font-bold mb-2">No orders yet</h3>
                      <p className="text-slate-400 mb-8">Your order history will appear here</p>
                      <Link href="/products">
                        <button className="rounded-xl bg-[#258cf4] px-8 py-4 font-bold hover:bg-blue-600 transition-colors">
                          Start Shopping
                        </button>
                      </Link>
                    </div>
                  ) : (
                    <div className="overflow-x-auto">
                      <table className="w-full">
                        <thead className="bg-[#101922]">
                          <tr>
                            <th className="px-6 py-4 text-left text-sm font-bold text-slate-400 uppercase tracking-wider">Order ID</th>
                            <th className="px-6 py-4 text-left text-sm font-bold text-slate-400 uppercase tracking-wider">Date</th>
                            <th className="px-6 py-4 text-left text-sm font-bold text-slate-400 uppercase tracking-wider">Model</th>
                            <th className="px-6 py-4 text-left text-sm font-bold text-slate-400 uppercase tracking-wider">Amount</th>
                            <th className="px-6 py-4 text-left text-sm font-bold text-slate-400 uppercase tracking-wider">Status</th>
                            <th className="px-6 py-4 text-left text-sm font-bold text-slate-400 uppercase tracking-wider">Actions</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-[#2b3b4d]">
                          {orders.map((order) => (
                            <tr key={order.id} className="hover:bg-[#2b3b4d]/30 transition-colors">
                              <td className="px-6 py-4">
                                <span className="font-bold text-[#258cf4]">#{order.id}</span>
                              </td>
                              <td className="px-6 py-4 text-slate-300">{order.date}</td>
                              <td className="px-6 py-4">
                                <div className="flex items-center gap-3">
                                  <div className="h-12 w-20 overflow-hidden rounded-lg border border-[#2b3b4d]">
                                    <img
                                      src={order.imageUrl}
                                      alt={order.model}
                                      className="h-full w-full object-cover"
                                    />
                                  </div>
                                  <span className="font-medium">{order.model}</span>
                                </div>
                              </td>
                              <td className="px-6 py-4 font-bold text-lg">${order.price}</td>
                              <td className="px-6 py-4">
                                <span className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-xs font-bold ${getStatusColor(order.status)}`}>
                                  {getStatusIcon(order.status)}
                                  {order.status}
                                </span>
                              </td>
                              <td className="px-6 py-4">
                                <div className="flex gap-2">
                                  <button className="rounded-lg border border-[#2b3b4d] px-4 py-2 text-sm font-medium hover:bg-[#2b3b4d] transition-colors">
                                    View
                                  </button>
                                  <button className="rounded-lg border border-[#2b3b4d] px-4 py-2 text-sm font-medium hover:bg-[#2b3b4d] transition-colors">
                                    Invoice
                                  </button>
                                </div>
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  )}
                </div>
              </div>
            )}

            {/* Wishlist Tab */}
            {activeTab === "wishlist" && (
              <div className="space-y-6">
                <div className="flex items-center justify-between">
                  <div>
                    <h2 className="text-3xl font-bold">My Wishlist</h2>
                    <p className="text-slate-400 mt-1">Save your favorite vehicles</p>
                  </div>
                  <Link href="/products">
                    <button className="rounded-xl bg-[#258cf4] px-5 py-3 text-sm font-bold hover:bg-blue-600 transition-colors shadow-lg shadow-[#258cf4]/20 flex items-center gap-2">
                      <HugeiconsIcon icon={PlusSignIcon} size={16} />
                      Browse Models
                    </button>
                  </Link>
                </div>
                
                {wishlist.length === 0 ? (
                  <div className="rounded-2xl border border-[#2b3b4d] bg-[#1a2632] p-16 text-center shadow-xl">
                    <HugeiconsIcon icon={Heart} size={80} className="text-slate-700 mx-auto mb-6" />
                    <h3 className="text-2xl font-bold mb-2">Your wishlist is empty</h3>
                    <p className="text-slate-400 mb-8">Save vehicles you love to buy them later</p>
                    <Link href="/products">
                      <button className="rounded-xl bg-[#258cf4] px-8 py-4 font-bold hover:bg-blue-600 transition-colors">
                        Explore Vehicles
                      </button>
                    </Link>
                  </div>
                ) : (
                  <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                    {wishlist.map((item) => (
                      <div key={item.id} className="rounded-2xl border border-[#2b3b4d] bg-[#1a2632] overflow-hidden shadow-xl hover:shadow-2xl transition-all group">
                        <div className="relative h-48 overflow-hidden bg-slate-900">
                          <img
                            src={item.imageUrl}
                            alt={item.model}
                            className="h-full w-full object-cover group-hover:scale-110 transition-transform duration-500"
                          />
                          <button
                            onClick={() => handleRemoveWishlist(item.id)}
                            className="absolute top-4 right-4 rounded-full bg-red-500/90 p-2.5 text-white hover:bg-red-600 transition-colors shadow-lg"
                          >
                            <HugeiconsIcon icon={Delete01Icon} size={18} />
                          </button>
                        </div>
                        <div className="p-6">
                          <h4 className="font-bold text-xl mb-2">{item.model}</h4>
                          <p className="text-3xl font-bold text-[#258cf4] mb-4">${item.price}</p>
                          <p className="text-sm text-slate-400 mb-4">
                            Added on {item.addedDate}
                          </p>
                          <div className="flex gap-3">
                            <button className="flex-1 rounded-xl bg-[#258cf4] py-3 text-sm font-bold hover:bg-blue-600 transition-colors shadow-lg shadow-[#258cf4]/20">
                              Add to Cart
                            </button>
                            <button className="rounded-xl border border-[#2b3b4d] px-4 py-3 text-sm font-medium hover:bg-[#2b3b4d] transition-colors">
                              Configure
                            </button>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}

            {/* Settings Tab */}
            {activeTab === "settings" && (
              <div className="space-y-6">
                <div>
                  <h2 className="text-3xl font-bold">Account Settings</h2>
                  <p className="text-slate-400 mt-1">Manage your personal information</p>
                </div>
                
                <div className="rounded-2xl border border-[#2b3b4d] bg-[#1a2632] p-8 shadow-xl">
                  <h3 className="mb-6 text-xl font-bold">Personal Information</h3>
                  
                  <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                    <div>
                      <label className="mb-2 block text-sm font-bold text-slate-400 uppercase tracking-wider">
                        First Name
                      </label>
                      <input
                        type="text"
                        value={userData.firstName}
                        onChange={(e) => setUserData({...userData, firstName: e.target.value})}
                        className="w-full rounded-xl border border-[#2b3b4d] bg-[#101922] px-4 py-3.5 text-white focus:border-[#258cf4] focus:ring-2 focus:ring-[#258cf4]/20 outline-none transition-all"
                      />
                    </div>
                    
                    <div>
                      <label className="mb-2 block text-sm font-bold text-slate-400 uppercase tracking-wider">
                        Last Name
                      </label>
                      <input
                        type="text"
                        value={userData.lastName}
                        onChange={(e) => setUserData({...userData, lastName: e.target.value})}
                        className="w-full rounded-xl border border-[#2b3b4d] bg-[#101922] px-4 py-3.5 text-white focus:border-[#258cf4] focus:ring-2 focus:ring-[#258cf4]/20 outline-none transition-all"
                      />
                    </div>
                    
                    <div>
                      <label className="mb-2 block text-sm font-bold text-slate-400 uppercase tracking-wider">
                        Email Address
                      </label>
                      <input
                        type="email"
                        value={userData.email}
                        onChange={(e) => setUserData({...userData, email: e.target.value})}
                        className="w-full rounded-xl border border-[#2b3b4d] bg-[#101922] px-4 py-3.5 text-white focus:border-[#258cf4] focus:ring-2 focus:ring-[#258cf4]/20 outline-none transition-all"
                      />
                    </div>
                    
                    <div>
                      <label className="mb-2 block text-sm font-bold text-slate-400 uppercase tracking-wider">
                        Member Since
                      </label>
                      <input
                        type="text"
                        value={userData.memberSince}
                        readOnly
                        className="w-full rounded-xl border border-[#2b3b4d] bg-[#101922] px-4 py-3.5 text-slate-400 cursor-not-allowed"
                      />
                    </div>
                  </div>
                  
                  <div className="mt-8 border-t border-[#2b3b4d] pt-8">
                    <h3 className="mb-6 text-xl font-bold">Notification Preferences</h3>
                    
                    <div className="space-y-5">
                      <div className="flex items-center justify-between p-4 rounded-xl bg-[#101922] border border-[#2b3b4d]">
                        <div>
                          <p className="font-bold">Email Notifications</p>
                          <p className="text-sm text-slate-400 mt-1">Receive order updates via email</p>
                        </div>
                        <label className="relative inline-flex cursor-pointer items-center">
                          <input type="checkbox" className="peer sr-only" defaultChecked />
                          <div className="peer h-7 w-12 rounded-full bg-slate-700 after:absolute after:left-[3px] after:top-[3px] after:h-5 after:w-5 after:rounded-full after:border after:border-gray-300 after:bg-white after:transition-all after:content-[''] peer-checked:bg-[#258cf4] peer-checked:after:translate-x-5 peer-checked:after:border-white"></div>
                        </label>
                      </div>
                      
                      <div className="flex items-center justify-between p-4 rounded-xl bg-[#101922] border border-[#2b3b4d]">
                        <div>
                          <p className="font-bold">SMS Notifications</p>
                          <p className="text-sm text-slate-400 mt-1">Receive delivery updates via SMS</p>
                        </div>
                        <label className="relative inline-flex cursor-pointer items-center">
                          <input type="checkbox" className="peer sr-only" defaultChecked />
                          <div className="peer h-7 w-12 rounded-full bg-slate-700 after:absolute after:left-[3px] after:top-[3px] after:h-5 after:w-5 after:rounded-full after:border after:border-gray-300 after:bg-white after:transition-all after:content-[''] peer-checked:bg-[#258cf4] peer-checked:after:translate-x-5 peer-checked:after:border-white"></div>
                        </label>
                      </div>

                      <div className="flex items-center justify-between p-4 rounded-xl bg-[#101922] border border-[#2b3b4d]">
                        <div>
                          <p className="font-bold">Marketing Updates</p>
                          <p className="text-sm text-slate-400 mt-1">Get news about new models and offers</p>
                        </div>
                        <label className="relative inline-flex cursor-pointer items-center">
                          <input type="checkbox" className="peer sr-only" />
                          <div className="peer h-7 w-12 rounded-full bg-slate-700 after:absolute after:left-[3px] after:top-[3px] after:h-5 after:w-5 after:rounded-full after:border after:border-gray-300 after:bg-white after:transition-all after:content-[''] peer-checked:bg-[#258cf4] peer-checked:after:translate-x-5 peer-checked:after:border-white"></div>
                        </label>
                      </div>
                    </div>
                  </div>
                  
                  <div className="mt-8 flex justify-end gap-4">
                    <button className="rounded-xl border border-[#2b3b4d] px-8 py-3 font-medium hover:bg-[#2b3b4d] transition-colors">
                      Cancel
                    </button>
                    <button
                      onClick={handleUpdateProfile}
                      className="rounded-xl bg-[#258cf4] px-8 py-3 font-bold hover:bg-blue-600 transition-colors shadow-lg shadow-[#258cf4]/20"
                    >
                      Save Changes
                    </button>
                  </div>
                </div>
              </div>
            )}

            {/* Addresses Tab */}
            {activeTab === "addresses" && (
              <div className="space-y-6">
                <div className="flex items-center justify-between">
                  <div>
                    <h2 className="text-3xl font-bold">Saved Addresses</h2>
                    <p className="text-slate-400 mt-1">Manage your delivery locations</p>
                  </div>
                  <button
                    onClick={handleAddAddress}
                    className="rounded-xl bg-[#258cf4] px-5 py-3 text-sm font-bold hover:bg-blue-600 transition-colors shadow-lg shadow-[#258cf4]/20"
                  >
                    <HugeiconsIcon icon={PlusSignIcon} size={16} className="mr-2 inline" />
                    Add New Address
                  </button>
                </div>
                
                <div className="grid grid-cols-1 gap-6">
                  {addresses.length === 0 ? (
                    <div className="rounded-2xl border border-[#2b3b4d] bg-[#1a2632] p-16 text-center shadow-xl">
                      <HugeiconsIcon icon={Location01Icon} size={80} className="text-slate-700 mx-auto mb-6" />
                      <h3 className="text-2xl font-bold mb-2">No saved addresses</h3>
                      <p className="text-slate-400 mb-8">Add an address for faster checkout</p>
                      <button
                        onClick={handleAddAddress}
                        className="rounded-xl bg-[#258cf4] px-8 py-4 font-bold hover:bg-blue-600 transition-colors"
                      >
                        Add Your First Address
                      </button>
                    </div>
                  ) : (
                    addresses.map((address) => (
                      <div key={address.id} className="rounded-2xl border border-[#2b3b4d] bg-[#1a2632] p-6 shadow-xl">
                        <div className="flex items-start justify-between">
                          <div>
                            <div className="flex items-center gap-3 mb-3">
                              <h4 className="text-xl font-bold">{address.name}</h4>
                              {address.isDefault && (
                                <span className="rounded-full bg-emerald-500/20 px-3 py-1 text-xs font-bold text-emerald-400 border border-emerald-500/30">
                                  Default
                                </span>
                              )}
                            </div>
                            <p className="text-slate-300 text-lg">{address.street}</p>
                            <p className="text-slate-300 text-lg">
                              {address.city}, {address.state} {address.zipCode}
                            </p>
                            <p className="mt-3 text-slate-400 flex items-center gap-2">
                              <HugeiconsIcon icon={User02Icon} size={16} />
                              Phone: {address.phone}
                            </p>
                          </div>
                          <div className="flex gap-3">
                            <button className="rounded-xl border border-[#2b3b4d] p-3 hover:bg-[#2b3b4d] transition-colors">
                              <HugeiconsIcon icon={Edit01Icon} size={20} />
                            </button>
                            <button
                              onClick={() => handleSetDefaultAddress(address.id)}
                              className={`rounded-xl px-5 py-3 text-sm font-bold transition-colors ${address.isDefault ? "bg-[#258cf4] shadow-lg shadow-[#258cf4]/20" : "border border-[#2b3b4d] hover:bg-[#2b3b4d]"}`}
                            >
                              {address.isDefault ? "Default" : "Set Default"}
                            </button>
                          </div>
                        </div>
                      </div>
                    ))
                  )}
                </div>
              </div>
            )}

            {/* Payments Tab */}
            {activeTab === "payments" && (
              <div className="space-y-6">
                <div className="flex items-center justify-between">
                  <div>
                    <h2 className="text-3xl font-bold">Payment Methods</h2>
                    <p className="text-slate-400 mt-1">Manage your payment options</p>
                  </div>
                  <button className="rounded-xl bg-[#258cf4] px-5 py-3 text-sm font-bold hover:bg-blue-600 transition-colors shadow-lg shadow-[#258cf4]/20">
                    <HugeiconsIcon icon={PlusSignIcon} size={16} className="mr-2 inline" />
                    Add New Card
                  </button>
                </div>
                
                <div className="grid grid-cols-1 gap-6">
                  {paymentMethods.length === 0 ? (
                    <div className="rounded-2xl border border-[#2b3b4d] bg-[#1a2632] p-16 text-center shadow-xl">
                      <HugeiconsIcon icon={CreditCardIcon} size={80} className="text-slate-700 mx-auto mb-6" />
                      <h3 className="text-2xl font-bold mb-2">No payment methods</h3>
                      <p className="text-slate-400 mb-8">Add a payment method for faster checkout</p>
                      <button className="rounded-xl bg-[#258cf4] px-8 py-4 font-bold hover:bg-blue-600 transition-colors">
                        Add Payment Method
                      </button>
                    </div>
                  ) : (
                    paymentMethods.map((payment) => (
                      <div key={payment.id} className="rounded-2xl border border-[#2b3b4d] bg-gradient-to-br from-[#1a2632] to-[#101922] p-6 shadow-xl">
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-5">
                            <div className="h-14 w-20 rounded-xl bg-gradient-to-br from-slate-700 to-slate-900 flex items-center justify-center border border-slate-600 shadow-lg">
                              <div className="text-sm font-black text-white">{payment.type}</div>
                            </div>
                            <div>
                              <h4 className="font-bold text-lg">{payment.type} •••• {payment.lastFour}</h4>
                              <p className="text-slate-400 mt-1">Expires {payment.expiry}</p>
                            </div>
                          </div>
                          <div className="flex items-center gap-4">
                            {payment.isDefault && (
                              <span className="rounded-full bg-emerald-500/20 px-4 py-1.5 text-xs font-bold text-emerald-400 border border-emerald-500/30">
                                Default
                              </span>
                            )}
                            <button className="rounded-xl border border-[#2b3b4d] px-5 py-3 text-sm font-medium hover:bg-[#2b3b4d] transition-colors">
                              Edit
                            </button>
                            <button
                              onClick={() => handleSetDefaultPayment(payment.id)}
                              className={`rounded-xl px-5 py-3 text-sm font-bold transition-colors ${payment.isDefault ? "bg-[#258cf4] shadow-lg shadow-[#258cf4]/20" : "border border-[#2b3b4d] hover:bg-[#2b3b4d]"}`}
                            >
                              {payment.isDefault ? "Default" : "Set Default"}
                            </button>
                          </div>
                        </div>
                      </div>
                    ))
                  )}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

// Wrap with ProtectedRoute
export default function UserDashboard() {
  return (
    <ProtectedRoute requiredRole="buy">
      <UserDashboardContent />
    </ProtectedRoute>
  );
}

// Helper Components
function NavButton({ icon: Icon, label, active, onClick, badge }: any) {
  return (
    <button
      onClick={onClick}
      className={`flex w-full items-center gap-3 rounded-xl px-4 py-3 text-left transition-all ${
        active 
          ? "bg-gradient-to-r from-[#258cf4] to-blue-600 text-white shadow-lg shadow-[#258cf4]/20" 
          : "text-slate-400 hover:bg-[#2b3b4d] hover:text-white"
      }`}
    >
      <HugeiconsIcon icon={Icon} size={20} />
      <span className="font-medium flex-1">{label}</span>
      {badge !== undefined && badge > 0 && (
        <span className={`rounded-full px-2.5 py-0.5 text-xs font-bold ${
          active ? "bg-white/20 text-white" : "bg-slate-700 text-slate-300"
        }`}>
          {badge}
        </span>
      )}
    </button>
  );
}

function StatCard({ icon: Icon, label, value, color }: any) {
  const colorMap: any = {
    emerald: {
      bg: "from-emerald-500/10 to-green-500/10",
      icon: "from-emerald-500 to-green-500",
      text: "text-emerald-400"
    },
    blue: {
      bg: "from-blue-500/10 to-cyan-500/10",
      icon: "from-blue-500 to-cyan-500",
      text: "text-blue-400"
    },
    purple: {
      bg: "from-purple-500/10 to-pink-500/10",
      icon: "from-purple-500 to-pink-500",
      text: "text-purple-400"
    }
  };

  const colors = colorMap[color];

  return (
    <div className={`rounded-2xl border border-[#2b3b4d] bg-gradient-to-br ${colors.bg} p-6 shadow-xl`}>
      <div className="flex items-center gap-4">
        <div className={`rounded-xl bg-gradient-to-br ${colors.icon} p-3.5 shadow-lg`}>
          <HugeiconsIcon icon={Icon} size={28} className="text-white" />
        </div>
        <div>
          <p className="text-sm text-slate-400 font-medium">{label}</p>
          <p className={`text-3xl font-bold ${colors.text}`}>{value}</p>
        </div>
      </div>
    </div>
  );
}