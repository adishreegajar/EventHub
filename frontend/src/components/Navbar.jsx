import { useState, useEffect } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import './Navbar.css';

function Navbar() {
    const [isScrolled, setIsScrolled] = useState(false);
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
    const [showProfileMenu, setShowProfileMenu] = useState(false);
    const location = useLocation();
    const navigate = useNavigate();
    const { user, logout, isAuthenticated } = useAuth();

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 20);
        };

        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const isActive = (path) => {
        return location.pathname === path ? 'active' : '';
    };

    return (
        <nav className={`navbar ${isScrolled ? 'scrolled' : ''}`}>
            <div className="container">
                <div className="navbar-content">
                    {/* Logo */}
                    <Link to="/" className="navbar-logo">
                        <i className="fas fa-calendar-check"></i>
                        <span>EventHub</span>
                    </Link>

                    {/* Desktop Navigation */}
                    <div className="navbar-links">
                        <Link to="/" className={`nav-link ${isActive('/')}`}>
                            Home
                        </Link>
                        <Link to="/events" className={`nav-link ${isActive('/events')}`}>
                            Events
                        </Link>
                        <Link to="/schedule" className={`nav-link ${isActive('/schedule')}`}>
                            Schedule
                        </Link>
                        <Link to="/certificate" className={`nav-link ${isActive('/certificate')}`}>
                            Certificate
                        </Link>
                    </div>

                    {/* User Actions */}
                    <div className="navbar-actions">
                        {isAuthenticated ? (
                            <div className="user-profile-dropdown">
                                <button
                                    className="profile-button"
                                    onClick={() => setShowProfileMenu(!showProfileMenu)}
                                >
                                    <i className="fas fa-user-circle"></i>
                                    <span>{user?.name || user?.email}</span>
                                    <i className="fas fa-chevron-down"></i>
                                </button>
                                {showProfileMenu && (
                                    <div className="profile-menu">
                                        <div className="profile-info">
                                            <i className="fas fa-user"></i>
                                            <div>
                                                <p className="profile-name">{user?.name || 'User'}</p>
                                                <p className="profile-email">{user?.email}</p>
                                            </div>
                                        </div>
                                        <div className="profile-menu-divider"></div>
                                        <Link to="/my-registrations" className="profile-menu-item">
                                            <i className="fas fa-ticket-alt"></i>
                                            My Registrations
                                        </Link>
                                        <Link to="/my-certificates" className="profile-menu-item">
                                            <i className="fas fa-certificate"></i>
                                            My Certificates
                                        </Link>
                                        <div className="profile-menu-divider"></div>
                                        <button
                                            onClick={() => {
                                                logout();
                                                setShowProfileMenu(false);
                                                navigate('/');
                                            }}
                                            className="profile-menu-item logout"
                                        >
                                            <i className="fas fa-sign-out-alt"></i>
                                            Logout
                                        </button>
                                    </div>
                                )}
                            </div>
                        ) : (
                            <>
                                <Link to="/login" className="btn btn-secondary btn-sm">
                                    <i className="fas fa-sign-in-alt"></i>
                                    Login
                                </Link>
                                <Link to="/signup" className="btn btn-primary btn-sm">
                                    <i className="fas fa-user-plus"></i>
                                    Sign Up
                                </Link>
                            </>
                        )}
                        <Link to="/admin" className="btn btn-primary btn-sm" style={{ marginLeft: '0.5rem' }}>
                            <i className="fas fa-shield-halved"></i>
                            Admin
                        </Link>
                    </div>

                    {/* Mobile Menu Toggle */}
                    <button
                        className="mobile-menu-toggle"
                        onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                    >
                        <i className={`fas ${isMobileMenuOpen ? 'fa-times' : 'fa-bars'}`}></i>
                    </button>
                </div>

                {/* Mobile Menu */}
                {isMobileMenuOpen && (
                    <div className="mobile-menu">
                        <Link
                            to="/"
                            className={`mobile-nav-link ${isActive('/')}`}
                            onClick={() => setIsMobileMenuOpen(false)}
                        >
                            Home
                        </Link>
                        <Link
                            to="/events"
                            className={`mobile-nav-link ${isActive('/events')}`}
                            onClick={() => setIsMobileMenuOpen(false)}
                        >
                            Events
                        </Link>
                        <Link
                            to="/schedule"
                            className={`mobile-nav-link ${isActive('/schedule')}`}
                            onClick={() => setIsMobileMenuOpen(false)}
                        >
                            Schedule
                        </Link>
                        <Link
                            to="/certificate"
                            className={`mobile-nav-link ${isActive('/certificate')}`}
                            onClick={() => setIsMobileMenuOpen(false)}
                        >
                            Certificate
                        </Link>
                        <Link
                            to="/login"
                            className={`mobile-nav-link ${isActive('/login')}`}
                            onClick={() => setIsMobileMenuOpen(false)}
                        >
                            <i className="fas fa-sign-in-alt"></i> Login
                        </Link>
                        <Link
                            to="/signup"
                            className={`mobile-nav-link ${isActive('/signup')}`}
                            onClick={() => setIsMobileMenuOpen(false)}
                        >
                            <i className="fas fa-user-plus"></i> Sign Up
                        </Link>
                        <Link
                            to="/admin"
                            className="mobile-nav-link"
                            onClick={() => setIsMobileMenuOpen(false)}
                        >
                            <i className="fas fa-shield-halved"></i> Admin
                        </Link>
                    </div>
                )}
            </div>
        </nav>
    );
}

export default Navbar;
