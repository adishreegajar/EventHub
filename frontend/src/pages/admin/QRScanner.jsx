import { useState } from 'react';
import AdminSidebar from '../../components/AdminSidebar';
import '../admin/Dashboard.css';
import './QRScanner.css';

function QRScanner() {
    const [scanLog, setScanLog] = useState([
        { time: '10:30 AM', regId: 'REG1234567', name: 'John Doe', status: 'Valid' },
        { time: '10:28 AM', regId: 'REG1234568', name: 'Jane Smith', status: 'Valid' },
        { time: '10:25 AM', regId: 'REG1234569', name: 'Mike Johnson', status: 'Invalid' }
    ]);

    return (
        <div className="admin-layout">
            <AdminSidebar />
            <div className="admin-content">
                <div className="admin-header">
                    <div>
                        <h1>QR Code Scanner</h1>
                        <p>Scan participant QR codes for event entry</p>
                    </div>
                </div>

                <div className="scanner-grid">
                    <div className="dashboard-card">
                        <h2>Camera Preview</h2>
                        <div className="camera-preview">
                            <div className="camera-placeholder">
                                <i className="fas fa-camera"></i>
                                <p>Camera will appear here</p>
                                <button className="btn btn-primary">
                                    <i className="fas fa-video"></i>
                                    Start Camera
                                </button>
                            </div>
                        </div>
                    </div>

                    <div className="dashboard-card">
                        <h2>Scan Log</h2>
                        <div className="scan-log">
                            {scanLog.map((entry, index) => (
                                <div key={index} className="scan-entry">
                                    <div className="scan-time">{entry.time}</div>
                                    <div className="scan-details">
                                        <strong>{entry.name}</strong>
                                        <span className="scan-reg-id">{entry.regId}</span>
                                    </div>
                                    <span className={`badge ${entry.status === 'Valid' ? 'badge-success' : 'badge-danger'}`}>
                                        {entry.status}
                                    </span>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default QRScanner;
