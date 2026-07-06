import { ReactNode } from 'react';
import { Navigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

interface Props {
  children: ReactNode;
  message?: string;
}

export default function ProtectedRoute({ children, message }: Props) {
  const { isAuthenticated } = useAuth();
  const location = useLocation();

  if (!isAuthenticated) {
    return (
      <Navigate
        to="/connexion"
        state={{ from: location.pathname, message: message || 'Connectez-vous pour accéder à cette page.' }}
        replace
      />
    );
  }

  return <>{children}</>;
}
