"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "./context/authcontext";

interface ProtectedRouteProps {
  children: React.ReactNode;
  requiredRole?: "buy" | "sell";
}

export default function ProtectedRoute({ children, requiredRole }: ProtectedRouteProps) {
  const { user, loading } = useAuth();
  const router = useRouter();
  const [authorized, setAuthorized] = useState(false);

  useEffect(() => {
    if (!loading) {
      // If no user, redirect to signup
      if (!user) {
        router.push("/auth/signup");
        return;
      }

      // If role is required, check if user has the correct role
      if (requiredRole) {
        const userRole = user.role || user.data?.role;
        
        if (userRole !== requiredRole) {
          // Redirect based on their actual role
          if (userRole === "sell") {
            router.push("/admin");
          } else if (userRole === "buy") {
            router.push("/user");
          } else {
            router.push("/");
          }
          return;
        }
      }

      // User is authorized
      setAuthorized(true);
    }
  }, [user, loading, requiredRole, router]);

  // Show loading state
  if (loading) {
    return (
      <div className="min-h-screen bg-[#101922] flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-16 w-16 border-t-2 border-b-2 border-blue-500 mx-auto mb-4"></div>
          <p className="text-white text-lg">Loading...</p>
        </div>
      </div>
    );
  }

  // Show unauthorized state briefly before redirect
  if (!authorized) {
    return (
      <div className="min-h-screen bg-[#101922] flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-16 w-16 border-t-2 border-b-2 border-blue-500 mx-auto mb-4"></div>
          <p className="text-white text-lg">Checking authorization...</p>
        </div>
      </div>
    );
  }

  return <>{children}</>;
}
