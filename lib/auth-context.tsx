import React, { createContext, useContext, useState, useCallback, useEffect } from "react";
import AsyncStorage from "@react-native-async-storage/async-storage";

export type AuthUser = {
  email: string;
  token: string;
};

type AuthContextType = {
  user: AuthUser | null;
  isLoading: boolean;
  login: (email: string, password: string) => Promise<void>;
  logout: () => Promise<void>;
  isLoggedIn: boolean;
};

const AuthContext = createContext<AuthContextType | null>(null);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<AuthUser | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  // Check for stored session on mount
  useEffect(() => {
    const checkSession = async () => {
      try {
        const stored = await AsyncStorage.getItem("foxbreath:auth");
        if (stored) {
          const parsed = JSON.parse(stored);
          setUser(parsed);
        }
      } catch (err) {
        console.error("Failed to restore session:", err);
      } finally {
        setIsLoading(false);
      }
    };
    checkSession();
  }, []);

  const login = useCallback(async (email: string, password: string) => {
    // TODO: Replace with actual API call to private server
    // For now, simulate successful login with any email/password
    if (!email || !password) {
      throw new Error("Email and password required");
    }

    // Simulate API call delay
    await new Promise((r) => setTimeout(r, 800));

    // Mock successful login
    const mockUser: AuthUser = {
      email,
      token: `token_${Date.now()}_${Math.random().toString(36).slice(2, 9)}`,
    };

    setUser(mockUser);
    await AsyncStorage.setItem("foxbreath:auth", JSON.stringify(mockUser));
  }, []);

  const logout = useCallback(async () => {
    setUser(null);
    await AsyncStorage.removeItem("foxbreath:auth");
  }, []);

  const value: AuthContextType = {
    user,
    isLoading,
    login,
    logout,
    isLoggedIn: user !== null,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth(): AuthContextType {
  const ctx = useContext(AuthContext);
  if (!ctx) {
    throw new Error("useAuth must be used within AuthProvider");
  }
  return ctx;
}
