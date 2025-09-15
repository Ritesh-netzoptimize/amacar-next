import { useSelector } from 'react-redux';
import { redirect } from 'next/navigation';

function PrivateRoute({ children, requiredRole }) {
  const { user, loading } = useSelector((state) => state.user);
  const expiration = localStorage.getItem('authExpiration');
  const isExpired = expiration && Date.now() > parseInt(expiration);

  if (loading) {
    return <div className="flex items-center justify-center min-h-screen">Loading...</div>;
  }

  if (!user || isExpired) {
    redirect("/unauthorized");
  }

  if (requiredRole && user.role !== requiredRole) {
    redirect("/unauthorized");
  }

  return children;
}

export default PrivateRoute;