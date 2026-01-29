"use client";

import { useState, useEffect, useMemo } from "react";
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
  Money01Icon,
  Calendar01Icon,
  CheckmarkCircle01Icon,
  Cancel01Icon,
  TruckDeliveryIcon,
} from "@hugeicons/core-free-icons";
import db from "../../lib/coco";

// Updated Vehicle type to match database structure
type Vehicle = {
  $id?: string;
  id: string;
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

type Order = {
  id: string;
  customerName: string;
  vehicleModel: string;
  amount: string;
  status: "Pending" | "Confirmed" | "Delivered" | "Cancelled";
  date: string;
};

type Customer = {
  id: string;
  name: string;
  email: string;
  totalOrders: number;
  totalSpent: string;
  joinDate: string;
};

type ActivePage = "overview" | "inventory" | "orders" | "customers" | "analytics" | "settings";

export default function TeslaAdminDashboard() {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [vehicles, setVehicles] = useState<Vehicle[]>([]);
  const [activePage, setActivePage] = useState<ActivePage>("inventory");
  const [searchQuery, setSearchQuery] = useState("");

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
  const [isLoading, setIsLoading] = useState(false);
  const router = useRouter();

  // Mock data for demonstration
  const [orders] = useState<Order[]>([
    { id: "1", customerName: "John Smith", vehicleModel: "Model S Plaid", amount: "89,990", status: "Confirmed", date: "2026-01-25" },
    { id: "2", customerName: "Sarah Johnson", vehicleModel: "Model 3", amount: "45,990", status: "Pending", date: "2026-01-26" },
    { id: "3", customerName: "Mike Williams", vehicleModel: "Model X", amount: "99,990", status: "Delivered", date: "2026-01-20" },
    { id: "4", customerName: "Emily Davis", vehicleModel: "Model Y", amount: "54,990", status: "Confirmed", date: "2026-01-24" },
  ]);

  const [customers] = useState<Customer[]>([
    { id: "1", name: "John Smith", email: "john.smith@email.com", totalOrders: 2, totalSpent: "134,980", joinDate: "2025-11-15" },
    { id: "2", name: "Sarah Johnson", email: "sarah.j@email.com", totalOrders: 1, totalSpent: "45,990", joinDate: "2026-01-10" },
    { id: "3", name: "Mike Williams", email: "mike.w@email.com", totalOrders: 3, totalSpent: "224,970", joinDate: "2025-09-20" },
    { id: "4", name: "Emily Davis", email: "emily.d@email.com", totalOrders: 1, totalSpent: "54,990", joinDate: "2026-01-05" },
  ]);

  // Filtered vehicles based on search query
  const filteredVehicles = useMemo(() => {
    if (!searchQuery.trim()) return vehicles;

    const query = searchQuery.toLowerCase();
    return vehicles.filter((vehicle) => {
      return (
        vehicle.model.toLowerCase().includes(query) ||
        vehicle.price.toLowerCase().includes(query) ||
        vehicle.range.toLowerCase().includes(query) ||
        vehicle.power.toLowerCase().includes(query) ||
        vehicle.carCondition.toLowerCase().includes(query) ||
        vehicle.status.toLowerCase().includes(query)
      );
    });
  }, [vehicles, searchQuery]);

  // Check authorization and load data
  useEffect(() => {
    const checkAuthAndLoadData = async () => {
      try {
        const user = await db.auth.getCurrentUser();
        console.log("Current user:", user);

        if (!user) {
          router.push("/auth/login");
          return;
        }

        if (user.data.role !== "sell") {
          if (user.data.role === "buy") {
            router.push("/user");
          } else {
            router.push("/");
          }
          return;
        }

        setUserName(
          `${user?.data.firstName || ""} ${user?.data.lastName || ""}`.trim() ||
            "Admin User",
        );

        await fetchUserProducts();
      } catch (error) {
        console.error("Auth/Data load error:", error);
      } finally {
        setLoading(false);
      }
    };

    checkAuthAndLoadData();
  }, [router]);

  const fetchUserProducts = async () => {
    try {
      const user = db.auth.user;
      if (!user) return;

      setLoading(true);
      const response = await db.listDocuments("products", {
        filters: { userId: user.id },
      });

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
      if (file.size > 5 * 1024 * 1024) {
        setErrorMessage("Image size must be less than 5MB");
        return;
      }

      setImageFile(file);
      const reader = new FileReader();
      reader.onloadend = () => {
        setImagePreview(reader.result as string);
        setErrorMessage("");
      };
      reader.readAsDataURL(file);
    }
  };

  const handleAddVehicle = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage("");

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

      const newProduct = await db.createDocument("products", {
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

      setModel("");
      setPrice("");
      setRange("");
      setPower("");
      setCarCondition("");
      setInStock(true);
      setImageFile(null);
      setImagePreview(null);

      const fileInput = document.querySelector(
        'input[type="file"]',
      ) as HTMLInputElement;
      if (fileInput) fileInput.value = "";
    } catch (error: any) {
      console.error("Error adding product:", error);
      setErrorMessage(
        error.message || "Failed to add product. Please try again.",
      );
    } finally {
      setIsLoading(false);
    }
  };

  const handleToggleStock = async (id: string, currentStatus: boolean) => {
    try {
      await db.updateDocument("products", id, {
        inStock: !currentStatus,
      });

      setVehicles((prev) =>
        prev.map((v) => (v.id === id ? { ...v, inStock: !currentStatus } : v)),
      );
    } catch (error) {
      console.error("Error toggling stock status:", error);
      setErrorMessage("Failed to update stock status");
    }
  };

  const handleDeleteVehicle = async (id: string) => {
    if (!confirm("Are you sure you want to delete this vehicle?")) return;

    try {
      await db.deleteDocument("products", id);
      setVehicles((prev) => prev.filter((v) => v.id !== id));
    } catch (error) {
      console.error("Error deleting vehicle:", error);
      setErrorMessage("Failed to delete vehicle");
    }
  };

  const closeSidebar = () => setIsSidebarOpen(false);

  const handlePageChange = (page: ActivePage) => {
    setActivePage(page);
    closeSidebar();
  };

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
              active={activePage === "overview"}
              onClick={() => handlePageChange("overview")}
            />
            <NavItem
              icon={Car01Icon}
              label="Inventory"
              active={activePage === "inventory"}
              onClick={() => handlePageChange("inventory")}
            />
            <NavItem
              icon={ShoppingBag01Icon}
              label="Orders"
              active={activePage === "orders"}
              onClick={() => handlePageChange("orders")}
            />
            <NavItem
              icon={User02Icon}
              label="Customers"
              active={activePage === "customers"}
              onClick={() => handlePageChange("customers")}
            />
          </ul>

          <p className="mt-6 mb-2 px-3 text-xs font-bold uppercase tracking-wider text-slate-500">
            Management
          </p>
          <ul className="space-y-1">
            <NavItem
              icon={Chart01Icon}
              label="Analytics"
              active={activePage === "analytics"}
              onClick={() => handlePageChange("analytics")}
            />
            <NavItem
              icon={Settings01Icon}
              label="Settings"
              active={activePage === "settings"}
              onClick={() => handlePageChange("settings")}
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
            <h2 className="text-xl font-bold tracking-tight">
              {activePage === "overview" && "Dashboard Overview"}
              {activePage === "inventory" && "Fleet Manager"}
              {activePage === "orders" && "Order Management"}
              {activePage === "customers" && "Customer Directory"}
              {activePage === "analytics" && "Analytics & Insights"}
              {activePage === "settings" && "System Settings"}
            </h2>
          </div>

          <div className="flex items-center gap-4">
            {activePage === "inventory" && (
              <div className="relative">
                <HugeiconsIcon
                  icon={Search01Icon}
                  size={18}
                  className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
                />
                <input
                  type="text"
                  placeholder="Search inventory..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="h-10 w-48 md:w-64 rounded-lg bg-[#1a2632] pl-10 pr-4 text-sm placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-[#258cf4]/50"
                />
              </div>
            )}
            <button
              onClick={() => router.push("/")}
              className="rounded-lg border border-[#2b3b4d] px-4 py-2 text-sm hover:bg-[#1a2632] hidden sm:block"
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
          <div className="mx-auto max-w-7xl">
            {/* Overview Page */}
            {activePage === "overview" && (
              <OverviewPage vehicles={vehicles} orders={orders} customers={customers} />
            )}

            {/* Inventory Page */}
            {activePage === "inventory" && (
              <InventoryPage
                vehicles={filteredVehicles}
                model={model}
                setModel={setModel}
                price={price}
                setPrice={setPrice}
                range={range}
                setRange={setRange}
                power={power}
                setPower={setPower}
                carCondition={carCondition}
                setCarCondition={setCarCondition}
                inStock={inStock}
                setInStock={setInStock}
                imagePreview={imagePreview}
                handleImageChange={handleImageChange}
                handleAddVehicle={handleAddVehicle}
                isLoading={isLoading}
                errorMessage={errorMessage}
                handleDeleteVehicle={handleDeleteVehicle}
                fetchUserProducts={fetchUserProducts}
                searchQuery={searchQuery}
              />
            )}

            {/* Orders Page */}
            {activePage === "orders" && <OrdersPage orders={orders} />}

            {/* Customers Page */}
            {activePage === "customers" && <CustomersPage customers={customers} />}

            {/* Analytics Page */}
            {activePage === "analytics" && (
              <AnalyticsPage vehicles={vehicles} orders={orders} />
            )}

            {/* Settings Page */}
            {activePage === "settings" && <SettingsPage userName={userName} />}
          </div>
        </div>
      </main>
    </div>
  );
}

// Overview Page Component
function OverviewPage({
  vehicles,
  orders,
  customers,
}: {
  vehicles: Vehicle[];
  orders: Order[];
  customers: Customer[];
}) {
  const totalRevenue = orders
    .filter((o) => o.status === "Delivered")
    .reduce((sum, o) => sum + parseFloat(o.amount.replace(/,/g, "")), 0);
  
  const pendingOrders = orders.filter((o) => o.status === "Pending").length;
  const inStockVehicles = vehicles.filter((v) => v.inStock).length;

  return (
    <div className="space-y-6">
      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard
          title="Total Revenue"
          value={`$${totalRevenue.toLocaleString()}`}
          icon={Money01Icon}
          color="emerald"
          trend="+12.5%"
        />
        <StatCard
          title="Pending Orders"
          value={pendingOrders.toString()}
          icon={ShoppingBag01Icon}
          color="blue"
          trend="+3"
        />
        <StatCard
          title="In Stock"
          value={inStockVehicles.toString()}
          icon={Car01Icon}
          color="purple"
          trend={`/${vehicles.length}`}
        />
        <StatCard
          title="Total Customers"
          value={customers.length.toString()}
          icon={User02Icon}
          color="orange"
          trend="+8.2%"
        />
      </div>

      {/* Recent Activity */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="rounded-xl border border-[#2b3b4d] bg-[#1a2632] p-6">
          <h3 className="text-lg font-semibold mb-4">Recent Orders</h3>
          <div className="space-y-3">
            {orders.slice(0, 4).map((order) => (
              <div
                key={order.id}
                className="flex items-center justify-between p-3 rounded-lg bg-[#101922]/50 hover:bg-[#101922] transition-colors"
              >
                <div>
                  <p className="font-medium">{order.customerName}</p>
                  <p className="text-sm text-slate-400">{order.vehicleModel}</p>
                </div>
                <div className="text-right">
                  <p className="font-semibold text-emerald-400">${order.amount}</p>
                  <p className="text-xs text-slate-500">{order.date}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="rounded-xl border border-[#2b3b4d] bg-[#1a2632] p-6">
          <h3 className="text-lg font-semibold mb-4">Inventory Status</h3>
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <span className="text-slate-400">Total Vehicles</span>
              <span className="text-2xl font-bold">{vehicles.length}</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-slate-400">In Stock</span>
              <span className="text-2xl font-bold text-emerald-400">{inStockVehicles}</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-slate-400">Out of Stock</span>
              <span className="text-2xl font-bold text-red-400">
                {vehicles.length - inStockVehicles}
              </span>
            </div>
            <div className="h-2 bg-[#101922] rounded-full overflow-hidden mt-4">
              <div
                className="h-full bg-emerald-500"
                style={{ width: `${(inStockVehicles / vehicles.length) * 100}%` }}
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

// Inventory Page Component (existing functionality)
function InventoryPage({
  vehicles,
  model,
  setModel,
  price,
  setPrice,
  range,
  setRange,
  power,
  setPower,
  carCondition,
  setCarCondition,
  inStock,
  setInStock,
  imagePreview,
  handleImageChange,
  handleAddVehicle,
  isLoading,
  errorMessage,
  handleDeleteVehicle,
  fetchUserProducts,
  searchQuery,
}: any) {
  return (
    <div className="space-y-8">
      <section className="rounded-xl border border-[#2b3b4d] bg-[#1a2632]/50 p-6 backdrop-blur-sm">
        <div className="mb-6">
          <h3 className="text-lg font-semibold">Add New Products</h3>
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

            <div className="space-y-2">
              <label className="text-xs font-medium uppercase tracking-wide text-slate-400">
                Availability
              </label>
              <div className="flex items-center gap-4 h-[50px]">
                <button
                  type="button"
                  onClick={() => setInStock(!inStock)}
                  className={`relative inline-flex h-8 w-14 items-center rounded-full transition-colors ${
                    inStock ? "bg-emerald-500" : "bg-slate-600"
                  }`}
                >
                  <span
                    className={`inline-block h-6 w-6 transform rounded-full bg-white transition-transform ${
                      inStock ? "translate-x-7" : "translate-x-1"
                    }`}
                  />
                </button>
                <span
                  className={`text-sm font-medium ${inStock ? "text-emerald-400" : "text-slate-400"}`}
                >
                  {inStock ? "In Stock" : "Out of Stock"}
                </span>
              </div>
            </div>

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
                    <HugeiconsIcon icon={AddCircleIcon} size={18} /> Add to Fleet
                  </>
                )}
              </button>
            </div>
          </div>
        </form>
      </section>

      <section className="rounded-xl border border-[#2b3b4d] bg-[#1a2632] overflow-hidden">
        <div className="flex items-center justify-between border-b border-[#2b3b4d] px-6 py-4">
          <div>
            <h3 className="text-lg font-semibold">
              Current Fleet ({vehicles.length})
            </h3>
            {searchQuery && (
              <p className="text-sm text-slate-400 mt-1">
                Showing {vehicles.length} result{vehicles.length !== 1 ? 's' : ''} for "{searchQuery}"
              </p>
            )}
          </div>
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
                      <p>
                        {searchQuery
                          ? `No vehicles found matching "${searchQuery}"`
                          : "No vehicles added yet."}
                      </p>
                      <p className="text-sm mt-1">
                        {searchQuery
                          ? "Try adjusting your search query."
                          : "Add your first vehicle using the form above."}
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
  );
}

// Orders Page Component
function OrdersPage({ orders }: { orders: Order[] }) {
  const getStatusColor = (status: string) => {
    switch (status) {
      case "Delivered":
        return "bg-emerald-500/10 text-emerald-500 border-emerald-500/20";
      case "Confirmed":
        return "bg-blue-500/10 text-blue-500 border-blue-500/20";
      case "Pending":
        return "bg-yellow-500/10 text-yellow-500 border-yellow-500/20";
      case "Cancelled":
        return "bg-red-500/10 text-red-500 border-red-500/20";
      default:
        return "bg-slate-500/10 text-slate-500 border-slate-500/20";
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "Delivered":
        return CheckmarkCircle01Icon;
      case "Confirmed":
        return TruckDeliveryIcon;
      case "Pending":
        return Calendar01Icon;
      case "Cancelled":
        return Cancel01Icon;
      default:
        return ShoppingBag01Icon;
    }
  };

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="rounded-lg border border-[#2b3b4d] bg-[#1a2632] p-4">
          <p className="text-sm text-slate-400">Total Orders</p>
          <p className="text-2xl font-bold mt-2">{orders.length}</p>
        </div>
        <div className="rounded-lg border border-[#2b3b4d] bg-[#1a2632] p-4">
          <p className="text-sm text-slate-400">Pending</p>
          <p className="text-2xl font-bold mt-2 text-yellow-400">
            {orders.filter((o) => o.status === "Pending").length}
          </p>
        </div>
        <div className="rounded-lg border border-[#2b3b4d] bg-[#1a2632] p-4">
          <p className="text-sm text-slate-400">Confirmed</p>
          <p className="text-2xl font-bold mt-2 text-blue-400">
            {orders.filter((o) => o.status === "Confirmed").length}
          </p>
        </div>
        <div className="rounded-lg border border-[#2b3b4d] bg-[#1a2632] p-4">
          <p className="text-sm text-slate-400">Delivered</p>
          <p className="text-2xl font-bold mt-2 text-emerald-400">
            {orders.filter((o) => o.status === "Delivered").length}
          </p>
        </div>
      </div>

      <div className="rounded-xl border border-[#2b3b4d] bg-[#1a2632] overflow-hidden">
        <div className="border-b border-[#2b3b4d] px-6 py-4">
          <h3 className="text-lg font-semibold">All Orders</h3>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="bg-[#101922] text-xs uppercase font-semibold text-slate-500">
              <tr>
                <th className="px-6 py-4">Order ID</th>
                <th className="px-6 py-4">Customer</th>
                <th className="px-6 py-4">Vehicle</th>
                <th className="px-6 py-4">Amount</th>
                <th className="px-6 py-4">Date</th>
                <th className="px-6 py-4">Status</th>
                <th className="px-6 py-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#2b3b4d]/50">
              {orders.map((order) => (
                <tr
                  key={order.id}
                  className="hover:bg-[#101922]/50 transition-colors"
                >
                  <td className="px-6 py-4 font-mono text-slate-400">
                    #{order.id.padStart(6, "0")}
                  </td>
                  <td className="px-6 py-4 font-medium">{order.customerName}</td>
                  <td className="px-6 py-4">{order.vehicleModel}</td>
                  <td className="px-6 py-4 font-semibold text-emerald-400">
                    ${order.amount}
                  </td>
                  <td className="px-6 py-4 text-slate-400">{order.date}</td>
                  <td className="px-6 py-4">
                    <span
                      className={`inline-flex items-center gap-2 rounded-full px-3 py-1 text-xs font-bold border ${getStatusColor(order.status)}`}
                    >
                      <HugeiconsIcon icon={getStatusIcon(order.status)} size={14} />
                      {order.status}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-right">
                    <button className="text-slate-400 hover:text-white">
                      <HugeiconsIcon icon={Edit01Icon} size={18} />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

// Customers Page Component
function CustomersPage({ customers }: { customers: Customer[] }) {
  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="rounded-lg border border-[#2b3b4d] bg-[#1a2632] p-4">
          <p className="text-sm text-slate-400">Total Customers</p>
          <p className="text-2xl font-bold mt-2">{customers.length}</p>
        </div>
        <div className="rounded-lg border border-[#2b3b4d] bg-[#1a2632] p-4">
          <p className="text-sm text-slate-400">Active This Month</p>
          <p className="text-2xl font-bold mt-2 text-blue-400">
            {customers.filter((c) => new Date(c.joinDate).getMonth() === new Date().getMonth()).length}
          </p>
        </div>
        <div className="rounded-lg border border-[#2b3b4d] bg-[#1a2632] p-4">
          <p className="text-sm text-slate-400">Total Orders</p>
          <p className="text-2xl font-bold mt-2 text-emerald-400">
            {customers.reduce((sum, c) => sum + c.totalOrders, 0)}
          </p>
        </div>
      </div>

      <div className="rounded-xl border border-[#2b3b4d] bg-[#1a2632] overflow-hidden">
        <div className="border-b border-[#2b3b4d] px-6 py-4">
          <h3 className="text-lg font-semibold">Customer Directory</h3>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="bg-[#101922] text-xs uppercase font-semibold text-slate-500">
              <tr>
                <th className="px-6 py-4">Customer</th>
                <th className="px-6 py-4">Email</th>
                <th className="px-6 py-4">Total Orders</th>
                <th className="px-6 py-4">Total Spent</th>
                <th className="px-6 py-4">Join Date</th>
                <th className="px-6 py-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#2b3b4d]/50">
              {customers.map((customer) => (
                <tr
                  key={customer.id}
                  className="hover:bg-[#101922]/50 transition-colors"
                >
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <div className="h-10 w-10 rounded-full bg-slate-700 flex items-center justify-center">
                        <HugeiconsIcon icon={User02Icon} size={20} />
                      </div>
                      <span className="font-medium">{customer.name}</span>
                    </div>
                  </td>
                  <td className="px-6 py-4 text-slate-400">{customer.email}</td>
                  <td className="px-6 py-4">{customer.totalOrders}</td>
                  <td className="px-6 py-4 font-semibold text-emerald-400">
                    ${customer.totalSpent}
                  </td>
                  <td className="px-6 py-4 text-slate-400">{customer.joinDate}</td>
                  <td className="px-6 py-4 text-right">
                    <button className="text-slate-400 hover:text-white">
                      <HugeiconsIcon icon={Edit01Icon} size={18} />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

// Analytics Page Component
function AnalyticsPage({
  vehicles,
  orders,
}: {
  vehicles: Vehicle[];
  orders: Order[];
}) {
  const totalRevenue = orders
    .filter((o) => o.status === "Delivered")
    .reduce((sum, o) => sum + parseFloat(o.amount.replace(/,/g, "")), 0);

  const avgOrderValue = orders.length > 0 ? totalRevenue / orders.length : 0;

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard
          title="Total Revenue"
          value={`$${totalRevenue.toLocaleString()}`}
          icon={Money01Icon}
          color="emerald"
          trend="+15.3%"
        />
        <StatCard
          title="Avg Order Value"
          value={`$${Math.round(avgOrderValue).toLocaleString()}`}
          icon={Chart01Icon}
          color="blue"
          trend="+8.1%"
        />
        <StatCard
          title="Conversion Rate"
          value="23.4%"
          icon={DashboardSpeed01Icon}
          color="purple"
          trend="+2.3%"
        />
        <StatCard
          title="Fleet Utilization"
          value="87%"
          icon={Car01Icon}
          color="orange"
          trend="+5.2%"
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="rounded-xl border border-[#2b3b4d] bg-[#1a2632] p-6">
          <h3 className="text-lg font-semibold mb-4">Sales by Model</h3>
          <div className="space-y-4">
            {["Model S", "Model 3", "Model X", "Model Y"].map((model, idx) => {
              const percentage = [35, 28, 22, 15][idx];
              return (
                <div key={model}>
                  <div className="flex justify-between mb-2">
                    <span className="text-sm text-slate-400">{model}</span>
                    <span className="text-sm font-semibold">{percentage}%</span>
                  </div>
                  <div className="h-2 bg-[#101922] rounded-full overflow-hidden">
                    <div
                      className="h-full bg-[#258cf4]"
                      style={{ width: `${percentage}%` }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        <div className="rounded-xl border border-[#2b3b4d] bg-[#1a2632] p-6">
          <h3 className="text-lg font-semibold mb-4">Monthly Performance</h3>
          <div className="space-y-4">
            <div className="flex items-center justify-between p-4 rounded-lg bg-[#101922]/50">
              <div>
                <p className="text-sm text-slate-400">Orders Completed</p>
                <p className="text-2xl font-bold mt-1">
                  {orders.filter((o) => o.status === "Delivered").length}
                </p>
              </div>
              <HugeiconsIcon icon={CheckmarkCircle01Icon} size={32} color="#10b981" />
            </div>
            <div className="flex items-center justify-between p-4 rounded-lg bg-[#101922]/50">
              <div>
                <p className="text-sm text-slate-400">Pending Revenue</p>
                <p className="text-2xl font-bold mt-1">
                  $
                  {orders
                    .filter((o) => o.status === "Pending" || o.status === "Confirmed")
                    .reduce((sum, o) => sum + parseFloat(o.amount.replace(/,/g, "")), 0)
                    .toLocaleString()}
                </p>
              </div>
              <HugeiconsIcon icon={Money01Icon} size={32} color="#eab308" />
            </div>
          </div>
        </div>
      </div>

      <div className="rounded-xl border border-[#2b3b4d] bg-[#1a2632] p-6">
        <h3 className="text-lg font-semibold mb-4">Inventory Insights</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="p-4 rounded-lg bg-[#101922]/50">
            <p className="text-sm text-slate-400 mb-2">Most Popular</p>
            <p className="text-xl font-bold">Model 3</p>
            <p className="text-xs text-emerald-400 mt-1">45 sales this month</p>
          </div>
          <div className="p-4 rounded-lg bg-[#101922]/50">
            <p className="text-sm text-slate-400 mb-2">Highest Revenue</p>
            <p className="text-xl font-bold">Model S Plaid</p>
            <p className="text-xs text-emerald-400 mt-1">$1.2M total</p>
          </div>
          <div className="p-4 rounded-lg bg-[#101922]/50">
            <p className="text-sm text-slate-400 mb-2">Stock Alert</p>
            <p className="text-xl font-bold">Model X</p>
            <p className="text-xs text-yellow-400 mt-1">Only 3 units left</p>
          </div>
        </div>
      </div>
    </div>
  );
}

// Settings Page Component
function SettingsPage({ userName }: { userName: string }) {
  return (
    <div className="space-y-6">
      <div className="rounded-xl border border-[#2b3b4d] bg-[#1a2632] p-6">
        <h3 className="text-lg font-semibold mb-6">Account Settings</h3>
        <div className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <InputGroup label="Full Name" value={userName} onChange={() => {}} placeholder="Your name" />
            <InputGroup label="Email Address" value="seller@tesla.com" onChange={() => {}} placeholder="email@example.com" />
            <InputGroup label="Phone Number" value="+1 (555) 123-4567" onChange={() => {}} placeholder="+1 (555) 000-0000" />
            <InputGroup label="Business Name" value="Tesla Sales Inc." onChange={() => {}} placeholder="Your business" />
          </div>
        </div>
      </div>

      <div className="rounded-xl border border-[#2b3b4d] bg-[#1a2632] p-6">
        <h3 className="text-lg font-semibold mb-6">Notification Preferences</h3>
        <div className="space-y-4">
          <SettingToggle label="Email notifications for new orders" enabled={true} />
          <SettingToggle label="SMS alerts for urgent matters" enabled={false} />
          <SettingToggle label="Weekly performance reports" enabled={true} />
          <SettingToggle label="Customer inquiry notifications" enabled={true} />
        </div>
      </div>

      <div className="rounded-xl border border-[#2b3b4d] bg-[#1a2632] p-6">
        <h3 className="text-lg font-semibold mb-4 text-red-400">Danger Zone</h3>
        <div className="space-y-3">
          <button className="w-full md:w-auto px-6 py-3 rounded-lg border border-red-500/20 bg-red-500/10 text-red-400 hover:bg-red-500/20 transition-colors">
            Reset All Settings
          </button>
          <button className="w-full md:w-auto px-6 py-3 rounded-lg border border-red-500/20 bg-red-500/10 text-red-400 hover:bg-red-500/20 transition-colors ml-0 md:ml-3">
            Delete Account
          </button>
        </div>
      </div>
    </div>
  );
}

// Helper Components
function StatCard({
  title,
  value,
  icon: Icon,
  color,
  trend,
}: {
  title: string;
  value: string;
  icon: any;
  color: string;
  trend: string;
}) {
  const colorClasses = {
    emerald: "bg-emerald-500/10 text-emerald-500",
    blue: "bg-blue-500/10 text-blue-500",
    purple: "bg-purple-500/10 text-purple-500",
    orange: "bg-orange-500/10 text-orange-500",
  };

  return (
    <div className="rounded-xl border border-[#2b3b4d] bg-[#1a2632] p-6">
      <div className="flex items-center justify-between mb-4">
        <p className="text-sm text-slate-400">{title}</p>
        <div className={`p-2 rounded-lg ${colorClasses[color as keyof typeof colorClasses]}`}>
          <HugeiconsIcon icon={Icon} size={20} />
        </div>
      </div>
      <p className="text-2xl font-bold">{value}</p>
      <p className="text-xs text-emerald-400 mt-2">{trend} from last month</p>
    </div>
  );
}

function SettingToggle({ label, enabled }: { label: string; enabled: boolean }) {
  const [isEnabled, setIsEnabled] = useState(enabled);

  return (
    <div className="flex items-center justify-between p-4 rounded-lg bg-[#101922]/50">
      <span className="text-sm">{label}</span>
      <button
        onClick={() => setIsEnabled(!isEnabled)}
        className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
          isEnabled ? "bg-[#258cf4]" : "bg-slate-600"
        }`}
      >
        <span
          className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
            isEnabled ? "translate-x-6" : "translate-x-1"
          }`}
        />
      </button>
    </div>
  );
}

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