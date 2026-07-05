import { Navigate } from 'react-router-dom';
import { useAuthStore } from '../../store/useAuthStore';

const ProtectedAdmin = ({ children }) => {
  const isAdmin = useAuthStore((s) => s.isAdmin);
  if (!isAdmin) return <Navigate to="/admin/login" replace />;
  return children;
};

export default ProtectedAdmin;
