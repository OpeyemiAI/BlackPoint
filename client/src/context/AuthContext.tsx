import { api, baseUrl } from '@/api/axiosApi';
import { User } from '@/types';
import React, { createContext, useState, useEffect } from 'react';

interface AuthContextType {
  user: User | null;
  setUser: React.Dispatch<React.SetStateAction<User | null>>;
  login: (email: string, password: string) => Promise<void>;
  googleLogin: () => void;
  logout: () => void;
  isLoading: boolean;
}

export const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    checkAuthStatus();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const checkAuthStatus = async () => {
    try {
      const response = await api.get('/auth/me');
      if (!response.data.success) {
        throw new Error('Login failed');
      }
      const data = await response.data;
      setUser(data.data);
    } catch (error) {
      console.error('Failed to verify token:', error);
      await logout();
    }
    setIsLoading(false);
  };

  const googleLogin = async () => {
    try {
      window.location.href = `${baseUrl}/auth/google`;
    } catch (error) {
      console.error('Google login error:', error);
      throw error;
    }
  };

  const login = async (email: string, password: string) => {
    setIsLoading(true);
    try {
      const response = await api.post('/auth/login', { email, password });
      if (!response.data.success) {
        throw new Error(response.data.message);
      }
      const data = await response.data;
      setUser(data.data);
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
    } catch (error: any) {
      if (error.response) {
        // console.error(`Server responded with error: ${error.response.status} - ${error.response.data.message || error.response.statusText}`);
        throw new Error(error.response.data.message || 'An error occurred.');
      } else {
        throw new Error('Something went wrong.');
      }
    } finally {
      setIsLoading(false);
    }
  };

  const logout = async () => {
    try {
      await api.post('/auth/logout');
      setUser(null);
    } catch (error) {
      console.error('Logout error:', error);
      throw error;
    }
  };

  return (
    <AuthContext.Provider
      value={{ user, setUser, login, googleLogin, logout, isLoading }}
    >
      {children}
    </AuthContext.Provider>
  );
}
