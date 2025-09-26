// contexts/auth-context.tsx
"use client";

import { createContext, useContext, useState, useEffect, type ReactNode } from "react";
import { apiClient } from "@/lib/api-client";
import { getStoredToken, getStoredUser, setStoredAuth } from "@/lib/auth-storage";

export type User = {
  id: string; name: string; email: string;
  phone?: string | null; avatar?: string | null; isVerified?: boolean; createdAt?: string;
  [k: string]: any;
};

interface AuthContextType {
  user: User | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  login: (user: User, token?: string | null) => void;
  logout: () => Promise<void>;
  showLoginModal: () => void;
  showOnboardingFlow: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);
export const useAuth = () => {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used within an AuthProvider");
  return ctx;
};

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [showLogin, setShowLogin] = useState(false);
  const [showOnboarding, setShowOnboarding] = useState(false);

  // 1) Hydrate from localStorage immediately
  useEffect(() => {
    const storedToken = getStoredToken();
    const storedUser = getStoredUser<User>();
    if (storedToken) apiClient.setToken(storedToken);
    if (storedUser) setUser(storedUser);
    setIsLoading(false); // UI can render with cached auth
    // 2) (Optional but recommended) background-verify token & refresh user
    if (storedToken) {
      apiClient.me().then((res) => {
        const u = res.user ?? (res.data as any)?.user ?? null;
        if (res.success && u) {
          setUser(u);
          // keep token as is, refresh stored user
          setStoredAuth(storedToken, u);
        } else {
          // only clear if backend truly rejects the token
          apiClient.setToken(null);
          setStoredAuth(null, null);
          setUser(null);
        }
      }).catch(() => {
        // network error? keep cached user/token, don't wipe
      });
    }
  }, []);

  const applyAuth = (u: User | null, token?: string | null) => {
    setUser(u);
    if (typeof token !== "undefined") {
      apiClient.setToken(token);
      // IMPORTANT: persist both atomically
      setStoredAuth(token, u);
    } else {
      // If no token passed, still update stored user for profile edits etc.
      const t = getStoredToken();
      setStoredAuth(t, u);
    }
    setShowLogin(false);
    setShowOnboarding(false);
  };

  // Called by LoginModal / OnboardingFlow with (user, token)
  const login = (u: User, token?: string | null) => applyAuth(u, token ?? null);

  const logout = async () => {
    try { await apiClient.logout(); } catch {}
    applyAuth(null, null);
  };

  const showLoginModal = () => { setShowLogin(true); setShowOnboarding(false); };
  const showOnboardingFlow = () => { setShowOnboarding(true); setShowLogin(false); };

  const value: AuthContextType = {
    user, isAuthenticated: !!user, isLoading, login, logout, showLoginModal, showOnboardingFlow,
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
      {showLogin && (
        <LoginModal
          onLogin={(u, token) => login(u as User, token)}
          onClose={() => setShowLogin(false)}
          onSwitchToRegister={showOnboardingFlow}
        />
      )}
      {showOnboarding && (
        <OnboardingFlow
          onComplete={(u, token) => login(u as User, token)}
          onClose={() => setShowOnboarding(false)}
        />
      )}
    </AuthContext.Provider>
  );
}

import { LoginModal } from "@/components/auth/login-modal";
import { OnboardingFlow } from "@/components/auth/onboarding-flow";
