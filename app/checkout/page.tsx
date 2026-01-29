"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { HugeiconsIcon } from "@hugeicons/react";
import {
  ArrowLeft01Icon,
  CheckmarkCircle01Icon,
  CreditCardIcon,
  Location01Icon,
  PackageIcon,
  TruckDeliveryIcon,
  Delete01Icon,
  ShoppingBag01Icon,
} from "@hugeicons/core-free-icons";
import { useAuth } from "../context/authcontext";
import db from "../lib/coco";

type CartItem = {
  index: number;
  model: string;
  price: string;
  quantity: number;
  img: string;
  productId: string;
};

type ShippingInfo = {
  fullName: string;
  email: string;
  phone: string;
  address: string;
  city: string;
  state: string;
  zipCode: string;
  country: string;
};

export default function CheckoutPage() {
  const router = useRouter();
  const { user } = useAuth();
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [loading, setLoading] = useState(false);
  const [orderPlaced, setOrderPlaced] = useState(false);
  const [orderId, setOrderId] = useState("");

  const [shippingInfo, setShippingInfo] = useState<ShippingInfo>({
    fullName: "",
    email: "",
    phone: "",
    address: "",
    city: "",
    state: "",
    zipCode: "",
    country: "United States",
  });

  const [paymentMethod, setPaymentMethod] = useState<"card" | "paypal">("card");
  const [agreeTerms, setAgreeTerms] = useState(false);

  useEffect(() => {
    // Load cart items
    const saved = localStorage.getItem("cartItems");
    if (saved) {
      const parsed: CartItem[] = JSON.parse(saved);
      setCartItems(parsed);
    }

    // Pre-fill user info if logged in
    if (user) {
      setShippingInfo(prev => ({
        ...prev,
        fullName: `${user.firstName || ""} ${user.lastName || ""}`.trim(),
        email: user.email || "",
      }));
    }
  }, [user]);

  const subtotal = cartItems.reduce((sum, item) => {
    return sum + parseFloat(item.price.replace(/,/g, "")) * item.quantity;
  }, 0);

  const tax = subtotal * 0.08; // 8% tax
  const shipping = subtotal > 50000 ? 0 : 1500; // Free shipping over $50k
  const total = subtotal + tax + shipping;

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setShippingInfo({
      ...shippingInfo,
      [e.target.name]: e.target.value,
    });
  };

  const validateForm = () => {
    if (!shippingInfo.fullName.trim()) {
      alert("Please enter your full name");
      return false;
    }
    if (!shippingInfo.email.trim() || !shippingInfo.email.includes("@")) {
      alert("Please enter a valid email address");
      return false;
    }
    if (!shippingInfo.phone.trim()) {
      alert("Please enter your phone number");
      return false;
    }
    if (!shippingInfo.address.trim()) {
      alert("Please enter your shipping address");
      return false;
    }
    if (!shippingInfo.city.trim() || !shippingInfo.state.trim() || !shippingInfo.zipCode.trim()) {
      alert("Please complete your address details");
      return false;
    }
    if (!agreeTerms) {
      alert("Please agree to the terms and conditions");
      return false;
    }
    return true;
  };

  const handlePlaceOrder = async () => {
    if (!validateForm()) return;

    setLoading(true);

    try {
      // Generate order ID
      const newOrderId = `ORD-${Date.now()}-${Math.random().toString(36).substr(2, 9).toUpperCase()}`;
      
      // Create order in database for each cart item
      for (const item of cartItems) {
        await db.createDocument("orders", {
          userId: user?.id || "guest",
          model: item.model,
          price: item.price,
          quantity: item.quantity,
          imageUrl: item.img,
          status: "Processing",
          estimatedDelivery: getEstimatedDelivery(),
          orderId: newOrderId,
          shippingInfo: shippingInfo,
          paymentMethod: paymentMethod,
          totalAmount: total.toFixed(2),
          createdAt: new Date().toISOString(),
        });
      }

      // Clear cart
      localStorage.removeItem("cartItems");
      localStorage.setItem("cartCount", "0");
      window.dispatchEvent(new Event("cartUpdated"));

      // Show success
      setOrderId(newOrderId);
      setOrderPlaced(true);

      // Redirect to user dashboard after 5 seconds
      setTimeout(() => {
        router.push("/user");
      }, 5000);

    } catch (error) {
      console.error("Error placing order:", error);
      alert("Failed to place order. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const getEstimatedDelivery = () => {
    const date = new Date();
    date.setDate(date.getDate() + 14); // 2 weeks from now
    return date.toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric" });
  };

  const removeItem = (index: number) => {
    const updatedCart = cartItems.filter((_, i) => i !== index);
    setCartItems(updatedCart);
    localStorage.setItem("cartItems", JSON.stringify(updatedCart));
    const totalCount = updatedCart.reduce((sum, item) => sum + item.quantity, 0);
    localStorage.setItem("cartCount", totalCount.toString());
    window.dispatchEvent(new Event("cartUpdated"));
  };

  if (orderPlaced) {
    return (
      <div className="min-h-screen bg-[#101922] flex items-center justify-center px-4">
        <div className="max-w-2xl w-full bg-[#182634] rounded-2xl border border-zinc-700 p-12 text-center">
          <div className="w-24 h-24 bg-green-500/20 rounded-full flex items-center justify-center mx-auto mb-6">
            <HugeiconsIcon icon={CheckmarkCircle01Icon} size={60} className="text-green-500" />
          </div>
          
          <h1 className="text-white text-4xl font-bold mb-4">Order Confirmed!</h1>
          <p className="text-zinc-400 text-lg mb-6">
            Thank you for your purchase. Your order has been successfully placed.
          </p>
          
          <div className="bg-[#101922] rounded-xl p-6 mb-8">
            <p className="text-zinc-500 text-sm mb-2">Order Number</p>
            <p className="text-white text-2xl font-bold font-mono">{orderId}</p>
          </div>

          <div className="space-y-4 text-left bg-[#101922] rounded-xl p-6 mb-8">
            <div className="flex items-start gap-4">
              <HugeiconsIcon icon={PackageIcon} size={24} className="text-blue-500 mt-1" />
              <div>
                <p className="text-white font-semibold">Order Processing</p>
                <p className="text-zinc-400 text-sm">We're preparing your vehicle for delivery</p>
              </div>
            </div>
            <div className="flex items-start gap-4">
              <HugeiconsIcon icon={TruckDeliveryIcon} size={24} className="text-blue-500 mt-1" />
              <div>
                <p className="text-white font-semibold">Estimated Delivery</p>
                <p className="text-zinc-400 text-sm">{getEstimatedDelivery()}</p>
              </div>
            </div>
          </div>

          <p className="text-zinc-500 text-sm mb-6">
            A confirmation email has been sent to <span className="text-blue-400">{shippingInfo.email}</span>
          </p>

          <div className="flex gap-4 justify-center">
            <Link href="/user">
              <button className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 rounded-lg font-medium transition-colors">
                View Orders
              </button>
            </Link>
            <Link href="/products">
              <button className="bg-zinc-700 hover:bg-zinc-600 text-white px-8 py-3 rounded-lg font-medium transition-colors">
                Continue Shopping
              </button>
            </Link>
          </div>

          <p className="text-zinc-600 text-xs mt-6">Redirecting to dashboard in 5 seconds...</p>
        </div>
      </div>
    );
  }

  if (cartItems.length === 0) {
    return (
      <div className="min-h-screen bg-[#101922] flex items-center justify-center px-4">
        <div className="text-center">
          <div className="w-32 h-32 bg-zinc-800 rounded-full flex items-center justify-center mx-auto mb-6">
            <HugeiconsIcon icon={ShoppingBag01Icon} size={64} className="text-zinc-600" />
          </div>
          <h1 className="text-white text-3xl font-bold mb-4">Your cart is empty</h1>
          <p className="text-zinc-400 mb-8">Add some vehicles to your cart to checkout</p>
          <Link href="/products">
            <button className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-4 rounded-lg font-medium transition-colors">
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
          <Link href="/cart">
            <button className="flex items-center gap-2 text-zinc-400 hover:text-white transition-colors mb-4">
              <HugeiconsIcon icon={ArrowLeft01Icon} size={20} />
              Back to Cart
            </button>
          </Link>
          <h1 className="text-white text-4xl font-bold">Checkout</h1>
          <p className="text-zinc-400 mt-2">Complete your purchase</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left Column - Forms */}
          <div className="lg:col-span-2 space-y-8">
            {/* Shipping Information */}
            <div className="bg-[#182634] rounded-xl border border-zinc-700 p-8">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 bg-blue-500/20 rounded-lg flex items-center justify-center">
                  <HugeiconsIcon icon={Location01Icon} size={24} className="text-blue-500" />
                </div>
                <h2 className="text-white text-2xl font-bold">Shipping Information</h2>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="md:col-span-2">
                  <label className="block text-zinc-400 text-sm font-medium mb-2">Full Name *</label>
                  <input
                    type="text"
                    name="fullName"
                    value={shippingInfo.fullName}
                    onChange={handleInputChange}
                    className="w-full bg-[#101922] text-white border border-zinc-700 rounded-lg px-4 py-3 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/20"
                    placeholder="John Doe"
                  />
                </div>

                <div>
                  <label className="block text-zinc-400 text-sm font-medium mb-2">Email Address *</label>
                  <input
                    type="email"
                    name="email"
                    value={shippingInfo.email}
                    onChange={handleInputChange}
                    className="w-full bg-[#101922] text-white border border-zinc-700 rounded-lg px-4 py-3 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/20"
                    placeholder="john@example.com"
                  />
                </div>

                <div>
                  <label className="block text-zinc-400 text-sm font-medium mb-2">Phone Number *</label>
                  <input
                    type="tel"
                    name="phone"
                    value={shippingInfo.phone}
                    onChange={handleInputChange}
                    className="w-full bg-[#101922] text-white border border-zinc-700 rounded-lg px-4 py-3 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/20"
                    placeholder="+1 (555) 000-0000"
                  />
                </div>

                <div className="md:col-span-2">
                  <label className="block text-zinc-400 text-sm font-medium mb-2">Street Address *</label>
                  <input
                    type="text"
                    name="address"
                    value={shippingInfo.address}
                    onChange={handleInputChange}
                    className="w-full bg-[#101922] text-white border border-zinc-700 rounded-lg px-4 py-3 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/20"
                    placeholder="123 Main Street"
                  />
                </div>

                <div>
                  <label className="block text-zinc-400 text-sm font-medium mb-2">City *</label>
                  <input
                    type="text"
                    name="city"
                    value={shippingInfo.city}
                    onChange={handleInputChange}
                    className="w-full bg-[#101922] text-white border border-zinc-700 rounded-lg px-4 py-3 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/20"
                    placeholder="San Francisco"
                  />
                </div>

                <div>
                  <label className="block text-zinc-400 text-sm font-medium mb-2">State *</label>
                  <input
                    type="text"
                    name="state"
                    value={shippingInfo.state}
                    onChange={handleInputChange}
                    className="w-full bg-[#101922] text-white border border-zinc-700 rounded-lg px-4 py-3 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/20"
                    placeholder="CA"
                  />
                </div>

                <div>
                  <label className="block text-zinc-400 text-sm font-medium mb-2">ZIP Code *</label>
                  <input
                    type="text"
                    name="zipCode"
                    value={shippingInfo.zipCode}
                    onChange={handleInputChange}
                    className="w-full bg-[#101922] text-white border border-zinc-700 rounded-lg px-4 py-3 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/20"
                    placeholder="94102"
                  />
                </div>

                <div>
                  <label className="block text-zinc-400 text-sm font-medium mb-2">Country *</label>
                  <input
                    type="text"
                    name="country"
                    value={shippingInfo.country}
                    onChange={handleInputChange}
                    className="w-full bg-[#101922] text-white border border-zinc-700 rounded-lg px-4 py-3 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/20"
                  />
                </div>
              </div>
            </div>

            {/* Payment Method */}
            <div className="bg-[#182634] rounded-xl border border-zinc-700 p-8">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 bg-green-500/20 rounded-lg flex items-center justify-center">
                  <HugeiconsIcon icon={CreditCardIcon} size={24} className="text-green-500" />
                </div>
                <h2 className="text-white text-2xl font-bold">Payment Method</h2>
              </div>

              <div className="space-y-4">
                <button
                  onClick={() => setPaymentMethod("card")}
                  className={`w-full flex items-center gap-4 p-4 rounded-lg border-2 transition-all ${
                    paymentMethod === "card"
                      ? "border-blue-500 bg-blue-500/10"
                      : "border-zinc-700 hover:border-zinc-600"
                  }`}
                >
                  <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center ${
                    paymentMethod === "card" ? "border-blue-500" : "border-zinc-600"
                  }`}>
                    {paymentMethod === "card" && (
                      <div className="w-3 h-3 rounded-full bg-blue-500" />
                    )}
                  </div>
                  <div className="flex-1 text-left">
                    <p className="text-white font-semibold">Credit/Debit Card</p>
                    <p className="text-zinc-400 text-sm">Pay securely with your card</p>
                  </div>
                </button>

                <button
                  onClick={() => setPaymentMethod("paypal")}
                  className={`w-full flex items-center gap-4 p-4 rounded-lg border-2 transition-all ${
                    paymentMethod === "paypal"
                      ? "border-blue-500 bg-blue-500/10"
                      : "border-zinc-700 hover:border-zinc-600"
                  }`}
                >
                  <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center ${
                    paymentMethod === "paypal" ? "border-blue-500" : "border-zinc-600"
                  }`}>
                    {paymentMethod === "paypal" && (
                      <div className="w-3 h-3 rounded-full bg-blue-500" />
                    )}
                  </div>
                  <div className="flex-1 text-left">
                    <p className="text-white font-semibold">PayPal</p>
                    <p className="text-zinc-400 text-sm">Fast & secure payment</p>
                  </div>
                </button>
              </div>

              <div className="mt-6 flex items-start gap-3">
                <input
                  type="checkbox"
                  id="terms"
                  checked={agreeTerms}
                  onChange={(e) => setAgreeTerms(e.target.checked)}
                  className="mt-1 w-5 h-5 rounded border-zinc-700 bg-[#101922] text-blue-600 focus:ring-2 focus:ring-blue-500/20"
                />
                <label htmlFor="terms" className="text-zinc-400 text-sm">
                  I agree to the <span className="text-blue-400 cursor-pointer hover:underline">Terms and Conditions</span> and <span className="text-blue-400 cursor-pointer hover:underline">Privacy Policy</span>
                </label>
              </div>
            </div>
          </div>

          {/* Right Column - Order Summary */}
          <div className="lg:col-span-1">
            <div className="bg-[#182634] rounded-xl border border-zinc-700 p-8 sticky top-24">
              <h2 className="text-white text-2xl font-bold mb-6">Order Summary</h2>

              {/* Cart Items */}
              <div className="space-y-4 mb-6 max-h-96 overflow-y-auto">
                {cartItems.map((item, index) => (
                  <div key={index} className="flex gap-4 bg-[#101922] rounded-lg p-4">
                    <img
                      src={item.img}
                      alt={item.model}
                      className="w-20 h-16 object-cover rounded-lg"
                    />
                    <div className="flex-1">
                      <p className="text-white font-semibold text-sm">{item.model}</p>
                      <p className="text-zinc-400 text-xs">Qty: {item.quantity}</p>
                      <p className="text-blue-400 font-bold text-sm">${item.price}</p>
                    </div>
                    <button
                      onClick={() => removeItem(index)}
                      className="text-red-500 hover:text-red-400 transition-colors"
                    >
                      <HugeiconsIcon icon={Delete01Icon} size={18} />
                    </button>
                  </div>
                ))}
              </div>

              {/* Pricing Breakdown */}
              <div className="border-t border-zinc-700 pt-6 space-y-3">
                <div className="flex justify-between text-zinc-400">
                  <span>Subtotal</span>
                  <span>${subtotal.toLocaleString()}</span>
                </div>
                <div className="flex justify-between text-zinc-400">
                  <span>Tax (8%)</span>
                  <span>${tax.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</span>
                </div>
                <div className="flex justify-between text-zinc-400">
                  <span>Shipping</span>
                  <span>{shipping === 0 ? "FREE" : `$${shipping.toLocaleString()}`}</span>
                </div>
                <div className="border-t border-zinc-700 pt-3 flex justify-between text-white text-xl font-bold">
                  <span>Total</span>
                  <span>${total.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</span>
                </div>
              </div>

              {/* Place Order Button */}
              <button
                onClick={handlePlaceOrder}
                disabled={loading}
                className="w-full mt-8 bg-blue-600 hover:bg-blue-700 disabled:bg-zinc-700 disabled:cursor-not-allowed text-white py-4 rounded-lg font-bold text-lg transition-colors flex items-center justify-center gap-2"
              >
                {loading ? (
                  <>
                    <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                    Processing...
                  </>
                ) : (
                  <>
                    <HugeiconsIcon icon={CheckmarkCircle01Icon} size={24} />
                    Place Order
                  </>
                )}
              </button>

              <p className="text-zinc-500 text-xs text-center mt-4">
                🔒 Secure checkout powered by Tesla
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
