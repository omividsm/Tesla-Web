// "use client";

// import { useState, useEffect } from "react";
// import Link from "next/link";
// import { HugeiconsIcon } from "@hugeicons/react";
// import {
//   User02Icon,
//   ShoppingBag01Icon,
//   HatIcon,
//   Settings01Icon,
//   MapPinIcon,
//   ShieldCheck,
//   CreditCardIcon,
//   Bell01Icon,
//   CalendarIcon,
//   TrendingUpIcon,
//   Star01Icon,
//   PackageIcon,
//   TruckIcon,
//   CheckCircle,
//   ClockIcon,
//   XCircleIcon,
//   Edit01Icon,
//   PlusIcon,
//   Delete01Icon,
// } from "@hugeicons/core-free-icons";

// // Types
// type Order = {
//   id: string;
//   date: string;
//   model: string;
//   price: string;
//   status: "Delivered" | "Processing" | "Shipped" | "Cancelled";
//   estimatedDelivery: string;
//   imageUrl: string;
// };

// type WishlistItem = {
//   id: string;
//   model: string;
//   price: string;
//   imageUrl: string;
//   addedDate: string;
// };

// type Address = {
//   id: string;
//   name: string;
//   street: string;
//   city: string;
//   state: string;
//   zipCode: string;
//   phone: string;
//   isDefault: boolean;
// };

// type PaymentMethod = {
//   id: string;
//   type: "Visa" | "Mastercard" | "Amex" | "PayPal";
//   lastFour: string;
//   expiry: string;
//   isDefault: boolean;
// };

// export default function UserDashboard() {
//   const [activeTab, setActiveTab] = useState<"overview" | "orders" | "wishlist" | "addresses" | "payments" | "settings">("overview");
//   const [user, setUser] = useState({
//     name: "Elon Musk",
//     email: "elon@tesla.com",
//     memberSince: "2023-01-15",
//     tier: "Premium",
//     avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&h=200&fit=crop&crop=face",
//     notifications: 3,
//   });

//   const [orders, setOrders] = useState<Order[]>([
//     {
//       id: "TSLA-001",
//       date: "2024-03-15",
//       model: "Model S Plaid",
//       price: "94,990",
//       status: "Delivered",
//       estimatedDelivery: "2024-03-20",
//       imageUrl: "https://images.unsplash.com/photo-1617788138017-80ad40651399?w=300&h=200&fit=crop",
//     },
//     {
//       id: "TSLA-002",
//       date: "2024-03-10",
//       model: "Model 3 Performance",
//       price: "53,240",
//       status: "Processing",
//       estimatedDelivery: "2024-04-05",
//       imageUrl: "https://images.unsplash.com/photo-1560958089-b8a1929cea89?w=300&h=200&fit=crop",
//     },
//     {
//       id: "TSLA-003",
//       date: "2024-02-28",
//       model: "Model X",
//       price: "79,990",
//       status: "Shipped",
//       estimatedDelivery: "2024-03-25",
//       imageUrl: "https://images.unsplash.com/photo-1568605117036-5fe5e7bab0b7?w=300&h=200&fit=crop",
//     },
//   ]);

//   const [wishlist, setWishlist] = useState<WishlistItem[]>([
//     {
//       id: "W-001",
//       model: "Cybertruck",
//       price: "79,990",
//       imageUrl: "https://images.unsplash.com/photo-1631278548547-8d8c7f4bd9c7?w=300&h=200&fit=crop",
//       addedDate: "2024-03-18",
//     },
//     {
//       id: "W-002",
//       model: "Model S Plaid+",
//       price: "149,990",
//       imageUrl: "https://images.unsplash.com/photo-1617704548623-340376564e68?w=300&h=200&fit=crop",
//       addedDate: "2024-03-12",
//     },
//   ]);

//   const [addresses, setAddresses] = useState<Address[]>([
//     {
//       id: "A-001",
//       name: "Home",
//       street: "123 Tesla Road",
//       city: "Palo Alto",
//       state: "CA",
//       zipCode: "94304",
//       phone: "(650) 123-4567",
//       isDefault: true,
//     },
//     {
//       id: "A-002",
//       name: "Office",
//       street: "1 SpaceX Way",
//       city: "Hawthorne",
//       state: "CA",
//       zipCode: "90250",
//       phone: "(310) 987-6543",
//       isDefault: false,
//     },
//   ]);

//   const [paymentMethods, setPaymentMethods] = useState<PaymentMethod[]>([
//     {
//       id: "P-001",
//       type: "Visa",
//       lastFour: "4242",
//       expiry: "05/26",
//       isDefault: true,
//     },
//     {
//       id: "P-002",
//       type: "Mastercard",
//       lastFour: "8888",
//       expiry: "08/25",
//       isDefault: false,
//     },
//   ]);

//   const [stats, setStats] = useState({
//     totalSpent: 0,
//     totalOrders: 0,
//     wishlistCount: 0,
//     loyaltyPoints: 1250,
//   });

//   // Calculate stats
//   useEffect(() => {
//     const totalSpent = orders.reduce((sum, order) => {
//       return sum + parseFloat(order.price.replace(/,/g, ""));
//     }, 0);

//     setStats({
//       totalSpent,
//       totalOrders: orders.length,
//       wishlistCount: wishlist.length,
//       loyaltyPoints: 1250,
//     });
//   }, [orders, wishlist]);

//   const getStatusColor = (status: Order["status"]) => {
//     switch (status) {
//       case "Delivered": return "text-emerald-500 bg-emerald-500/10 border-emerald-500/20";
//       case "Processing": return "text-blue-500 bg-blue-500/10 border-blue-500/20";
//       case "Shipped": return "text-amber-500 bg-amber-500/10 border-amber-500/20";
//       case "Cancelled": return "text-red-500 bg-red-500/10 border-red-500/20";
//       default: return "text-gray-500 bg-gray-500/10 border-gray-500/20";
//     }
//   };

//   const getStatusIcon = (status: Order["status"]) => {
//     switch (status) {
//       case "Delivered": return <HugeiconsIcon icon={CheckCircleIcon} size={16} />;
//       case "Processing": return <HugeiconsIcon icon={ClockIcon} size={16} />;
//       case "Shipped": return <HugeiconsIcon icon={Truck01Icon} size={16} />;
//       case "Cancelled": return <HugeiconsIcon icon={XCircleIcon} size={16} />;
//       default: return null;
//     }
//   };

//   const handleRemoveWishlist = (id: string) => {
//     setWishlist(wishlist.filter(item => item.id !== id));
//   };

//   const handleSetDefaultAddress = (id: string) => {
//     setAddresses(addresses.map(addr => ({
//       ...addr,
//       isDefault: addr.id === id
//     })));
//   };

//   const handleSetDefaultPayment = (id: string) => {
//     setPaymentMethods(paymentMethods.map(payment => ({
//       ...payment,
//       isDefault: payment.id === id
//     })));
//   };

//   const handleAddAddress = () => {
//     const newAddress: Address = {
//       id: `A-00${addresses.length + 1}`,
//       name: "New Address",
//       street: "",
//       city: "",
//       state: "",
//       zipCode: "",
//       phone: "",
//       isDefault: false,
//     };
//     setAddresses([...addresses, newAddress]);
//   };

//   return (
//     <div className="min-h-screen bg-[#101922] text-white">
//       {/* Header */}
//       <header className="sticky top-0 z-50 border-b border-[#2b3b4d] bg-[#101922]/90 backdrop-blur-md">
//         <div className="mx-auto max-w-7xl px-4 py-4 sm:px-6 lg:px-8">
//           <div className="flex items-center justify-between">
//             <div className="flex items-center gap-3">
//               <div className="h-10 w-10 rounded-lg bg-[#258cf4] flex items-center justify-center">
//                 <HugeiconsIcon icon={User02Icon} size={24} />
//               </div>
//               <div>
//                 <h1 className="text-xl font-bold">My Account</h1>
//                 <p className="text-sm text-slate-400">Manage your Tesla experience</p>
//               </div>
//             </div>
            
//             <div className="flex items-center gap-4">
//               <button className="relative p-2 text-slate-400 hover:text-white">
//                 <HugeiconsIcon icon={Bell01Icon} size={22} />
//                 {user.notifications > 0 && (
//                   <span className="absolute top-1 right-1 h-2 w-2 rounded-full bg-[#258cf4] ring-2 ring-[#101922]" />
//                 )}
//               </button>
//               <Link href="/">
//                 <button className="rounded-lg border border-[#2b3b4d] px-4 py-2 text-sm hover:bg-[#1a2632]">
//                   Back to Store
//                 </button>
//               </Link>
//             </div>
//           </div>
//         </div>
//       </header>

//       <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
//         <div className="grid grid-cols-1 gap-8 lg:grid-cols-4">
//           {/* Sidebar */}
//           <div className="lg:col-span-1">
//             <div className="rounded-xl border border-[#2b3b4d] bg-[#1a2632] p-6">
//               {/* User Profile */}
//               <div className="mb-8 flex items-center gap-4">
//                 <div className="h-16 w-16 overflow-hidden rounded-full border-2 border-[#258cf4]">
//                   <img
//                     src={user.avatar}
//                     alt={user.name}
//                     className="h-full w-full object-cover"
//                   />
//                 </div>
//                 <div>
//                   <h2 className="text-lg font-bold">{user.name}</h2>
//                   <p className="text-sm text-slate-400">{user.email}</p>
//                   <span className="mt-1 inline-block rounded-full bg-[#258cf4]/20 px-3 py-1 text-xs font-medium text-[#258cf4]">
//                     {user.tier} Member
//                   </span>
//                 </div>
//               </div>

//               {/* Navigation */}
//               <nav className="space-y-2">
//                 <button
//                   onClick={() => setActiveTab("overview")}
//                   className={`flex w-full items-center gap-3 rounded-lg px-4 py-3 text-left transition-colors ${activeTab === "overview" ? "bg-[#258cf4] text-white" : "text-slate-400 hover:bg-[#2b3b4d] hover:text-white"}`}
//                 >
//                   <HugeiconsIcon icon={TrendingUpIcon} size={20} />
//                   <span>Overview</span>
//                 </button>
                
//                 <button
//                   onClick={() => setActiveTab("orders")}
//                   className={`flex w-full items-center gap-3 rounded-lg px-4 py-3 text-left transition-colors ${activeTab === "orders" ? "bg-[#258cf4] text-white" : "text-slate-400 hover:bg-[#2b3b4d] hover:text-white"}`}
//                 >
//                   <HugeiconsIcon icon={ShoppingBag01Icon} size={20} />
//                   <span>Orders</span>
//                   <span className="ml-auto rounded-full bg-slate-700 px-2 py-1 text-xs">
//                     {orders.length}
//                   </span>
//                 </button>
                
//                 <button
//                   onClick={() => setActiveTab("wishlist")}
//                   className={`flex w-full items-center gap-3 rounded-lg px-4 py-3 text-left transition-colors ${activeTab === "wishlist" ? "bg-[#258cf4] text-white" : "text-slate-400 hover:bg-[#2b3b4d] hover:text-white"}`}
//                 >
//                   <HugeiconsIcon icon={HatIcon} size={20} />
//                   <span>Wishlist</span>
//                   <span className="ml-auto rounded-full bg-slate-700 px-2 py-1 text-xs">
//                     {wishlist.length}
//                   </span>
//                 </button>
                
//                 <button
//                   onClick={() => setActiveTab("addresses")}
//                   className={`flex w-full items-center gap-3 rounded-lg px-4 py-3 text-left transition-colors ${activeTab === "addresses" ? "bg-[#258cf4] text-white" : "text-slate-400 hover:bg-[#2b3b4d] hover:text-white"}`}
//                 >
//                   <HugeiconsIcon icon={MapPinIcon} size={20} />
//                   <span>Addresses</span>
//                 </button>
                
//                 <button
//                   onClick={() => setActiveTab("payments")}
//                   className={`flex w-full items-center gap-3 rounded-lg px-4 py-3 text-left transition-colors ${activeTab === "payments" ? "bg-[#258cf4] text-white" : "text-slate-400 hover:bg-[#2b3b4d] hover:text-white"}`}
//                 >
//                   <HugeiconsIcon icon={CreditCardIcon} size={20} />
//                   <span>Payment Methods</span>
//                 </button>
                
//                 <button
//                   onClick={() => setActiveTab("settings")}
//                   className={`flex w-full items-center gap-3 rounded-lg px-4 py-3 text-left transition-colors ${activeTab === "settings" ? "bg-[#258cf4] text-white" : "text-slate-400 hover:bg-[#2b3b4d] hover:text-white"}`}
//                 >
//                   <HugeiconsIcon icon={Settings01Icon} size={20} />
//                   <span>Settings</span>
//                 </button>
//               </nav>

//               {/* Logout Button */}
//               <button className="mt-8 flex w-full items-center gap-3 rounded-lg border border-red-500/30 px-4 py-3 text-red-500 transition-colors hover:bg-red-500/10">
//                 <HugeiconsIcon icon={CreditCardIcon} size={20} />
//                 <span>Sign Out</span>
//               </button>
//             </div>

//             {/* Loyalty Points */}
//             <div className="mt-6 rounded-xl border border-[#2b3b4d] bg-gradient-to-r from-[#1a2632] to-[#1e2a38] p-6">
//               <div className="flex items-center gap-3">
//                 <div className="rounded-lg bg-[#258cf4]/20 p-3">
//                   <HugeiconsIcon icon={Star01Icon} size={24} className="text-[#258cf4]" />
//                 </div>
//                 <div>
//                   <p className="text-sm text-slate-400">Loyalty Points</p>
//                   <p className="text-2xl font-bold">{stats.loyaltyPoints}</p>
//                   <p className="text-xs text-slate-500">≈ $125 in rewards</p>
//                 </div>
//               </div>
//               <button className="mt-4 w-full rounded-lg bg-[#258cf4] py-2 text-sm font-medium hover:bg-blue-600">
//                 Redeem Points
//               </button>
//             </div>
//           </div>

//           {/* Main Content */}
//           <div className="lg:col-span-3">
//             {/* Stats Overview */}
//             {activeTab === "overview" && (
//               <div className="space-y-8">
//                 <div className="grid grid-cols-1 gap-6 sm:grid-cols-3">
//                   <div className="rounded-xl border border-[#2b3b4d] bg-[#1a2632] p-6">
//                     <div className="flex items-center gap-4">
//                       <div className="rounded-lg bg-emerald-500/20 p-3">
//                         <HugeiconsIcon icon={ShoppingBag01Icon} size={24} className="text-emerald-500" />
//                       </div>
//                       <div>
//                         <p className="text-sm text-slate-400">Total Orders</p>
//                         <p className="text-2xl font-bold">{stats.totalOrders}</p>
//                       </div>
//                     </div>
//                   </div>
                  
//                   <div className="rounded-xl border border-[#2b3b4d] bg-[#1a2632] p-6">
//                     <div className="flex items-center gap-4">
//                       <div className="rounded-lg bg-blue-500/20 p-3">
//                         <HugeiconsIcon icon={CreditCardIcon} size={24} className="text-blue-500" />
//                       </div>
//                       <div>
//                         <p className="text-sm text-slate-400">Total Spent</p>
//                         <p className="text-2xl font-bold">${stats.totalSpent.toLocaleString()}</p>
//                       </div>
//                     </div>
//                   </div>
                  
//                   <div className="rounded-xl border border-[#2b3b4d] bg-[#1a2632] p-6">
//                     <div className="flex items-center gap-4">
//                       <div className="rounded-lg bg-purple-500/20 p-3">
//                         <HugeiconsIcon icon={HatIcon} size={24} className="text-purple-500" />
//                       </div>
//                       <div>
//                         <p className="text-sm text-slate-400">Wishlist Items</p>
//                         <p className="text-2xl font-bold">{stats.wishlistCount}</p>
//                       </div>
//                     </div>
//                   </div>
//                 </div>

//                 {/* Recent Orders */}
//                 <div className="rounded-xl border border-[#2b3b4d] bg-[#1a2632]">
//                   <div className="border-b border-[#2b3b4d] p-6">
//                     <h3 className="text-lg font-semibold">Recent Orders</h3>
//                   </div>
//                   <div className="divide-y divide-[#2b3b4d]">
//                     {orders.slice(0, 3).map((order) => (
//                       <div key={order.id} className="p-6">
//                         <div className="flex items-center gap-4">
//                           <div className="h-16 w-24 overflow-hidden rounded-lg">
//                             <img
//                               src={order.imageUrl}
//                               alt={order.model}
//                               className="h-full w-full object-cover"
//                             />
//                           </div>
//                           <div className="flex-1">
//                             <div className="flex items-start justify-between">
//                               <div>
//                                 <h4 className="font-medium">{order.model}</h4>
//                                 <p className="text-sm text-slate-400">Order #{order.id}</p>
//                               </div>
//                               <div className="text-right">
//                                 <p className="font-bold">${order.price}</p>
//                                 <p className="text-sm text-slate-400">{order.date}</p>
//                               </div>
//                             </div>
//                             <div className="mt-3 flex items-center gap-4">
//                               <span className={`inline-flex items-center gap-1 rounded-full border px-3 py-1 text-xs font-medium ${getStatusColor(order.status)}`}>
//                                 {getStatusIcon(order.status)}
//                                 {order.status}
//                               </span>
//                               <span className="text-sm text-slate-400">
//                                 Est. delivery: {order.estimatedDelivery}
//                               </span>
//                             </div>
//                           </div>
//                         </div>
//                       </div>
//                     ))}
//                   </div>
//                   <div className="border-t border-[#2b3b4d] p-6">
//                     <Link href="/dashboard?tab=orders">
//                       <button className="w-full rounded-lg border border-[#2b3b4d] py-3 hover:bg-[#2b3b4d]">
//                         View All Orders
//                       </button>
//                     </Link>
//                   </div>
//                 </div>
//               </div>
//             )}

//             {/* Orders Tab */}
//             {activeTab === "orders" && (
//               <div className="space-y-6">
//                 <div className="flex items-center justify-between">
//                   <h2 className="text-2xl font-bold">Order History</h2>
//                   <button className="rounded-lg bg-[#258cf4] px-4 py-2 text-sm font-medium hover:bg-blue-600">
//                     <HugeiconsIcon icon={PlusIcon} size={16} className="mr-2 inline" />
//                     Track New Order
//                   </button>
//                 </div>
                
//                 <div className="rounded-xl border border-[#2b3b4d] bg-[#1a2632] overflow-hidden">
//                   <div className="overflow-x-auto">
//                     <table className="w-full">
//                       <thead className="bg-[#101922]">
//                         <tr>
//                           <th className="px-6 py-4 text-left text-sm font-semibold text-slate-400">Order ID</th>
//                           <th className="px-6 py-4 text-left text-sm font-semibold text-slate-400">Date</th>
//                           <th className="px-6 py-4 text-left text-sm font-semibold text-slate-400">Model</th>
//                           <th className="px6 py-4 text-left text-sm font-semibold text-slate-400">Amount</th>
//                           <th className="px-6 py-4 text-left text-sm font-semibold text-slate-400">Status</th>
//                           <th className="px-6 py-4 text-left text-sm font-semibold text-slate-400">Actions</th>
//                         </tr>
//                       </thead>
//                       <tbody className="divide-y divide-[#2b3b4d]">
//                         {orders.map((order) => (
//                           <tr key={order.id} className="hover:bg-[#2b3b4d]/30">
//                             <td className="px-6 py-4">
//                               <span className="font-medium">#{order.id}</span>
//                             </td>
//                             <td className="px-6 py-4 text-slate-300">{order.date}</td>
//                             <td className="px-6 py-4">
//                               <div className="flex items-center gap-3">
//                                 <div className="h-10 w-16 overflow-hidden rounded">
//                                   <img
//                                     src={order.imageUrl}
//                                     alt={order.model}
//                                     className="h-full w-full object-cover"
//                                   />
//                                 </div>
//                                 <span>{order.model}</span>
//                               </div>
//                             </td>
//                             <td className="px-6 py-4 font-bold">${order.price}</td>
//                             <td className="px-6 py-4">
//                               <span className={`inline-flex items-center gap-1 rounded-full border px-3 py-1 text-xs font-medium ${getStatusColor(order.status)}`}>
//                                 {getStatusIcon(order.status)}
//                                 {order.status}
//                               </span>
//                             </td>
//                             <td className="px-6 py-4">
//                               <div className="flex gap-2">
//                                 <button className="rounded-lg border border-[#2b3b4d] px-3 py-1 text-sm hover:bg-[#2b3b4d]">
//                                   View
//                                 </button>
//                                 <button className="rounded-lg border border-[#2b3b4d] px-3 py-1 text-sm hover:bg-[#2b3b4d]">
//                                   Invoice
//                                 </button>
//                               </div>
//                             </td>
//                           </tr>
//                         ))}
//                       </tbody>
//                     </table>
//                   </div>
//                 </div>
//               </div>
//             )}

//             {/* Wishlist Tab */}
//             {activeTab === "wishlist" && (
//               <div className="space-y-6">
//                 <div className="flex items-center justify-between">
//                   <h2 className="text-2xl font-bold">My Wishlist</h2>
//                   <button className="rounded-lg bg-[#258cf4] px-4 py-2 text-sm font-medium hover:bg-blue-600">
//                     <Link href="/products" className="flex items-center">
//                       <HugeiconsIcon icon={PlusIcon} size={16} className="mr-2" />
//                       Browse Models
//                     </Link>
//                   </button>
//                 </div>
                
//                 <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
//                   {wishlist.map((item) => (
//                     <div key={item.id} className="rounded-xl border border-[#2b3b4d] bg-[#1a2632] p-6">
//                       <div className="flex gap-4">
//                         <div className="h-24 w-32 overflow-hidden rounded-lg">
//                           <img
//                             src={item.imageUrl}
//                             alt={item.model}
//                             className="h-full w-full object-cover"
//                           />
//                         </div>
//                         <div className="flex-1">
//                           <div className="flex items-start justify-between">
//                             <div>
//                               <h4 className="font-bold">{item.model}</h4>
//                               <p className="text-2xl font-bold text-[#258cf4]">${item.price}</p>
//                             </div>
//                             <button
//                               onClick={() => handleRemoveWishlist(item.id)}
//                               className="text-red-500 hover:text-red-400"
//                             >
//                               <HugeiconsIcon icon={Delete01Icon} size={20} />
//                             </button>
//                           </div>
//                           <p className="mt-2 text-sm text-slate-400">
//                             Added on {item.addedDate}
//                           </p>
//                           <div className="mt-4 flex gap-2">
//                             <button className="flex-1 rounded-lg bg-[#258cf4] py-2 text-sm font-medium hover:bg-blue-600">
//                               Add to Cart
//                             </button>
//                             <button className="rounded-lg border border-[#2b3b4d] px-4 py-2 text-sm hover:bg-[#2b3b4d]">
//                               Configure
//                             </button>
//                           </div>
//                         </div>
//                       </div>
//                     </div>
//                   ))}
//                 </div>
//               </div>
//             )}

//             {/* Addresses Tab */}
//             {activeTab === "addresses" && (
//               <div className="space-y-6">
//                 <div className="flex items-center justify-between">
//                   <h2 className="text-2xl font-bold">Saved Addresses</h2>
//                   <button
//                     onClick={handleAddAddress}
//                     className="rounded-lg bg-[#258cf4] px-4 py-2 text-sm font-medium hover:bg-blue-600"
//                   >
//                     <HugeiconsIcon icon={PlusIcon} size={16} className="mr-2 inline" />
//                     Add New Address
//                   </button>
//                 </div>
                
//                 <div className="grid grid-cols-1 gap-6">
//                   {addresses.map((address) => (
//                     <div key={address.id} className="rounded-xl border border-[#2b3b4d] bg-[#1a2632] p-6">
//                       <div className="flex items-start justify-between">
//                         <div>
//                           <div className="flex items-center gap-3">
//                             <h4 className="text-lg font-bold">{address.name}</h4>
//                             {address.isDefault && (
//                               <span className="rounded-full bg-emerald-500/20 px-3 py-1 text-xs font-medium text-emerald-500">
//                                 Default
//                               </span>
//                             )}
//                           </div>
//                           <p className="mt-2 text-slate-300">{address.street}</p>
//                           <p className="text-slate-300">
//                             {address.city}, {address.state} {address.zipCode}
//                           </p>
//                           <p className="mt-2 text-slate-400">Phone: {address.phone}</p>
//                         </div>
//                         <div className="flex gap-2">
//                           <button className="rounded-lg border border-[#2b3b4d] px-4 py-2 text-sm hover:bg-[#2b3b4d]">
//                             <HugeiconsIcon icon={Edit01Icon} size={16} />
//                           </button>
//                           <button
//                             onClick={() => handleSetDefaultAddress(address.id)}
//                             className={`rounded-lg px-4 py-2 text-sm ${address.isDefault ? "bg-[#258cf4]" : "border border-[#2b3b4d] hover:bg-[#2b3b4d]"}`}
//                           >
//                             {address.isDefault ? "Default" : "Set Default"}
//                           </button>
//                         </div>
//                       </div>
//                     </div>
//                   ))}
//                 </div>
//               </div>
//             )}

//             {/* Payments Tab */}
//             {activeTab === "payments" && (
//               <div className="space-y-6">
//                 <div className="flex items-center justify-between">
//                   <h2 className="text-2xl font-bold">Payment Methods</h2>
//                   <button className="rounded-lg bg-[#258cf4] px-4 py-2 text-sm font-medium hover:bg-blue-600">
//                     <HugeiconsIcon icon={PlusIcon} size={16} className="mr-2 inline" />
//                     Add New Card
//                   </button>
//                 </div>
                
//                 <div className="grid grid-cols-1 gap-6">
//                   {paymentMethods.map((payment) => (
//                     <div key={payment.id} className="rounded-xl border border-[#2b3b4d] bg-[#1a2632] p-6">
//                       <div className="flex items-center justify-between">
//                         <div className="flex items-center gap-4">
//                           <div className="h-12 w-16 rounded-lg bg-slate-800 flex items-center justify-center">
//                             <div className="text-sm font-bold">{payment.type}</div>
//                           </div>
//                           <div>
//                             <h4 className="font-bold">{payment.type} •••• {payment.lastFour}</h4>
//                             <p className="text-slate-400">Expires {payment.expiry}</p>
//                           </div>
//                         </div>
//                         <div className="flex items-center gap-4">
//                           {payment.isDefault && (
//                             <span className="rounded-full bg-emerald-500/20 px-3 py-1 text-xs font-medium text-emerald-500">
//                               Default
//                             </span>
//                           )}
//                           <button className="rounded-lg border border-[#2b3b4d] px-4 py-2 text-sm hover:bg-[#2b3b4d]">
//                             Edit
//                           </button>
//                           <button
//                             onClick={() => handleSetDefaultPayment(payment.id)}
//                             className={`rounded-lg px-4 py-2 text-sm ${payment.isDefault ? "bg-[#258cf4]" : "border border-[#2b3b4d] hover:bg-[#2b3b4d]"}`}
//                           >
//                             {payment.isDefault ? "Default" : "Set Default"}
//                           </button>
//                         </div>
//                       </div>
//                     </div>
//                   ))}
//                 </div>
//               </div>
//             )}

//             {/* Settings Tab */}
//             {activeTab === "settings" && (
//               <div className="space-y-6">
//                 <h2 className="text-2xl font-bold">Account Settings</h2>
                
//                 <div className="rounded-xl border border-[#2b3b4d] bg-[#1a2632] p-6">
//                   <h3 className="mb-6 text-lg font-semibold">Personal Information</h3>
                  
//                   <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
//                     <div>
//                       <label className="mb-2 block text-sm font-medium text-slate-400">
//                         Full Name
//                       </label>
//                       <input
//                         type="text"
//                         value={user.name}
//                         onChange={(e) => setUser({...user, name: e.target.value})}
//                         className="w-full rounded-lg border border-[#2b3b4d] bg-[#101922] px-4 py-3 text-white"
//                       />
//                     </div>
                    
//                     <div>
//                       <label className="mb-2 block text-sm font-medium text-slate-400">
//                         Email Address
//                       </label>
//                       <input
//                         type="email"
//                         value={user.email}
//                         onChange={(e) => setUser({...user, email: e.target.value})}
//                         className="w-full rounded-lg border border-[#2b3b4d] bg-[#101922] px-4 py-3 text-white"
//                       />
//                     </div>
                    
//                     <div>
//                       <label className="mb-2 block text-sm font-medium text-slate-400">
//                         Phone Number
//                       </label>
//                       <input
//                         type="tel"
//                         placeholder="(123) 456-7890"
//                         className="w-full rounded-lg border border-[#2b3b4d] bg-[#101922] px-4 py-3 text-white"
//                       />
//                     </div>
                    
//                     <div>
//                       <label className="mb-2 block text-sm font-medium text-slate-400">
//                         Member Since
//                       </label>
//                       <input
//                         type="text"
//                         value={user.memberSince}
//                         readOnly
//                         className="w-full rounded-lg border border-[#2b3b4d] bg-[#101922] px-4 py-3 text-slate-400"
//                       />
//                     </div>
//                   </div>
                  
//                   <div className="mt-8 border-t border-[#2b3b4d] pt-6">
//                     <h3 className="mb-6 text-lg font-semibold">Preferences</h3>
                    
//                     <div className="space-y-4">
//                       <div className="flex items-center justify-between">
//                         <div>
//                           <p className="font-medium">Email Notifications</p>
//                           <p className="text-sm text-slate-400">Receive order updates via email</p>
//                         </div>
//                         <label className="relative inline-flex cursor-pointer items-center">
//                           <input type="checkbox" className="peer sr-only" defaultChecked />
//                           <div className="peer h-6 w-11 rounded-full bg-slate-700 after:absolute after:left-[2px] after:top-[2px] after:h-5 after:w-5 after:rounded-full after:border after:border-gray-300 after:bg-white after:transition-all after:content-[''] peer-checked:bg-[#258cf4] peer-checked:after:translate-x-full peer-checked:after:border-white"></div>
//                         </label>
//                       </div>
                      
//                       <div className="flex items-center justify-between">
//                         <div>
//                           <p className="font-medium">SMS Notifications</p>
//                           <p className="text-sm text-slate-400">Receive delivery updates via SMS</p>
//                         </div>
//                         <label className="relative inline-flex cursor-pointer items-center">
//                           <input type="checkbox" className="peer sr-only" defaultChecked />
//                           <div className="peer h-6 w-11 rounded-full bg-slate-700 after:absolute after:left-[2px] after:top-[2px] after:h-5 after:w-5 after:rounded-full after:border after:border-gray-300 after:bg-white after:transition-all after:content-[''] peer-checked:bg-[#258cf4] peer-checked:after:translate-x-full peer-checked:after:border-white"></div>
//                         </label>
//                       </div>
//                     </div>
//                   </div>
                  
//                   <div className="mt-8 flex justify-end gap-4">
//                     <button className="rounded-lg border border-[#2b3b4d] px-6 py-3 hover:bg-[#2b3b4d]">
//                       Cancel
//                     </button>
//                     <button className="rounded-lg bg-[#258cf4] px-6 py-3 font-medium hover:bg-blue-600">
//                       Save Changes
//                     </button>
//                   </div>
//                 </div>
//               </div>
//             )}
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// }