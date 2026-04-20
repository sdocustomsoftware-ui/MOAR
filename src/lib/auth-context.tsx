import { createContext, useContext, useState, useCallback, type ReactNode } from "react";
import type { UserRole } from "./demo-data";

interface AuthUser {
  name: string;
  email: string;
  role: UserRole;
  avatar?: string;
}

interface AuthContextType {
  user: AuthUser | null;
  isAuthenticated: boolean;
  role: UserRole;
  login: (email: string, password: string) => Promise<void>;
  logout: () => void;
  switchRole: () => void;
}

const AuthContext = createContext<AuthContextType | null>(null);

const DEMO_USERS: Record<string, AuthUser> = {
  "client@moar.ca": { name: "Marcus Johnson", email: "client@moar.ca", role: "client" },
  "broker@moar.ca": { name: "Tyler Hibbs", email: "broker@moar.ca", role: "broker" },
};

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<AuthUser | null>(null);

  const login = useCallback(async (email: string, _password: string) => {
    await new Promise((r) => setTimeout(r, 800));
    const demoUser = DEMO_USERS[email.toLowerCase()];
    if (demoUser) {
      setUser(demoUser);
    } else {
      setUser({ name: "Demo User", email, role: "client" });
    }
  }, []);

  const logout = useCallback(() => {
    setUser(null);
  }, []);

  const switchRole = useCallback(() => {
    if (!user) return;
    const newRole: UserRole = user.role === "client" ? "broker" : "client";
    const newUser = newRole === "broker" ? DEMO_USERS["broker@moar.ca"] : DEMO_USERS["client@moar.ca"];
    setUser({ ...newUser, role: newRole });
  }, [user]);

  return (
    <AuthContext.Provider
      value={{
        user,
        isAuthenticated: !!user,
        role: user?.role ?? "client",
        login,
        logout,
        switchRole,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used within AuthProvider");
  return ctx;
}
