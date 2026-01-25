"use client";

import { useState, useEffect } from "react";
import { HugeiconsIcon } from "@hugeicons/react";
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

// Types
type Vehicle = {
  id: number;
  model: string;
  price: string;
  range: string;
  power: string;
  imagePreview: string | null;
  status: "In Stock" | "Sold" | "Backorder";
};

export default function TeslaAdminDashboard() {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [vehicles, setVehicles] = useState<Vehicle[]>([]);

  // Form states
  const [model, setModel] = useState("");
  const [price, setPrice] = useState("");
  const [range, setRange] = useState("");
  const [power, setPower] = useState("");
  const [imageFile, setImageFile] = useState<File | null>(null);
  const [imagePreview, setImagePreview] = useState<string | null>(null);

  // Load mock data on mount (simulate fetch from DB)
  useEffect(() => {
    const mockVehicles: Vehicle[] = [
      {
        id: 1,
        model: "Model S Plaid",
        price: "$89,990",
        range: "396 mi",
        power: "1,020 hp",
        imagePreview:
          "https://lh3.googleusercontent.com/aida-public/AB6AXuBjuoHkBS1dYv1BmLls8yH677zAouMkm_QXu5gvu-zHh0gdJfzGnHV3ndDv9p4sAR_K6ZsSRyabSBrM4rrgpP2xc1ZE6GSR8IBCLSrHyICnjfR9g_R376N5Mfmdo0W1rpsDH8cFpc2tty1ZBJ2SuOzKZuCLtsDjkRvJj37utJGGqUN4KdvaDb9fOBCS5qrGLMmsECS2sBS50uUWnAGkCR526PpmjVfcasZzLkOkO_wWjrgLkxM7I4zrZtA8o520w8yMQG2wStl53_Wi",
        status: "In Stock",
      },
      {
        id: 2,
        model: "Model 3 Performance",
        price: "$53,240",
        range: "315 mi",
        power: "450 hp",
        imagePreview:
          "https://lh3.googleusercontent.com/aida-public/AB6AXuDdreNLA_h-n_fPZbg9yENMzGZmRRPyEuuCLAYqejTTgTzPGs-RPbulu6f6AbO9ETwztnBP5Z7wZ7wb1VjtuIIPZKKfyi0-feJFDxAfOVNHeihd7tMZ5hU6V4HHgdD_PBIg34A4deZeCSCVGJ_ckGrAYD9JSMSXLhgHoTz168jlhEK7_7Y_IxQYhQblAqWlx_5a4bBXSRSTU48Qc9FlB8P-SB06rDbsiil-GfgdP8PeIu8yp3Mi8FLtxTI9RzyVPfDSu0MT0PNfrCXf",
        status: "Sold",
      },
      {
        id: 3,
        model: "Model Y Long Range",
        price: "$48,490",
        range: "330 mi",
        power: "384 hp",
        imagePreview:
          "https://lh3.googleusercontent.com/aida-public/AB6AXuDpb4oyLank_czwTlcRjjcRL-fqyMNGo3WNluUKVFnKumk2F1yVnHFsXa3CQTkv9lamtm-X9bRR4fMu07jrliBYtNoCoX4C28RgwFiV7CFxUH4Sj1IgIzwA_f-fEGuXIzuFBrMGm4li22UYkqRSQ5J5WtFJ-Tu_BpH5EriyYpOQyQA3GVjI0U5FPZjHS_M8jPNMGYy6YBQgPPRntDPRs6W69lcFbsiEm6DdMy5XxzYPRgV0Y6LcNdK_uwGIMLJ3FNyJ8P9wBOar-wSN",
        status: "In Stock",
      },
      {
        id: 4,
        model: "Model X Plaid",
        price: "$94,990",
        range: "333 mi",
        power: "1,020 hp",
        imagePreview:
          "https://lh3.googleusercontent.com/aida-public/AB6AXuAGuU5wNltJb6Tb4wE9-f2SOl2MKDyBO1OgW8i3g8FfKWhyeU9U5JA0b2u7k1AUxJ1usGYRMRaY2JH3bQ9Pnbrwr-3AqwcTIWZv5go7cN_2g8V_8At96JfWu6-7ijZVww-kbBtCBAsY6fpnhYo41RKMT8lyLE6RfwZ7kJEq6ocGnZIe6RJqnD0X2Tl0zSqbXX-SZk1ZZhpTxTQ9LHkqBbl6WyDV5FW49xtgzgm2mzs2DuAESHzk_oZE2jxtq2iBj1kx9C9AMHFjDHPc",
        status: "In Stock",
      },
    ];
    setVehicles(mockVehicles);
  }, []);

  // Handle image upload & preview
  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setImageFile(file);
      const reader = new FileReader();
      reader.onloadend = () => {
        setImagePreview(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  // Handle form submit (add vehicle)
  const handleAddVehicle = (e: React.FormEvent) => {
    e.preventDefault();

    if (!model || !price || !range || !power) {
      alert("Please fill all fields");
      return;
    }

    const newVehicle: Vehicle = {
      id: vehicles.length + 1,
      model,
      price,
      range,
      power,
      imagePreview,
      status: "In Stock",
    };

    setVehicles([...vehicles, newVehicle]);

    // Reset form
    setModel("");
    setPrice("");
    setRange("");
    setPower("");
    setImageFile(null);
    setImagePreview(null);
  };

  const closeSidebar = () => setIsSidebarOpen(false);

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
        {/* Logo */}
        <div className="flex h-16 items-center gap-3 border-b border-[#2b3b4d] px-6">
          <HugeiconsIcon icon={Car01Icon} size={32} color="#258cf4" />
          <h1 className="text-lg font-bold tracking-wide">
            TESLA <span className="font-normal text-[#258cf4]">ADMIN</span>
          </h1>
        </div>

        {/* Navigation */}
        <nav className="flex-1 overflow-y-auto p-4">
          <p className="mb-2 px-3 text-xs font-bold uppercase tracking-wider text-slate-500">
            Main Menu
          </p>
          <ul className="space-y-1">
            <NavItem icon={DashboardSpeed01Icon} label="Overview" onClick={closeSidebar} />
            <NavItem icon={Car01Icon} label="Inventory" active onClick={closeSidebar} />
            <NavItem icon={ShoppingBag01Icon} label="Orders" onClick={closeSidebar} />
            <NavItem icon={User02Icon} label="Customers" onClick={closeSidebar} />
          </ul>

          <p className="mt-6 mb-2 px-3 text-xs font-bold uppercase tracking-wider text-slate-500">
            Management
          </p>
          <ul className="space-y-1">
            <NavItem icon={Chart01Icon} label="Analytics" onClick={closeSidebar} />
            <NavItem icon={Settings01Icon} label="Settings" onClick={closeSidebar} />
          </ul>
        </nav>

        {/* User Profile */}
        <div className="border-t border-[#2b3b4d] p-4">
          <div className="flex items-center gap-3 rounded-lg bg-[#1a2632] p-3">
            <div className="h-10 w-10 rounded-full overflow-hidden">
              <img
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuBWyhfOB4IXrr_CW-NO1APlrN2cWrim1D1wWlTrGIFRUM5gpCN86feQjfPfrWNHQjBWHr5ZRcIuih1ZHyhw3hirR2SmrQzeJYwveMRQCsiZdkGcbWJ4r0L5ZhNKXRJcwGGcXN-IqhLIE9kk9U0p0liiXYY73NijVvtQEGKkXBBxJpUWuUg0I2E3PdFjDtbpCcCfgzSXHLqB1HBS2hT2LqZJTlEtL03k5K_whBcKYYoPLgxKV8RSaWaoJkDhhKKIBR59Tl8kqM5odE3a"
                alt="Elon M."
                className="h-full w-full object-cover"
              />
            </div>
            <div className="overflow-hidden">
              <p className="truncate text-sm font-bold">Elon M.</p>
              <p className="truncate text-xs text-slate-400">Super Admin</p>
            </div>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col overflow-hidden">
        {/* Header */}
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
            <button className="relative p-2 text-slate-400 hover:text-white">
              <HugeiconsIcon icon={Notification01Icon} size={22} />
              <span className="absolute top-1 right-1 h-2 w-2 rounded-full bg-[#258cf4] ring-2 ring-[#101922]" />
            </button>
          </div>
        </header>

        {/* Content */}
        <div className="flex-1 overflow-y-auto p-4 md:p-8">
          <div className="mx-auto max-w-7xl space-y-8">
            {/* Add Vehicle Form */}
            <section className="rounded-xl border border-[#2b3b4d] bg-[#1a2632]/50 p-6 backdrop-blur-sm">
              <div className="mb-6">
                <h3 className="text-lg font-semibold">Add New Configuration</h3>
                <p className="text-sm text-slate-400">Expand the global Tesla fleet.</p>
              </div>

              <form onSubmit={handleAddVehicle} className="grid grid-cols-1 gap-8 lg:grid-cols-3">
                {/* Image Upload */}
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
                        <HugeiconsIcon icon={CloudUploadIcon} size={48} color="#258cf4" className="mb-4" />
                        <p className="text-center text-sm font-medium">Drag & Drop or Click</p>
                        <p className="mt-1 text-center text-xs text-slate-500">PNG, JPG (Max 5MB)</p>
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

                {/* Inputs */}
                <div className="lg:col-span-2 grid grid-cols-1 md:grid-cols-2 gap-5">
                  <InputGroup label="Model Name" value={model} onChange={setModel} placeholder="e.g. Model S Plaid" />
                  <InputGroup label="Base Price ($)" value={price} onChange={setPrice} placeholder="89,990" />
                  <InputGroup label="Range (EPA est.)" value={range} onChange={setRange} placeholder="396 mi" icon={BatteryChargingIcon} />
                  <InputGroup label="Peak Power" value={power} onChange={setPower} placeholder="1,020 hp" icon={ZapIcon} />

                  <div className="md:col-span-2 flex justify-end mt-4">
                    <button
                      type="submit"
                      className="flex items-center gap-2 rounded-lg bg-[#258cf4] px-8 py-3 font-bold hover:bg-blue-600 active:scale-95 transition-all"
                    >
                      <HugeiconsIcon icon={AddCircleIcon} size={18} />
                      Add to Fleet
                    </button>
                  </div>
                </div>
              </form>
            </section>

            {/* Inventory Table */}
            <section className="rounded-xl border border-[#2b3b4d] bg-[#1a2632] overflow-hidden">
              <div className="flex items-center justify-between border-b border-[#2b3b4d] px-6 py-4">
                <h3 className="text-lg font-semibold">Current Fleet ({vehicles.length})</h3>
                <div className="flex gap-2">
                  <button className="p-2 text-slate-400 hover:text-white">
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
                      <th className="px-6 py-4 text-right">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#2b3b4d]/50">
                    {vehicles.map((vehicle) => (
                      <tr key={vehicle.id} className="group hover:bg-[#101922]/50 transition-colors">
                        <td className="px-6 py-4">
                          <div className="flex items-center gap-4">
                            {vehicle.imagePreview ? (
                              <div className="h-12 w-20 rounded-md overflow-hidden border border-[#2b3b4d]">
                                <img
                                  src={vehicle.imagePreview}
                                  alt={vehicle.model}
                                  className="h-full w-full object-cover"
                                />
                              </div>
                            ) : (
                              <div className="h-12 w-20 rounded-md bg-gray-700 border border-[#2b3b4d] flex items-center justify-center">
                                <HugeiconsIcon icon={Car01Icon} size={24} />
                              </div>
                            )}
                            <div>
                              <div className="font-medium text-white">{vehicle.model}</div>
                            </div>
                          </div>
                        </td>
                        <td className="px-6 py-4 text-xs">
                          <div className="space-y-1">
                            <span className="flex items-center gap-1">
                              <HugeiconsIcon icon={BatteryChargingIcon} size={14} />
                              {vehicle.range}
                            </span>
                            <br />
                            <span className="flex items-center gap-1">
                              <HugeiconsIcon icon={ZapIcon} size={14} />
                              {vehicle.power}
                            </span>
                          </div>
                        </td>
                        <td className="px-6 py-4 font-medium text-white">{vehicle.price}</td>
                        <td className="px-6 py-4">
                          <span
                            className={`inline-flex items-center rounded-full px-3 py-1 text-xs font-bold ${
                              vehicle.status === "In Stock"
                                ? "bg-emerald-500/10 text-emerald-500 border border-emerald-500/20"
                                : vehicle.status === "Sold"
                                ? "bg-red-500/10 text-red-500 border border-red-500/20"
                                : "bg-orange-500/10 text-orange-500 border border-orange-500/20"
                            }`}
                          >
                            {vehicle.status}
                          </span>
                        </td>
                        <td className="px-6 py-4 text-right">
                          <div className="flex justify-end gap-3 opacity-0 group-hover:opacity-100 transition-opacity">
                            <button className="text-slate-400 hover:text-white">
                              <HugeiconsIcon icon={Edit01Icon} size={18} />
                            </button>
                            <button
                              onClick={() => setVehicles(vehicles.filter((v) => v.id !== vehicle.id))}
                              className="text-slate-400 hover:text-red-500"
                            >
                              <HugeiconsIcon icon={Delete01Icon} size={18} />
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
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

/* Sub-components */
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
      <a
        href="#"
        onClick={onClick}
        className={`flex items-center gap-3 rounded-lg px-3 py-2.5 transition-colors ${
          active
            ? "bg-[#1a2632] text-white"
            : "text-slate-400 hover:bg-[#1a2632] hover:text-white"
        }`}
      >
        <HugeiconsIcon icon={Icon} size={20} color={active ? "#258cf4" : "currentColor"} />
        <span className="font-medium">{label}</span>
      </a>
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
      <label className="text-xs font-medium uppercase tracking-wide text-slate-400">{label}</label>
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