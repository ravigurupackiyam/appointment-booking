import { Navigate } from 'react-router-dom';
import { homePathFor, useAuth } from '../context/AuthContext';

export default function GuestRoute({ children }) {
    const { user, loading } = useAuth();
    if (loading) return <p className="center muted">Loading…</p>;
    if (user) return <Navigate to={homePathFor(user)} replace />;
    return children;
}