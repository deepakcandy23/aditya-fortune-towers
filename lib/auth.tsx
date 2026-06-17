'use client';
import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';

export type UserRole = 'resident' | 'admin' | 'security' | 'owner' | 'tenant';

export interface User {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  flatNo: string;
  tower: string;
  avatar?: string;
  phone: string;
  approved: boolean;
}

interface AuthContextType {
  user: User | null;
  login: (email: string, password: string, role: UserRole) => Promise<boolean>;
  logout: () => void;
  isLoading: boolean;
}

const AuthContext = createContext<AuthContextType | null>(null);

const MOCK_USERS: Record<string, User> = {
  'resident@aft.com': {
    id: '1', name: 'Rajesh Kumar', email: 'resident@aft.com', role: 'resident',
    flatNo: 'A-301', tower: 'Tower A', phone: '+91 98765 43210', approved: true,
  },
  'admin@aft.com': {
    id: '2', name: 'Priya Sharma', email: 'admin@aft.com', role: 'admin',
    flatNo: 'Admin Office', tower: 'Main Block', phone: '+91 98765 00001', approved: true,
  },
  'security@aft.com': {
    id: '3', name: 'Suresh Babu', email: 'security@aft.com', role: 'security',
    flatNo: 'Gate 1', tower: 'Security', phone: '+91 98765 00002', approved: true,
  },
};

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const stored = localStorage.getItem('aft_user');
    if (stored) setUser(JSON.parse(stored));
    setIsLoading(false);
  }, []);

  const login = async (email: string, password: string, role: UserRole): Promise<boolean> => {
    setIsLoading(true);
    await new Promise(r => setTimeout(r, 1000));
    const mockUser = MOCK_USERS[email];
    if (mockUser && password === 'password123') {
      const u = { ...mockUser, role };
      setUser(u);
      localStorage.setItem('aft_user', JSON.stringify(u));
      setIsLoading(false);
      return true;
    }
    setIsLoading(false);
    return false;
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('aft_user');
  };

  return <AuthContext.Provider value={{ user, login, logout, isLoading }}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used within AuthProvider');
  return ctx;
}
