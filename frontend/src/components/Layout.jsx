import { Link, NavLink, Outlet, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function Layout() {
    const { user, logout } = useAuth();
    const navigate = useNavigate();

    const handleLogout = async () => {
        await logout();
        navigate('/login');
    };

    return (
        <>
            <header className="nav">
                <Link to="/" className="brand">BookIt</Link>
                <nav className="nav-links">
                    {user?.role === 'provider' ? (
                        <>
                            <NavLink to="/provider" end>Dashboard</NavLink>
                            <NavLink to="/provider/services">Services</NavLink>
                            <NavLink to="/provider/availability">Availability</NavLink>
                            <NavLink to="/provider/appointments">Appointments</NavLink>
                            <NavLink to="/provider/profile">Profile</NavLink>
                        </>
                    ) : (
                        <>
                            <NavLink to="/providers">Find a provider</NavLink>
                            {user && <NavLink to="/appointments">My appointments</NavLink>}
                        </>
                    )}
                </nav>
                <div className="nav-user">
                    {user ? (
                        <>
                            <span className="muted">{user.name}</span>
                            <button className="btn btn-ghost" onClick={handleLogout}>Log out</button>
                        </>
                    ) : (
                        <>
                            <Link to="/login" className="btn btn-ghost">Log in</Link>
                            <Link to="/register" className="btn">Sign up</Link>
                        </>
                    )}
                </div>
            </header>
            <main className="container">
                <Outlet />
            </main>
        </>
    );
}