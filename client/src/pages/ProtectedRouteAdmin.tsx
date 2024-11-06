import { useAuth } from '@/hooks/useAuth';
import React from 'react';
import Loader from './Loader';
import { Navigate, Outlet } from 'react-router-dom';

const ProtectedRouteAdmin = () => {
  const { user, isLoading } = useAuth();

  if (isLoading) {
    return <Loader />;
  }

  if (!user) {
    return <Navigate to="/login" replace />;
  }

  if (user && !user.isAdmin) {
    return <Navigate to="/" replace />;
  }

  return <Outlet />;
};

export default ProtectedRouteAdmin;
