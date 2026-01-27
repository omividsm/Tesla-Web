"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "./context/authcontext";

interface ProtectedRouteProps {
  children: React.ReactNode;
  requiredRole?: string; // Optional: "buy" or "sell"
  redirectTo?: string; // Where to redirect if not authenticated
}

export default function ProtectedRoute({ 
  children, 
  requiredRole, 
  redirectTo = "/auth/login" 
}: ProtectedRouteProps) {
  const { user, loading } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (!loading) {
      // Not authenticated
      if (!user) {
        router.push(redirectTo);
        return;
      }

      // Check role if required
      // if (requiredRole && user.role !== requiredRole) {
      //   // Redirect based on actual role
      //   if (user.role === "sell") {
      //     router.push("/admin");
      //   } else {
      //     router.push("/");
      //   }
      // }
    }
  }, [user, loading, requiredRole, redirectTo, router]);

  // Show loading state
  if (loading) {
    return (
      <div className="min-h-screen w-full bg-[#050505] flex items-center justify-center">
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-blue-500/20 border-t-blue-500 rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-zinc-500 text-sm uppercase tracking-widest">Authenticating...</p>
        </div>
      </div>
    );
  }

  // Not authenticated
  if (!user) {
    return null;
  }

  // Wrong role
  // if (requiredRole && user.role !== requiredRole) {
  //   return null;
  // }

  // Authenticated and authorized
  return <>{children}</>;
}