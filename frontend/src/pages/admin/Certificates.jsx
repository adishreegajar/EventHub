import AdminSidebar from '../../components/AdminSidebar';
import '../admin/Dashboard.css';

function Certificates() {
    return (
        <div className="admin-layout">
            <AdminSidebar />
            <div className="admin-content">
                <div className="admin-header">
                    <div>
                        <h1>Certificate Management</h1>
                        <p>Upload templates and generate certificates</p>
                    </div>
                    <div className="admin-header-actions">
                        <button className="btn btn-secondary">
                            <i className="fas fa-upload"></i>
                            Upload Template
                        </button>
                        <button className="btn btn-primary">
                            <i className="fas fa-file-pdf"></i>
                            Generate Certificates
                        </button>
                    </div>
                </div>

                <div className="stats-grid" style={{ gridTemplateColumns: 'repeat(3, 1fr)', marginBottom: 'var(--spacing-2xl)' }}>
                    <div className="stat-card-admin">
                        <div className="stat-icon" style={{ background: 'linear-gradient(135deg, #22C55E 0%, #16A34A 100%)' }}>
                            <i className="fas fa-check-circle"></i>
                        </div>
                        <div className="stat-info">
                            <h3>3,891</h3>
                            <p>Generated</p>
                        </div>
                    </div>

                    <div className="stat-card-admin">
                        <div className="stat-icon" style={{ background: 'linear-gradient(135deg, #F59E0B 0%, #D97706 100%)' }}>
                            <i className="fas fa-clock"></i>
                        </div>
                        <div className="stat-info">
                            <h3>156</h3>
                            <p>Pending</p>
                        </div>
                    </div>

                    <div className="stat-card-admin">
                        <div className="stat-icon" style={{ background: 'linear-gradient(135deg, #3B82F6 0%, #2563EB 100%)' }}>
                            <i className="fas fa-download"></i>
                        </div>
                        <div className="stat-info">
                            <h3>2,450</h3>
                            <p>Downloaded</p>
                        </div>
                    </div>
                </div>

                <div className="dashboard-card">
                    <h2 style={{ marginBottom: 'var(--spacing-xl)' }}>Recent Certificates</h2>
                    <div className="table-container">
                        <table className="table table-striped">
                            <thead>
                                <tr>
                                    <th>Participant</th>
                                    <th>Event</th>
                                    <th>Certificate ID</th>
                                    <th>Generated On</th>
                                    <th>Status</th>
                                    <th>Actions</th>
                                </tr>
                            </thead>
                            <tbody>
                                <tr>
                                    <td><strong>John Doe</strong></td>
                                    <td>Tech Fest 2025</td>
                                    <td>CERT1234567</td>
                                    <td>Feb 13, 2025</td>
                                    <td><span className="badge badge-success">Generated</span></td>
                                    <td>
                                        <button className="btn btn-secondary btn-sm">
                                            <i className="fas fa-download"></i> Download
                                        </button>
                                    </td>
                                </tr>
                                <tr>
                                    <td><strong>Jane Smith</strong></td>
                                    <td>AI Workshop</td>
                                    <td>CERT1234568</td>
                                    <td>Feb 16, 2025</td>
                                    <td><span className="badge badge-success">Generated</span></td>
                                    <td>
                                        <button className="btn btn-secondary btn-sm">
                                            <i className="fas fa-download"></i> Download
                                        </button>
                                    </td>
                                </tr>
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default Certificates;
