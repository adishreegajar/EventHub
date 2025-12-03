import AdminSidebar from '../../components/AdminSidebar';
import '../admin/Dashboard.css';

function Participants() {
    return (
        <div className="admin-layout">
            <AdminSidebar />
            <div className="admin-content">
                <div className="admin-header">
                    <div>
                        <h1>Participant Management</h1>
                        <p>View and manage all registered participants</p>
                    </div>
                    <div className="admin-header-actions">
                        <button className="btn btn-secondary">
                            <i className="fas fa-download"></i>
                            Export CSV
                        </button>
                    </div>
                </div>

                <div className="dashboard-card">
                    <div className="table-container">
                        <table className="table table-striped">
                            <thead>
                                <tr>
                                    <th>Name</th>
                                    <th>Email</th>
                                    <th>Event</th>
                                    <th>Reg ID</th>
                                    <th>Status</th>
                                    <th>Actions</th>
                                </tr>
                            </thead>
                            <tbody>
                                <tr>
                                    <td><strong>John Doe</strong></td>
                                    <td>john@example.com</td>
                                    <td>Tech Fest 2025</td>
                                    <td>REG1234567</td>
                                    <td><span className="badge badge-success">Confirmed</span></td>
                                    <td>
                                        <button className="btn btn-secondary btn-sm">
                                            <i className="fas fa-eye"></i> View
                                        </button>
                                    </td>
                                </tr>
                                <tr>
                                    <td><strong>Jane Smith</strong></td>
                                    <td>jane@example.com</td>
                                    <td>AI Workshop</td>
                                    <td>REG1234568</td>
                                    <td><span className="badge badge-success">Confirmed</span></td>
                                    <td>
                                        <button className="btn btn-secondary btn-sm">
                                            <i className="fas fa-eye"></i> View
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

export default Participants;
