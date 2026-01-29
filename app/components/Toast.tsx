"use client";

import { useEffect, useState } from "react";

type Toast = {
  id: number;
  message: string;
  type: "success" | "error" | "info";
};

let toastCounter = 0;
const toastListeners: ((toast: Toast) => void)[] = [];

export function showToast(message: string, type: "success" | "error" | "info" = "success") {
  const toast: Toast = {
    id: toastCounter++,
    message,
    type,
  };
  
  toastListeners.forEach((listener) => listener(toast));
}

export default function ToastContainer() {
  const [toasts, setToasts] = useState<Toast[]>([]);

  useEffect(() => {
    const listener = (toast: Toast) => {
      setToasts((prev) => [...prev, toast]);
      
      // Auto-remove after 3 seconds
      setTimeout(() => {
        setToasts((prev) => prev.filter((t) => t.id !== toast.id));
      }, 3000);
    };
    
    toastListeners.push(listener);
    
    return () => {
      const index = toastListeners.indexOf(listener);
      if (index > -1) {
        toastListeners.splice(index, 1);
      }
    };
  }, []);

  return (
    <div className="fixed top-20 right-4 z-[100] space-y-2 pointer-events-none">
      {toasts.map((toast) => (
        <div
          key={toast.id}
          className={`px-6 py-3 rounded-lg shadow-lg backdrop-blur-md border animate-slide-left pointer-events-auto ${
            toast.type === "success"
              ? "bg-green-500/20 border-green-500/50 text-green-100"
              : toast.type === "error"
              ? "bg-red-500/20 border-red-500/50 text-red-100"
              : "bg-blue-500/20 border-blue-500/50 text-blue-100"
          }`}
        >
          <p className="font-medium text-sm">{toast.message}</p>
        </div>
      ))}
    </div>
  );
}
