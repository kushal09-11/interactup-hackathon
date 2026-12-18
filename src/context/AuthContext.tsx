import React, { createContext, useContext, useEffect, useState } from 'react';

export type DemoRole = 'guest' | 'member' | 'admin';

export interface DemoUser {
  name: string;
  email: string;
  campus: string;
  role: DemoRole;
}

interface AuthContextValue {
  user: DemoUser | null;
  role: DemoRole;
  isAuthenticated: boolean;
  isAdmin: boolean;
  signInDemo: (user: DemoUser) => void;
  signOutDemo: () => void;
}

const AuthContext = createContext<AuthContextValue | undefined>(undefined);
const STORAGE_KEY = 'interactup_demo_session_v1';

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<DemoUser | null>(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      return raw ? (JSON.parse(raw) as DemoUser) : null;
    } catch {
      return null;
    }
  });

  useEffect(() => {
    try {
      if (user) {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(user));
      } else {
        localStorage.removeItem(STORAGE_KEY);
      }
    } catch {
      // Ignore storage errors
    }
  }, [user]);

  const signInDemo = (nextUser: DemoUser) => setUser(nextUser);
  const signOutDemo = () => setUser(null);

  return (
    <AuthContext.Provider
      value={{
        user,
        role: user?.role ?? 'guest',
        isAuthenticated: Boolean(user),
        isAdmin: user?.role === 'admin',
        signInDemo,
        signOutDemo,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth(): AuthContextValue {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used within AuthProvider');
  return ctx;
}
