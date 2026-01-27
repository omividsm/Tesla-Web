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
import db from "../lib/coco"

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
  const [imageFile, setImageFile] = useState<File | null>(null);
  const [imagePreview, setImagePreview] = useState<string | null>(null);
  
  const [loading, setLoading] = useState(true);
  // const [authorized, setAuthorized] = useState(false);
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
        // if (!user) {
        //   router.push("/auth/signup");
        //   return;
        // }
        
        // // Check user role - ONLY "sell" role gets access
        // if (user.data.role !== "sell") {
        //   // Non-seller users get redirected to home
        //   router.push("/");
        //   return;
        // }
        
        // If user has "sell" role, grant access
        // setAuthorized(true);
        setUserName(
          `${user?.data.firstName || ""} ${user?.data.lastName || ""}`.trim() || "Admin User"
        );
        
        // Fetch user's products
        await fetchUserProducts();
        
      } catch (error) {
        console.error("Auth/Data load error:", error);
        // router.push("/auth/login");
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
    if (!model || !price || !range || !power || !carCondition || !imagePreview) {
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
        status: "In Stock",
        userId: user.id,
      };
      
      setVehicles(prev => [...prev, newVehicle]);
      
      // Reset form
      setModel("");
      setPrice("");
      setRange("");
      setPower("");
      setCarCondition("");
      setImageFile(null);
      setImagePreview(null);
      
      // Clear file input
      const fileInput = document.querySelector('input[type="file"]') as HTMLInputElement;
      if (fileInput) fileInput.value = "";
      
    } catch (error: any) {
      console.error("Error adding product:", error);
      setErrorMessage(error.message || "Failed to add product. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };

  const handleDeleteVehicle = async (id: string) => {
    if (!confirm("Are you sure you want to delete this vehicle?")) return;
    
    try {
      await db.deleteDocument("products", id);
      setVehicles(prev => prev.filter(v => v.id !== id));
    } catch (error) {
      console.error("Error deleting vehicle:", error);
      setErrorMessage("Failed to delete vehicle");
    }
  };

  const closeSidebar = () => setIsSidebarOpen(false);

  // Loading states
  if (loading) {
    return (
      <div className="flex h-screen items-center justify-center bg-[#101922]">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-[#258cf4] mx-auto mb-4"></div>
          <p className="text-white">Loading dashboard...</p>
        </div>
      </div>
    );
  }

  // Unauthorized access - Show message before redirect
  // if (!authorized) {
  //   return (
  //     <div className="flex h-screen items-center justify-center bg-[#101922]">
  //       <div className="text-center">
  //         <div className="h-20 w-20 rounded-full bg-red-500/20 flex items-center justify-center mx-auto mb-4">
  //           <HugeiconsIcon icon={User02Icon} size={40} className="text-red-500" />
  //         </div>
  //         <h2 className="text-2xl font-bold text-white mb-2">Access Denied</h2>
  //         <p className="text-slate-400 mb-6">This dashboard is only for sellers.</p>
  //         <button 
  //           onClick={() => router.push("/")}
  //           className="bg-[#258cf4] px-6 py-3 rounded-lg font-medium hover:bg-blue-600 transition-colors"
  //         >
  //           Go to Homepage
  //         </button>
  //       </div>
  //     </div>
  //   );
  // }

  return (
    <div className="flex h-screen w-full overflow-hidden bg-[#101922] text-white antialiased font-sans">
      {/* Mobile Overlay */}
      {isSidebarOpen && (
        <div
          className="fixed inset-0 z-40 bg-black/60 backdrop-blur-sm lg:hidden"
          onClick={closeSidebar}
        />
      )}

      {/* Sidebar */}
      <aside
        className={`
          fixed inset-y-0 left-0 z-50 w-64 transform bg-[#101922] border-r border-[#2b3b4d] transition-transform duration-300 ease-in-out lg:relative lg:translate-x-0
          ${isSidebarOpen ? "translate-x-0" : "-translate-x-full"}
        `}
      >
        <div className="flex h-16 items-center gap-3 border-b border-[#2b3b4d] px-6">
          <HugeiconsIcon icon={Car01Icon} size={32} color="#258cf4" />
          <h1 className="text-lg font-bold tracking-wide">
            TESLA <span className="font-normal text-[#258cf4]">SELLER</span>
          </h1>
        </div>

        <nav className="flex-1 overflow-y-auto p-4">
          <p className="mb-2 px-3 text-xs font-bold uppercase tracking-wider text-slate-500">
            Main Menu
          </p>
          <ul className="space-y-1">
            <NavItem
              icon={DashboardSpeed01Icon}
              label="Overview"
              onClick={closeSidebar}
            />
            <NavItem
              icon={Car01Icon}
              label="Inventory"
              active
              onClick={closeSidebar}
            />
            <NavItem
              icon={ShoppingBag01Icon}
              label="Orders"
              onClick={closeSidebar}
            />
            <NavItem
              icon={User02Icon}
              label="Customers"
              onClick={closeSidebar}
            />
          </ul>

          <p className="mt-6 mb-2 px-3 text-xs font-bold uppercase tracking-wider text-slate-500">
            Management
          </p>
          <ul className="space-y-1">
            <NavItem
              icon={Chart01Icon}
              label="Analytics"
              onClick={closeSidebar}
            />
            <NavItem
              icon={Settings01Icon}
              label="Settings"
              onClick={closeSidebar}
            />
          </ul>
        </nav>

        <div className="border-t border-[#2b3b4d] p-4">
          <div className="flex items-center gap-3 rounded-lg bg-[#1a2632] p-3">
            <div className="h-10 w-10 rounded-full overflow-hidden bg-slate-700">
              <HugeiconsIcon icon={User02Icon} className="p-2 w-full h-full" />
            </div>
            <div className="overflow-hidden">
              <p className="truncate text-sm font-bold">{userName}</p>
              <p className="truncate text-xs text-slate-400">Seller Account</p>
            </div>
          </div>
        </div>
      </aside>

      <main className="flex-1 flex flex-col overflow-hidden">
        <header className="flex h-16 items-center justify-between border-b border-[#2b3b4d] bg-[#101922]/80 px-4 md:px-8 backdrop-blur-md">
          <div className="flex items-center gap-4">
            <button
              onClick={() => setIsSidebarOpen(true)}
              className="lg:hidden p-2 text-slate-400 hover:text-white"
            >
              <HugeiconsIcon icon={Menu01Icon} size={24} />
            </button>
            <h2 className="text-xl font-bold tracking-tight">Fleet Manager</h2>
          </div>

          <div className="flex items-center gap-4">
            <div className="relative">
              <HugeiconsIcon
                icon={Search01Icon}
                size={18}
                className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
              />
              <input
                type="text"
                placeholder="Search inventory..."
                className="h-10 w-48 rounded-lg bg-[#1a2632] pl-10 pr-4 text-sm placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-[#258cf4]/50 md:block hidden"
              />
            </div>
            <button 
              onClick={() => router.push("/")}
              className="rounded-lg border border-[#2b3b4d] px-4 py-2 text-sm hover:bg-[#1a2632]"
            >
              View Store
            </button>
            <button className="relative p-2 text-slate-400 hover:text-white">
              <HugeiconsIcon icon={Notification01Icon} size={22} />
              <span className="absolute top-1 right-1 h-2 w-2 rounded-full bg-[#258cf4] ring-2 ring-[#101922]" />
            </button>
          </div>
        </header>

        <div className="flex-1 overflow-y-auto p-4 md:p-8">
          <div className="mx-auto max-w-7xl space-y-8">
            <section className="rounded-xl border border-[#2b3b4d] bg-[#1a2632]/50 p-6 backdrop-blur-sm">
              <div className="mb-6">
                <h3 className="text-lg font-semibold">Add New Configuration</h3>
                <p className="text-sm text-slate-400">
                  Expand the global Tesla fleet.
                </p>
              </div>

              <form
                onSubmit={handleAddVehicle}
                className="grid grid-cols-1 gap-8 lg:grid-cols-3"
              >
                <div className="flex flex-col items-center justify-center">
                  <label className="relative flex h-64 w-full cursor-pointer flex-col items-center justify-center rounded-xl border-2 border-dashed border-slate-600 bg-[#101922]/50 hover:border-[#258cf4] transition-all">
                    {imagePreview ? (
                      <img
                        src={imagePreview}
                        alt="Preview"
                        className="absolute inset-0 h-full w-full object-cover rounded-xl"
                      />
                    ) : (
                      <>
                        <HugeiconsIcon
                          icon={CloudUploadIcon}
                          size={48}
                          color="#258cf4"
                          className="mb-4"
                        />
                        <p className="text-center text-sm font-medium">
                          Drag & Drop or Click
                        </p>
                        <p className="mt-1 text-center text-xs text-slate-500">
                          PNG, JPG (Max 5MB)
                        </p>
                      </>
                    )}
                    <input
                      type="file"
                      accept="image/*"
                      className="absolute inset-0 opacity-0 cursor-pointer"
                      onChange={handleImageChange}
                    />
                  </label>
                </div>

                <div className="lg:col-span-2 grid grid-cols-1 md:grid-cols-2 gap-5">
                  <InputGroup
                    label="Model Name"
                    value={model}
                    onChange={setModel}
                    placeholder="e.g. Model S Plaid"
                  />
                  <InputGroup
                    label="Base Price ($)"
                    value={price}
                    onChange={setPrice}
                    placeholder="89,990"
                  />
                  <InputGroup
                    label="Range (EPA est.)"
                    value={range}
                    onChange={setRange}
                    placeholder="396 mi"
                    icon={BatteryChargingIcon}
                  />
                  <InputGroup
                    label="Car Condition"
                    value={carCondition}
                    onChange={setCarCondition}
                    placeholder="e.g. New, Used"
                  />
                  <InputGroup
                    label="Peak Power"
                    value={power}
                    onChange={setPower}
                    placeholder="1,020 hp"
                    icon={ZapIcon}
                  />
                  
                  {/* Error Message and Submit Button */}
                  <div className="md:col-span-2 flex flex-col items-end mt-4">
                    {errorMessage && (
                      <p className="mb-2 text-sm text-red-500 self-start">
                        {errorMessage}
                      </p>
                    )}
                    <button
                      type="submit"
                      disabled={isLoading}
                      className={`flex items-center gap-2 rounded-lg bg-[#258cf4] px-8 py-3 font-bold hover:bg-blue-600 active:scale-95 transition-all ${isLoading ? "opacity-50 cursor-not-allowed" : ""}`}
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
                            <p className="text-sm mt-1">Add your first vehicle using the form above.</p>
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
                                      (e.target as HTMLImageElement).src = "https://images.unsplash.com/photo-1544636331-e26879cd4d9b?auto=format&fit=crop&q=80&w=300";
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