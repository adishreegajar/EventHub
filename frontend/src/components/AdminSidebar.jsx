import { Link, useLocation } from 'react-router-dom';
import './AdminSidebar.css';

function AdminSidebar() {
    const location = useLocation();

    const isActive = (path) => {
        return location.pathname === path ? 'active' : '';
    };

    return (
        <div className="admin-sidebar">
            <div className="sidebar-header">
                <i className="fas fa-shield-halved"></i>
                <h2>Admin Panel</h2>
            </div>

            <nav className="sidebar-nav">
                <Link to="/admin/dashboard" className={`sidebar-link ${isActive('/admin/dashboard')}`}>
                    <i className="fas fa-table-columns"></i>
                    <span>Dashboard</span>
                </Link>
                <Link to="/admin/events" className={`sidebar-link ${isActive('/admin/events')}`}>
                    <i className="fas fa-calendar-days"></i>
                    <span>Events</span>
                </Link>
                <Link to="/admin/participants" className={`sidebar-link ${isActive('/admin/participants')}`}>
                    <i className="fas fa-users"></i>
                    <span>Participants</span>
                </Link>
                <Link to="/admin/qr-scanner" className={`sidebar-link ${isActive('/admin/qr-scanner')}`}>
                    <i className="fas fa-qrcode"></i>
                    <span>QR Scanner</span>
                </Link>
                <Link to="/admin/certificates" className={`sidebar-link ${isActive('/admin/certificates')}`}>
                    <i className="fas fa-file-pdf"></i>
                    <span>Certificates</span>
                </Link>
            </nav>

            <div className="sidebar-footer">
                <Link to="/" className="sidebar-link">
                    <i className="fas fa-arrow-left"></i>
                    <span>Back to Site</span>
                </Link>
            </div>
        </div>
    );
}

export default AdminSidebar;
