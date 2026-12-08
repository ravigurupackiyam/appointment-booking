import { Navigate, useLocation } from 'react-router-dom';
import { homePathFor, useAuth } from '../context/AuthContext';

export default function ProtectedRoute({ role, children }) {
    const { user, loading } = useAuth();
    const location = useLocation();

    if (loading) return <p className="center muted">Loading…</p>;
    if (!user) return <Navigate to="/login" state={{ from: location }} replace />;
    if (role && user.role !== role) return <Navigate to={homePathFor(user)} replace />;
    return children;
}