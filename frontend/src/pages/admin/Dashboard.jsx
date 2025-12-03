import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import AdminSidebar from '../../components/AdminSidebar';
import './Dashboard.css';

function Dashboard() {
    const navigate = useNavigate();
    const [adminUser, setAdminUser] = useState(null);
    const [stats] = useState({
        totalParticipants: 5234,
        eventsCount: 48,
        certificatesGenerated: 3891,
        pendingCertificates: 156
    });

    useEffect(() => {
        // Check if admin is logged in
        const token = localStorage.getItem('adminToken');
        const user = localStorage.getItem('adminUser');

        if (!token || !user) {
            navigate('/admin');
        } else {
            setAdminUser(JSON.parse(user));
        }
    }, [navigate]);

    const handleLogout = () => {
        localStorage.removeItem('adminToken');
        localStorage.removeItem('adminUser');
        navigate('/admin');
    };

    const [recentRegistrations] = useState([
        { id: 1, name: 'John Doe', event: 'Tech Fest 2025', date: '2025-02-10', status: 'Confirmed' },
        { id: 2, name: 'Jane Smith', event: 'AI Workshop', date: '2025-02-10', status: 'Confirmed' },
        { id: 3, name: 'Mike Johnson', event: 'Coding Competition', date: '2025-02-09', status: 'Pending' },
        { id: 4, name: 'Sarah Williams', event: 'Cultural Fest', date: '2025-02-09', status: 'Confirmed' },
        { id: 5, name: 'David Brown', event: 'Hackathon 2025', date: '2025-02-08', status: 'Confirmed' }
    ]);

    const [upcomingEvents] = useState([
        { id: 1, title: 'Tech Fest 2025', date: '2025-02-12', registrations: 150 },
        { id: 2, title: 'AI & ML Workshop', date: '2025-02-15', registrations: 45 },
        { id: 3, title: 'Coding Competition', date: '2025-02-18', registrations: 89 }
    ]);

    if (!adminUser) {
        return null; // Or a loading spinner
    }

    return (
        <div className="admin-layout">
            <AdminSidebar />
            <div className="admin-content">
                <div className="admin-header">
                    <div>
                        <h1>Dashboard</h1>
                        <p>Welcome back, {adminUser.email}! Here's what's happening with your events.</p>
                    </div>
                    <div className="admin-header-actions">
                        <button className="btn btn-secondary">
                            <i className="fas fa-download"></i>
                            Export Report
                        </button>
                        <button onClick={handleLogout} className="btn btn-danger">
                            <i className="fas fa-sign-out-alt"></i>
                            Logout
                        </button>
                    </div>
                </div>

                {/* Stats Cards */}
                <div className="stats-grid">
                    <div className="stat-card-admin">
                        <div className="stat-icon" style={{ background: 'linear-gradient(135deg, #3B82F6 0%, #2563EB 100%)' }}>
                            <i className="fas fa-users"></i>
                        </div>
                        <div className="stat-info">
                            <h3>{stats.totalParticipants.toLocaleString()}</h3>
                            <p>Total Participants</p>
                            <span className="stat-change positive">
                                <i className="fas fa-arrow-up"></i> 12% from last month
                            </span>
                        </div>
                    </div>

                    <div className="stat-card-admin">
                        <div className="stat-icon" style={{ background: 'linear-gradient(135deg, #F97316 0%, #EA580C 100%)' }}>
                            <i className="fas fa-calendar-days"></i>
                        </div>
                        <div className="stat-info">
                            <h3>{stats.eventsCount}</h3>
                            <p>Events Count</p>
                            <span className="stat-change positive">
                                <i className="fas fa-arrow-up"></i> 8 new this month
                            </span>
                        </div>
                    </div>

                    <div className="stat-card-admin">
                        <div className="stat-icon" style={{ background: 'linear-gradient(135deg, #22C55E 0%, #16A34A 100%)' }}>
                            <i className="fas fa-file-pdf"></i>
                        </div>
                        <div className="stat-info">
                            <h3>{stats.certificatesGenerated.toLocaleString()}</h3>
                            <p>Certificates Generated</p>
                            <span className="stat-change positive">
                                <i className="fas fa-arrow-up"></i> 245 this week
                            </span>
                        </div>
                    </div>

                    <div className="stat-card-admin">
                        <div className="stat-icon" style={{ background: 'linear-gradient(135deg, #F59E0B 0%, #D97706 100%)' }}>
                            <i className="fas fa-clock"></i>
                        </div>
                        <div className="stat-info">
                            <h3>{stats.pendingCertificates}</h3>
                            <p>Pending Certificates</p>
                            <span className="stat-change">
                                Awaiting generation
                            </span>
                        </div>
                    </div>
                </div>

                <div className="dashboard-grid">
                    {/* Recent Registrations */}
                    <div className="dashboard-card">
                        <div className="card-header-admin">
                            <h2>Recent Registrations</h2>
                            <a href="/admin/participants" className="view-all-link">View All</a>
                        </div>
                        <div className="table-container">
                            <table className="table">
                                <thead>
                                    <tr>
                                        <th>Name</th>
                                        <th>Event</th>
                                        <th>Date</th>
                                        <th>Status</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {recentRegistrations.map(reg => (
                                        <tr key={reg.id}>
                                            <td><strong>{reg.name}</strong></td>
                                            <td>{reg.event}</td>
                                            <td>{new Date(reg.date).toLocaleDateString()}</td>
                                            <td>
                                                <span className={`badge ${reg.status === 'Confirmed' ? 'badge-success' : 'badge-warning'}`}>
                                                    {reg.status}
                                                </span>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    </div>

                    {/* Upcoming Events */}
                    <div className="dashboard-card">
                        <div className="card-header-admin">
                            <h2>Upcoming Events</h2>
                            <a href="/admin/events" className="view-all-link">View All</a>
                        </div>
                        <div className="upcoming-events-list">
                            {upcomingEvents.map(event => (
                                <div key={event.id} className="upcoming-event-item">
                                    <div className="event-icon-wrapper">
                                        <i className="fas fa-calendar-check"></i>
                                    </div>
                                    <div className="event-info-wrapper">
                                        <h4>{event.title}</h4>
                                        <p>{new Date(event.date).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}</p>
                                    </div>
                                    <div className="event-registrations">
                                        <span className="reg-count">{event.registrations}</span>
                                        <span className="reg-label">Registrations</span>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default Dashboard;
