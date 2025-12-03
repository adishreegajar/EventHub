import AdminSidebar from '../../components/AdminSidebar';
import '../admin/Dashboard.css';

function Events() {
    return (
        <div className="admin-layout">
            <AdminSidebar />
            <div className="admin-content">
                <div className="admin-header">
                    <div>
                        <h1>Event Management</h1>
                        <p>Create, edit, and manage all events</p>
                    </div>
                    <div className="admin-header-actions">
                        <button className="btn btn-primary">
                            <i className="fas fa-plus"></i>
                            Add New Event
                        </button>
                    </div>
                </div>

                <div className="dashboard-card">
                    <div className="table-container">
                        <table className="table table-striped">
                            <thead>
                                <tr>
                                    <th>Event Name</th>
                                    <th>Date</th>
                                    <th>Registrations</th>
                                    <th>Status</th>
                                    <th>Actions</th>
                                </tr>
                            </thead>
                            <tbody>
                                <tr>
                                    <td><strong>Tech Fest 2025</strong></td>
                                    <td>Feb 12, 2025</td>
                                    <td>150 / 200</td>
                                    <td><span className="badge badge-success">Open</span></td>
                                    <td>
                                        <button className="btn btn-secondary btn-sm">
                                            <i className="fas fa-edit"></i> Edit
                                        </button>
                                        <button className="btn btn-danger btn-sm">
                                            <i className="fas fa-trash"></i> Delete
                                        </button>
                                    </td>
                                </tr>
                                <tr>
                                    <td><strong>AI & ML Workshop</strong></td>
                                    <td>Feb 15, 2025</td>
                                    <td>45 / 50</td>
                                    <td><span className="badge badge-success">Open</span></td>
                                    <td>
                                        <button className="btn btn-secondary btn-sm">
                                            <i className="fas fa-edit"></i> Edit
                                        </button>
                                        <button className="btn btn-danger btn-sm">
                                            <i className="fas fa-trash"></i> Delete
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

export default Events;
