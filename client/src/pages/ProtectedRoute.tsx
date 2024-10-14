import { useAuth } from '@/context/useAuth';
import { Navigate, Outlet } from 'react-router-dom';
import Loader from './Loader';

export default function ProtectedRoute() {
  const { user, isLoading } = useAuth();

  if (isLoading) {
    return <Loader />;
  }

  return user ? <Outlet /> : <Navigate to="/login" replace />;
}
