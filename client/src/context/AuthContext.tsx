/* eslint-disable @typescript-eslint/no-explicit-any */
import { api, baseUrl } from '@/api/axiosApi';
import { SUBSCRIPTION_STATUS, SUBSCRIPTION_TYPE, User } from '@/types';
import React, { createContext, useState, useEffect, useCallback } from 'react';
interface signupData {
  firstName: string;
  lastName: string;
  email: string;
  phoneNumber: string;
  country: string;
  password: string;
}

interface AuthContextType {
  user: User | null;
  setUser: React.Dispatch<React.SetStateAction<User | null>>;
  signup: (userData: signupData) => Promise<void>;
  login: (email: string, password: string) => Promise<any>;
  googleLogin: () => void;
  isSubscribed: boolean;
  // subscriptionType: SUBSCRIPTION_TYPE;
  logout: () => void;
  isLoading: boolean;
}

export const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [isSubscribed, setIsSubscribed] = useState(false);
  // const [subscriptionType, setSubscriptionType] = useState('');

  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    checkAuthStatus();
  }, []);

  const checkAuthStatus = async () => {
    try {
      const response = await api.get('/auth/me');
      if (!response.data.success) {
        throw new Error('Login failed');
      }
      const data = await response.data;
      setUser(data.data);
      // eslint-disable-next-line @typescript-eslint/no-unused-vars
    } catch (error) {
      // await logout();
      console.log('User not logged in');
    }
    setIsLoading(false);
  };

  const signup = async (userData: signupData) => {
    try {
      const response = await api.post('/auth/signup', JSON.stringify(userData));
      if (!response.data.success) {
        throw new Error(response.data.message);
      }
      const data = await response.data;
      setUser(data.data.user);

      // Store token in localStorage
      localStorage.setItem('authToken', data.data.token);
      localStorage.setItem('refreshToken', data.data.refreshToken);
      return data.data;
    } catch (error: any) {
      if (error.response) {
        throw new Error(
          error.response.data.message ||
            'An error occurred during signup. Please try again later.'
        );
      } else {
        throw new Error('Something went wrong');
      }
    }
  };

  const googleLogin = async () => {
    try {
      window.location.href = `${baseUrl}/auth/google`;
    } catch (error) {
      return error;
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
      setUser(data.data.user);

      checkSubscriptionStatus();

      // Store token in localStorage
      localStorage.setItem('authToken', data.data.token);
      localStorage.setItem('refreshToken', data.data.refreshToken);

      return data.data;
    } catch (error: any) {
      // console.log(error);
      if (error.response) {
        throw new Error(error.response.data.message || 'An error occurred.');
      } else {
        throw new Error('Something went wrong.');
      }
    } finally {
      setIsLoading(false);
    }
  };

  const checkSubscriptionStatus = useCallback(async () => {
    if (user?.subscription) {
      const { status, type } = user.subscription;
      setIsSubscribed(
        status === SUBSCRIPTION_STATUS.ACTIVE && type === SUBSCRIPTION_TYPE.PAID
      );
    }
  }, [user]);

  const logout = async () => {
    try {
      await api.post('/auth/logout');
      localStorage.removeItem('authToken');
      localStorage.removeItem('refreshToken');
      setUser(null);
    } catch (error) {
      console.error('Logout error:', error);
      throw error;
    }
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        setUser,
        login,
        signup,
        googleLogin,
        logout,
        isLoading,
        isSubscribed,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}
