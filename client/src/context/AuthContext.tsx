import { user } from '@/data';
import { User } from '@/types';
import React, { createContext, useState, useContext, useEffect } from 'react';

interface AuthContextType {
  user: User | null;
  login: (email: string, password: string) => Promise<void>;
  logout: () => void;
  isLoading: boolean;
}

const userData = user;

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Check if user is logged in on mount
    checkUserLoggedIn();
  }, []);

  const checkUserLoggedIn = async () => {
    try {
      //   const response = await fetch('https://dummyjson.com/users/2', {
      //     credentials: 'include', // to send cookies
      //   });
      //   if (response.ok) {
      //     const userData = await response.json();
      //     setUser(userData);
      //   }
      setUser(userData);
    } catch (error) {
      console.error('Failed to fetch user data:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const login = async (_email: string, _password: string) => {
    setIsLoading(true);
    try {
      //   const response = await fetch('https://dummyjson.com/auth/login', {
      //     method: 'POST',
      //     headers: { 'Content-Type': 'application/json' },
      //     body: JSON.stringify({ email, password }),
      //     credentials: 'include',
      //   });
      //   if (response.ok) {
      //     const userData = await response.json();
      //     setUser(userData);
      //   } else {
      //     throw new Error('Login failed');
      //   }
      setUser(userData);
    } catch (error) {
      console.error('Login error:', error);
      throw error;
    } finally {
      setIsLoading(false);
    }
  };

  const logout = async () => {
    try {
      //   await fetch('/api/logout', {
      //     method: 'POST',
      //     credentials: 'include',
      //   });
      setUser(null);
    } catch (error) {
      console.error('Logout error:', error);
    } finally {
      setUser(null);
    }
  };

  return (
    <AuthContext.Provider value={{ user, login, logout, isLoading }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}
