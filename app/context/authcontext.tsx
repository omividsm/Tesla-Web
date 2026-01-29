"use client";

import { createContext, useState, useContext, ReactNode, useEffect } from "react";
import { useRouter } from "next/navigation";
import db from "../lib/coco";

// Define types
interface User {
  id: string;
  email: string;
  firstName?: string;
  lastName?: string;
  role?: string;
  [key: string]: any;
}

interface RegistrationData {
  firstName: string;
  lastName: string;
  role: string;
  phoneNumber?: string;
  country?: string;
  countryCode?: string;
  state?: string;
  city?: string;
  street?: string;
  apartmentUnit?: string;
  zipCode?: string;
}

interface AuthContextType {
  user: User | null;
  setUser: (user: User | null) => void;
  loading: boolean;
  setLoading: (loading: boolean) => void;
  login: (email: string, password: string) => Promise<void>;
  register: (email: string, password: string, data: RegistrationData) => Promise<void>;
  logout: () => Promise<void>;
  checkAuth: () => void;
}

interface AuthProviderProps {
  children: ReactNode;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider = ({ children }: AuthProviderProps) => {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const router = useRouter();

  // Check authentication status on mount
  useEffect(() => {
    checkAuth();
  }, []);

  const checkAuth = () => {
    try {
      if (db.auth.isAuthenticated()) {
        const authUser = db.auth.getUser();
        if (authUser) {
          setUser(authUser);
        }
      } else {
        setUser(null);
      }
    } catch (error) {
      console.error("Auth check error:", error);
      setUser(null);
    } finally {
      setLoading(false);
    }
  };

  const login = async (email: string, password: string): Promise<void> => {
    setLoading(true);
    try {
      await db.auth.login({ email, password });

      if (db.auth.isAuthenticated()) {
        const authUser = db.auth.getUser();
        if (authUser) {
          setUser(authUser);
        }
      }
    } catch (error) {
      console.error("Login error:", error);
      throw error;
    } finally {
      setLoading(false);
    }
  };

  const register = async (
    email: string,
    password: string,
    data: RegistrationData
  ): Promise<void> => {
    setLoading(true);
    try {
      // 1. Register the user with all information
      await db.auth.register({
        email: email.trim(),
        password,
        data: {
          firstName: data.firstName.trim(),
          lastName: data.lastName.trim(),
          role: data.role,
          phoneNumber: data.phoneNumber?.trim(),
          country: data.country?.trim(),
          countryCode: data.countryCode?.trim(),
          state: data.state?.trim(),
          city: data.city?.trim(),
          street: data.street?.trim(),
          apartmentUnit: data.apartmentUnit?.trim(),
          zipCode: data.zipCode?.trim(),
        },
      } as any);

      // 2. IMPORTANT: Log the user in after registration
      await db.auth.login({ email: email.trim(), password });

      // 3. Get authenticated user and set in context
      if (db.auth.isAuthenticated()) {
        const authUser = db.auth.getUser();
        if (authUser) {
          setUser(authUser);
          console.log("Registered and logged in user:", authUser);
        }
      }

      // 4. Redirect based on role
      setTimeout(() => {
        if (data.role === "sell") {
          router.push("/admin");
        } else if (data.role === "buy") {
          router.push("/user");
        } else {
          router.push("/");
        }
      }, 1500);
    } catch (error) {
      console.error("Registration error:", error);
      throw error;
    } finally {
      setLoading(false);
    }
  };

  const logout = async (): Promise<void> => {
    setLoading(true);
    try {
      await db.auth.logout();
      setUser(null);
      router.push("/auth/login");
    } catch (error) {
      console.error("Logout error:", error);
      throw error;
    } finally {
      setLoading(false);
    }
  };

  return (
    <AuthContext.Provider value={{ user, setUser, loading, setLoading, login, register, logout, checkAuth }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = (): AuthContextType => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
};