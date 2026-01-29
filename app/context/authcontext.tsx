"use client";

import { createContext, useState, useContext, ReactNode, useEffect } from "react";
import { useRouter } from "next/navigation";
import { api } from "../services/api";

// Define types
interface User {
  id: string;
  email: string;
  firstName?: string;
  lastName?: string;
  role?: string;
  [key: string]: any;
}

interface AuthContextType {
  user: User | null;
  setUser: (user: User | null) => void;
  loading: boolean;
  setLoading: (loading: boolean) => void;
  login: (email: string, password: string) => Promise<void>;
  register: (email: string, password: string, data: { firstName: string; lastName: string; role: string }) => Promise<void>;
  logout: () => Promise<void>;
  checkAuth: () => void;
  loginWithGoogle: (role?: string) => Promise<void>;
  loginWithApple: (role?: string) => Promise<void>;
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

  const checkAuth = async () => {
    try {
       const authUser = await api.auth.getCurrentUser();
       setUser(authUser as any);
    } catch (error) {
       setUser(null);
    } finally {
       setLoading(false);
    }
  };

  const login = async (email: string, password: string): Promise<void> => {
    setLoading(true);
    try {
      await api.auth.signIn(email, password);
      // Refresh user
      await checkAuth();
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
    data: any
  ): Promise<void> => {
    setLoading(true);
    try {
      await api.auth.signUp(email, password, data);
      await api.auth.signIn(email, password);
      await checkAuth();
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
      await api.auth.signOut();
      setUser(null);
      router.push("/auth/login");
    } catch (error) {
      console.error("Logout error:", error);
      throw error;
    } finally {
      setLoading(false);
    }
  };

  const loginWithGoogle = async (role: string = "buy"): Promise<void> => {
    setLoading(true);
    try {
      throw new Error("Google OAuth is being configured. Please use email authentication for now.");
    } catch (error) {
      console.error("Google OAuth error:", error);
      setLoading(false);
      throw error;
    }
  };

  const loginWithApple = async (role: string = "buy"): Promise<void> => {
    setLoading(true);
    try {
      throw new Error("Apple OAuth is being configured. Please use email authentication for now.");
    } catch (error) {
      console.error("Apple OAuth error:", error);
      setLoading(false);
      throw error;
    }
  };

  return (
    <AuthContext.Provider value={{ user, setUser, loading, setLoading, login, register, logout, checkAuth, loginWithGoogle, loginWithApple }}>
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