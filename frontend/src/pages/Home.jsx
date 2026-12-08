import { Link, Navigate } from 'react-router-dom';
import { homePathFor, useAuth } from '../context/AuthContext';

export default function Home() {
    const { user, loading } = useAuth();
    if (loading) return <p className="center muted">Loading…</p>;
    if (user) return <Navigate to={homePathFor(user)} replace />;

    return (
        <div className="hero">
            <h1>Book appointments in seconds</h1>
            <p className="muted">Pick a provider, choose a time, done. No double bookings, ever.</p>
            <div className="row center-row">
                <Link to="/providers" className="btn">Browse providers</Link>
                <Link to="/register" className="btn btn-ghost">I offer services</Link>
            </div>
        </div>
    );
}