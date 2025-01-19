import { useAuth } from '@/hooks/useAuth';
import { Navigate, Outlet } from 'react-router-dom';
import Loader from './Loader';

export default function ProtectedRoute() {
  const { user, isLoading, logout } = useAuth();

  if (isLoading) {
    return <Loader />;
  }

  if (!user) {
    return <Navigate to="/login" replace />;
  }

  if (user && !user.isVerified) {
    return <Navigate to="/verify" replace />;
  }

  // if (user && user.status === 'restricted') {
  //   return <Navigate to="/restricted" replace />;
  // }

  if (user && user.status === 'blocked') {
    logout();
    return <Navigate to="/login" replace />;
  }

  if (user && user.isAdmin) {
    return <Navigate to="/admin" replace />;
  }

  return <Outlet />;
}
