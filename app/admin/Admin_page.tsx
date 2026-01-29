"use client";

import { useState, useEffect } from "react";
import { HugeiconsIcon } from "@hugeicons/react";
import { useRouter } from "next/navigation";
import {
  Car01Icon,
  DashboardSpeed01Icon,
  ShoppingBag01Icon,
  User02Icon,
  Settings01Icon,
  Search01Icon,
  CloudUploadIcon,
  AddCircleIcon,
  FilterIcon,
  Download01Icon,
  Edit01Icon,
  Delete01Icon,
  ZapIcon,
  BatteryChargingIcon,
  Menu01Icon,
  Notification01Icon,
  Chart01Icon,
} from "@hugeicons/core-free-icons";
import db from "../lib/coco";
import Link from "next/link";

// Updated Vehicle type to match database structure
type Vehicle = {
  $id?: string; // Database ID field
  id: string; // Alias for $id
  model: string;
  price: string;
  range: string;
  power: string;
  imagePreview?: string;
  imageUrl?: string;
  inStock: boolean;
  status: "In Stock" | "Sold" | "Backorder";
  carCondition: string;
  userId?: string;
};

export default function TeslaAdminDashboard() {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [vehicles, setVehicles] = useState<Vehicle[]>([]);

  // Form states
  const [userName, setUserName] = useState("");
  const [model, setModel] = useState("");
  const [price, setPrice] = useState("");
  const [range, setRange] = useState("");
  const [power, setPower] = useState("");
  const [carCondition, setCarCondition] = useState("");
  const [errorMessage, setErrorMessage] = useState("");
  const [inStock, setInStock] = useState(true);
  const [imageFile, setImageFile] = useState<File | null>(null);
  const [imagePreview, setImagePreview] = useState<string | null>(null);

  const [loading, setLoading] = useState(true);
  const [authorized, setAuthorized] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const router = useRouter();

  // Check authorization and load data
  useEffect(() => {
    const checkAuthAndLoadData = async () => {
      try {
        // Get current user from database
        const user = await db.auth.getCurrentUser();
        console.log("Current user:", user);
        
        // Check if user is logged in
        if (!user) {
          router.push("/auth/signup");
          return;
        }

        // Check user role - ONLY "sell" role gets access
        const userRole = user.data?.role || user.data.role;
        if (userRole !== "sell") {
          // Non-seller users get redirected to their appropriate page
          if (userRole === "buy") {
            router.push("/user");
          } else {
            router.push("/");
          }
          return;
        }

        // If user has "sell" role, grant access
        setAuthorized(true);
        setUserName(
          `${user?.data.firstName || ""} ${user?.data.lastName || ""}`.trim() ||
            "Admin User",
        );

        // Fetch user's products
        await fetchUserProducts();
      } catch (error) {
        console.error("Auth/Data load error:", error);
        router.push("/auth/login");
      } finally {
        setLoading(false);
      }
    };

    checkAuthAndLoadData();
  }, [router]);

  // Fetch user's products from database
  const fetchUserProducts = async () => {
    try {
      const user = db.auth.user;
      if (!user) return;

      setLoading(true);
      const response = await db.listDocuments("products", {
        filters: { userId: user.id },
      });

      // Map database documents to Vehicle type
      const mappedVehicles: Vehicle[] = (response || []).map((doc: any) => ({
        id: doc.$id,
        $id: doc.$id,
        model: doc.model || "",
        price: doc.price || "",
        range: doc.range || "",
        power: doc.power || "",
        carCondition: doc.carCondition || "",
        imagePreview: doc.imageUrl || doc.imagePreview || null,
        imageUrl: doc.imageUrl || "",
        status: doc.status || "In Stock",
        userId: doc.userId,
        inStock: doc.inStock !== undefined ? doc.inStock : true,
      }));

      setVehicles(mappedVehicles);
    } catch (error) {
      console.error("Error fetching products:", error);
      setErrorMessage("Failed to load products");
    }
  };

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      // Validate file size (5MB max)
      if (file.size > 5 * 1024 * 1024) {
        setErrorMessage("Image size must be less than 5MB");
        return;
      }

      setImageFile(file);
      const reader = new FileReader();
      reader.onloadend = () => {
        setImagePreview(reader.result as string);
        setErrorMessage(""); // Clear previous error
      };
      reader.readAsDataURL(file);
    }
  };

  const handleAddVehicle = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage("");

    // Validate all fields
    if (
      !model ||
      !price ||
      !range ||
      !power ||
      !carCondition ||
      !imagePreview
    ) {
      setErrorMessage("Please fill all fields including image");
      return;
    }

    setIsLoading(true);

    try {
      const user = db.auth.user;
      if (!user) {
        setErrorMessage("User not authenticated");
        return;
      }

      // Save to "cart" collection
      const newProduct = await db.createDocument("cart", {
        model: model.trim(),
        price: price.trim(),
        range: range.trim(),
        power: power.trim(),
        carCondition: carCondition.trim(),
        imageUrl: imagePreview,
        status: "In Stock",
        inStock: inStock,
        userId: user.id,
      });

      const productId = (newProduct as any).$id || (newProduct as any).id;
      if (!productId) {
        throw new Error("Failed to create product");
      }

      // Add to local state with proper type
      const newVehicle: Vehicle = {
        id: productId,
        $id: productId,
        model,
        price,
        range,
        power,
        carCondition,
        imagePreview,
        imageUrl: imagePreview,
        inStock,
        status: "In Stock",
        userId: user.id,
      };

      setVehicles((prev) => [...prev, newVehicle]);

      // Reset form
      setModel("");
      setPrice("");
      setRange("");
      setPower("");
      setCarCondition("");
      setInStock(true);
      setImageFile(null);
      setImagePreview(null);
    } catch (error: any) {
      console.error("Error adding vehicle:", error);
      setErrorMessage(error.message || "Failed to add vehicle");
    } finally {
      setIsLoading(false);
    }
  };

  const handleDeleteVehicle = async (vehicleId: string) => {
    if (!confirm("Are you sure you want to delete this vehicle?")) return;

    try {
      await db.deleteDocument("cart", vehicleId);
      setVehicles((prev) => prev.filter((v) => v.id !== vehicleId));
    } catch (error) {
      console.error("Error deleting vehicle:", error);
      setErrorMessage("Failed to delete vehicle");
    }
  };

  // Show loading screen while checking authorization
  if (loading) {
    return (
      <div className="min-h-screen bg-[#101922] flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-16 w-16 border-t-2 border-b-2 border-blue-500 mx-auto mb-4"></div>
          <p className="text-white text-lg">Loading Dashboard...</p>
        </div>
      </div>
    );
  }

  // Show unauthorized message (should not reach here due to redirect)
  if (!authorized) {
    return (
      <div className="min-h-screen bg-[#101922] flex items-center justify-center">
        <div className="text-center max-w-md px-4">
          <div className="w-20 h-20 bg-red-500/10 rounded-full flex items-center justify-center mx-auto mb-6">
            <span className="text-4xl">⛔</span>
          </div>
          <h1 className="text-white text-3xl font-bold mb-4">Access Denied</h1>
          <p className="text-zinc-400 mb-8">
            You don't have permission to access the admin dashboard.
          </p>
          <button
            onClick={() => router.push("/")}
            className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 rounded-lg font-medium transition-colors"
          >
            Go to Home
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="flex h-screen bg-[#101922] text-white overflow-hidden">
      {/* Sidebar */}
      <aside
        className={`${isSidebarOpen ? "translate-x-0" : "-translate-x-full"} lg:translate-x-0 fixed lg:static inset-y-0 left-0 z-50 w-64 bg-[#0f1721] border-r border-[#2b3b4d] transition-transform duration-300`}
      >
        <div className="flex h-16 items-center justify-between border-b border-[#2b3b4d] px-6">
          <Link href="/components" className="text-white hover:text-blue-400"> 
          <h2 className="text-xl font-bold tracking-wider">TESLA</h2>
          </Link>
          <button
            onClick={() => setIsSidebarOpen(false)}
            className="lg:hidden p-1 text-slate-400 hover:text-white"
          >
            <HugeiconsIcon icon={Menu01Icon} size={20} />
          </button>
        </div>

        <div className="p-4">
          <div className="mb-6 rounded-xl border border-[#2b3b4d] bg-[#1a2632] p-4">
            <div className="mb-2 flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#258cf4]">
                <HugeiconsIcon icon={User02Icon} size={20} />
              </div>
              <div>
                <p className="font-semibold">{userName}</p>
                <p className="text-xs text-slate-400">Admin</p>
              </div>
            </div>
          </div>

          <nav>
            <ul className="space-y-2">
              <NavItem icon={DashboardSpeed01Icon} label="Dashboard" active />
              <NavItem icon={Car01Icon} label="Fleet" />
              <NavItem icon={ShoppingBag01Icon} label="Orders" />
              <NavItem icon={Chart01Icon} label="Analytics" />
              <NavItem icon={Settings01Icon} label="Settings" />
            </ul>
          </nav>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 overflow-y-auto">
        {/* Top Bar */}
        <header className="sticky top-0 z-10 flex h-16 items-center justify-between border-b border-[#2b3b4d] bg-[#0f1721]/95 px-6 backdrop-blur-sm">
          <div className="flex items-center gap-4">
            <button
              onClick={() => setIsSidebarOpen(true)}
              className="lg:hidden p-2 hover:bg-[#1a2632] rounded"
            >
              <HugeiconsIcon icon={Menu01Icon} size={20} />
            </button>
            <h1 className="text-2xl font-bold">Admin Dashboard</h1>
          </div>
          <div className="flex items-center gap-4">
            <button className="p-2 hover:bg-[#1a2632] rounded relative">
              <HugeiconsIcon icon={Notification01Icon} size={20} />
              <span className="absolute top-1 right-1 h-2 w-2 rounded-full bg-red-500"></span>
            </button>
            <button className="p-2 hover:bg-[#1a2632] rounded">
              <HugeiconsIcon icon={Search01Icon} size={20} />
            </button>
          </div>
        </header>

        {/* Content Area */}
        <div className="p-6 space-y-6">
          {/* Stats Cards */}
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            <StatCard
              title="Total Fleet"
              value={vehicles.length.toString()}
              icon={Car01Icon}
              trend="+12%"
              color="blue"
            />
            <StatCard
              title="Total Revenue"
              value="$1.2M"
              icon={ShoppingBag01Icon}
              trend="+8%"
              color="green"
            />
            <StatCard
              title="Active Orders"
              value="24"
              icon={Chart01Icon}
              trend="-3%"
              color="yellow"
            />
            <StatCard
              title="Customers"
              value="1,429"
              icon={User02Icon}
              trend="+18%"
              color="purple"
            />
          </div>

          {/* Add Vehicle Form */}
          <section className="rounded-xl border border-[#2b3b4d] bg-[#1a2632] p-6">
            <div className="mb-6 flex items-center justify-between">
              <h2 className="text-2xl font-bold">Add New Vehicle</h2>
            </div>

            <form onSubmit={handleAddVehicle} className="space-y-6">
              <div className="grid gap-6 md:grid-cols-2">
                <InputGroup
                  label="Model Name"
                  value={model}
                  onChange={setModel}
                  placeholder="e.g., Model S Plaid"
                />
                <InputGroup
                  label="Price (USD)"
                  value={price}
                  onChange={setPrice}
                  placeholder="e.g., 89,990"
                />
                <InputGroup
                  label="Range (Miles)"
                  value={range}
                  onChange={setRange}
                  placeholder="e.g., 396"
                />
                <InputGroup
                  label="Power (HP)"
                  value={power}
                  onChange={setPower}
                  placeholder="e.g., 1,020"
                />
              </div>

              <div className="grid gap-6 md:grid-cols-2">
                <div className="space-y-2">
                  <label className="text-xs font-medium uppercase tracking-wide text-slate-400">
                    Condition
                  </label>
                  <select
                    value={carCondition}
                    onChange={(e) => setCarCondition(e.target.value)}
                    className="w-full rounded-lg border border-[#2b3b4d] bg-[#101922] px-4 py-3 text-white outline-none focus:border-[#258cf4] focus:ring-1 focus:ring-[#258cf4] transition-all"
                  >
                    <option value="">Select Condition</option>
                    <option value="new">New</option>
                    <option value="used">Used</option>
                  </select>
                </div>

                <div className="space-y-2">
                  <label className="text-xs font-medium uppercase tracking-wide text-slate-400">
                    Availability
                  </label>
                  <div className="flex items-center gap-4 pt-2">
                    <label className="flex items-center gap-2 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={inStock}
                        onChange={(e) => setInStock(e.target.checked)}
                        className="w-5 h-5 rounded border-[#2b3b4d] bg-[#101922] text-[#258cf4] focus:ring-[#258cf4]"
                      />
                      <span className="text-white">In Stock</span>
                    </label>
                  </div>
                </div>
              </div>

              {/* Image Upload */}
              <div className="space-y-2">
                <label className="text-xs font-medium uppercase tracking-wide text-slate-400">
                  Vehicle Image
                </label>
                <div className="flex gap-4">
                  <label className="flex cursor-pointer items-center gap-2 rounded-lg border-2 border-dashed border-[#2b3b4d] bg-[#101922] px-6 py-4 hover:border-[#258cf4] transition-colors">
                    <HugeiconsIcon icon={CloudUploadIcon} size={24} />
                    <span>Choose Image</span>
                    <input
                      type="file"
                      accept="image/*"
                      onChange={handleImageChange}
                      className="hidden"
                    />
                  </label>
                  {imagePreview && (
                    <div className="relative h-24 w-32 overflow-hidden rounded-lg border border-[#2b3b4d]">
                      <img
                        src={imagePreview}
                        alt="Preview"
                        className="h-full w-full object-cover"
                      />
                      <button
                        type="button"
                        onClick={() => {
                          setImagePreview(null);
                          setImageFile(null);
                        }}
                        className="absolute -right-2 -top-2 rounded-full bg-red-500 p-1 text-white hover:bg-red-600"
                      >
                        ×
                      </button>
                    </div>
                  )}
                </div>
              </div>

              <div className="flex items-center justify-between border-t border-[#2b3b4d] pt-6">
                {errorMessage && (
                  <p className="text-sm font-medium text-red-500">
                    {errorMessage}
                  </p>
                )}
                <button
                  type="submit"
                  disabled={isLoading}
                  className={`flex items-center gap-2 rounded-lg bg-[#258cf4] px-8 py-3 font-bold hover:bg-blue-600 active:scale-95 transition-all ml-auto ${isLoading ? "opacity-50 cursor-not-allowed" : ""}`}
                >
                  {isLoading ? (
                    "Saving..."
                  ) : (
                    <>
                      <HugeiconsIcon icon={AddCircleIcon} size={18} /> Add
                      to Fleet
                    </>
                  )}
                </button>
              </div>
            </form>
          </section>

          <section className="rounded-xl border border-[#2b3b4d] bg-[#1a2632] overflow-hidden">
            <div className="flex items-center justify-between border-b border-[#2b3b4d] px-6 py-4">
              <h3 className="text-lg font-semibold">
                Current Fleet ({vehicles.length})
              </h3>
              <div className="flex gap-2">
                <button
                  onClick={fetchUserProducts}
                  className="p-2 text-slate-400 hover:text-white"
                  title="Refresh"
                >
                  <HugeiconsIcon icon={FilterIcon} size={20} />
                </button>
                <button className="p-2 text-slate-400 hover:text-white">
                  <HugeiconsIcon icon={Download01Icon} size={20} />
                </button>
              </div>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm">
                <thead className="bg-[#101922] text-xs uppercase font-semibold text-slate-500">
                  <tr>
                    <th className="px-6 py-4">Vehicle</th>
                    <th className="px-6 py-4">Specs</th>
                    <th className="px-6 py-4">Price</th>
                    <th className="px-6 py-4">Status</th>
                    <th className="px-6 py-4">Condition</th>
                    <th className="px-6 py-4 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#2b3b4d]/50">
                  {vehicles.length === 0 ? (
                    <tr>
                      <td
                        colSpan={6}
                        className="px-6 py-8 text-center text-slate-500"
                      >
                        <div className="flex flex-col items-center justify-center">
                          <HugeiconsIcon
                            icon={Car01Icon}
                            size={48}
                            className="text-slate-600 mb-2"
                          />
                          <p>No vehicles added yet.</p>
                          <p className="text-sm mt-1">
                            Add your first vehicle using the form above.
                          </p>
                        </div>
                      </td>
                    </tr>
                  ) : (
                    vehicles.map((item: Vehicle) => (
                      <tr
                        key={item.id}
                        className="group hover:bg-[#101922]/50 transition-colors"
                      >
                        <td className="px-6 py-4">
                          <div className="flex items-center gap-4">
                            <div className="h-12 w-20 rounded-md overflow-hidden border border-[#2b3b4d] bg-gray-700 flex items-center justify-center">
                              {item.imagePreview || item.imageUrl ? (
                                <img
                                  src={item.imagePreview || item.imageUrl}
                                  alt={item.model}
                                  className="h-full w-full object-cover"
                                  onError={(e) => {
                                    (e.target as HTMLImageElement).src =
                                      "https://images.unsplash.com/photo-1544636331-e26879cd4d9b?auto=format&fit=crop&q=80&w=300";
                                  }}
                                />
                              ) : (
                                <HugeiconsIcon icon={Car01Icon} size={24} />
                              )}
                            </div>
                            <div className="font-medium text-white">
                              {item.model}
                            </div>
                          </div>
                        </td>
                        <td className="px-6 py-4 text-xs">
                          <div className="space-y-1">
                            <span className="flex items-center gap-1">
                              <HugeiconsIcon
                                icon={BatteryChargingIcon}
                                size={14}
                              />
                              {item.range}
                            </span>
                            <span className="flex items-center gap-1">
                              <HugeiconsIcon icon={ZapIcon} size={14} />
                              {item.power}
                            </span>
                          </div>
                        </td>
                        <td className="px-6 py-4 font-medium text-white">
                          ${item.price}
                        </td>
                        <td className="px-6 py-4">
                          <span
                            className={`inline-flex items-center rounded-full px-3 py-1 text-xs font-bold ${item.status === "In Stock" ? "bg-emerald-500/10 text-emerald-500 border border-emerald-500/20" : "bg-red-500/10 text-red-500 border border-red-500/20"}`}
                          >
                            {item.status}
                          </span>
                        </td>
                        <td className="px-6 py-4">
                          <span
                            className={`inline-flex items-center rounded-full px-3 py-1 text-xs font-bold ${item.carCondition?.toLowerCase() === "new" ? "text-green-400 bg-green-500/10 border border-green-500/20" : "text-yellow-400 bg-yellow-500/10 border border-yellow-500/20"}`}
                          >
                            {item.carCondition}
                          </span>
                        </td>
                        <td className="px-6 py-4 text-right">
                          <div className="flex justify-end gap-3">
                            <button className="text-slate-400 hover:text-white">
                              <HugeiconsIcon icon={Edit01Icon} size={18} />
                            </button>
                            <button
                              onClick={() => handleDeleteVehicle(item.id)}
                              className="text-slate-400 hover:text-red-500"
                            >
                              <HugeiconsIcon icon={Delete01Icon} size={18} />
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          </section>
        </div>
      </main>
    </div>
  );
}

// Sub-components
function NavItem({
  icon: Icon,
  label,
  active = false,
  onClick,
}: {
  icon: any;
  label: string;
  active?: boolean;
  onClick?: () => void;
}) {
  return (
    <li>
      <button
        onClick={onClick}
        className={`flex w-full items-center gap-3 rounded-lg px-3 py-2.5 transition-colors ${active ? "bg-[#1a2632] text-white" : "text-slate-400 hover:bg-[#1a2632] hover:text-white"}`}
      >
        <HugeiconsIcon
          icon={Icon}
          size={20}
          color={active ? "#258cf4" : "currentColor"}
        />
        <span className="font-medium">{label}</span>
      </button>
    </li>
  );
}

function InputGroup({
  label,
  value,
  onChange,
  placeholder,
  icon: Icon,
}: {
  label: string;
  value: string;
  onChange: (val: string) => void;
  placeholder: string;
  icon?: any;
}) {
  return (
    <div className="space-y-2">
      <label className="text-xs font-medium uppercase tracking-wide text-slate-400">
        {label}
      </label>
      <div className="relative">
        <input
          type="text"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder={placeholder}
          className="w-full rounded-lg border border-[#2b3b4d] bg-[#101922] px-4 py-3 text-white placeholder-slate-600 focus:border-[#258cf4] focus:ring-1 focus:ring-[#258cf4] outline-none transition-all"
        />
        {Icon && (
          <HugeiconsIcon
            icon={Icon}
            size={18}
            className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-600"
          />
        )}
      </div>
    </div>
  );
}

function StatCard({
  title,
  value,
  icon: Icon,
  trend,
  color,
}: {
  title: string;
  value: string;
  icon: any;
  trend: string;
  color: "blue" | "green" | "yellow" | "purple";
}) {
  const colorClasses = {
    blue: "bg-blue-500/10 text-blue-500",
    green: "bg-green-500/10 text-green-500",
    yellow: "bg-yellow-500/10 text-yellow-500",
    purple: "bg-purple-500/10 text-purple-500",
  };

  return (
    <div className="rounded-xl border border-[#2b3b4d] bg-[#1a2632] p-6">
      <div className="flex items-center justify-between mb-4">
        <div className={`p-3 rounded-lg ${colorClasses[color]}`}>
          <HugeiconsIcon icon={Icon} size={24} />
        </div>
        <span
          className={`text-sm font-medium ${trend.startsWith("+") ? "text-green-500" : "text-red-500"}`}
        >
          {trend}
        </span>
      </div>
      <h3 className="text-slate-400 text-sm font-medium mb-2">{title}</h3>
      <p className="text-white text-3xl font-bold">{value}</p>
    </div>
  );
}
