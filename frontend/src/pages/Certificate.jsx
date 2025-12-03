import { useState } from 'react';
import './Certificate.css';

const API_URL = 'http://localhost:5000/api';

function Certificate() {
    const [formData, setFormData] = useState({
        email: '',
        regId: ''
    });
    const [certificate, setCertificate] = useState(null);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
        setError('');
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        setLoading(true);
        setError('');

        // Call backend API to verify certificate
        fetch(`${API_URL}/certificates/find`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({
                email: formData.email,
                regId: formData.regId
            })
        })
            .then(res => res.json())
            .then(data => {
                if (data.success) {
                    const cert = data.data.certificate;
                    const reg = data.data.registration;

                    setCertificate({
                        name: cert.participantName,
                        event: cert.eventName || reg.event.title,
                        date: cert.eventDate || reg.event.date,
                        regId: formData.regId,
                        certificateId: cert.certificateId
                    });
                } else {
                    setError(data.message || 'No certificate found. Please verify your details or contact support.');
                }
                setLoading(false);
            })
            .catch(error => {
                console.error('Error:', error);
                setError('Failed to connect to server. Please try again later.');
                setLoading(false);
            });
    };

    const downloadCertificate = () => {
        // This would generate and download a PDF certificate
        alert('Certificate download functionality will be implemented with PDF generation');
    };

    return (
        <div className="certificate-page">
            <div className="certificate-page-header">
                <div className="container">
                    <h1>Download Your Certificate</h1>
                    <p>Enter your registered email and registration ID to retrieve your certificate</p>
                </div>
            </div>

            <div className="container-narrow">
                {!certificate ? (
                    <div className="certificate-card">
                        <form onSubmit={handleSubmit}>
                            <div className="form-group">
                                <label className="form-label">
                                    <i className="fas fa-envelope"></i>
                                    Email Address
                                </label>
                                <input
                                    type="email"
                                    name="email"
                                    className="form-input"
                                    placeholder="your.email@example.com"
                                    value={formData.email}
                                    onChange={handleChange}
                                    required
                                />
                            </div>

                            <div className="form-group">
                                <label className="form-label">
                                    <i className="fas fa-id-card"></i>
                                    Registration ID
                                </label>
                                <input
                                    type="text"
                                    name="regId"
                                    className="form-input"
                                    placeholder="REG123456789"
                                    value={formData.regId}
                                    onChange={handleChange}
                                    required
                                />
                            </div>

                            {error && (
                                <div className="error-message">
                                    <i className="fas fa-exclamation-circle"></i>
                                    <span>{error}</span>
                                </div>
                            )}

                            <button
                                type="submit"
                                className="btn btn-primary btn-lg"
                                style={{ width: '100%' }}
                                disabled={loading}
                            >
                                {loading ? (
                                    <>
                                        <div className="spinner" style={{ width: '20px', height: '20px', borderWidth: '2px' }}></div>
                                        Searching...
                                    </>
                                ) : (
                                    <>
                                        <i className="fas fa-search"></i>
                                        Find My Certificate
                                    </>
                                )}
                            </button>
                        </form>

                        <div className="help-section">
                            <h3>Need Help?</h3>
                            <ul>
                                <li>
                                    <i className="fas fa-check-circle"></i>
                                    Make sure you've attended the event
                                </li>
                                <li>
                                    <i className="fas fa-check-circle"></i>
                                    Use the email address you registered with
                                </li>
                                <li>
                                    <i className="fas fa-check-circle"></i>
                                    Check your email for the registration ID
                                </li>
                                <li>
                                    <i className="fas fa-check-circle"></i>
                                    Certificates are generated within 7 days after the event
                                </li>
                            </ul>
                            <p className="help-contact">
                                Still having issues? <a href="mailto:support@eventhub.com">Contact Support</a>
                            </p>
                        </div>
                    </div>
                ) : (
                    <div className="certificate-result">
                        <div className="success-icon">
                            <i className="fas fa-check-circle"></i>
                        </div>
                        <h2>Certificate Found!</h2>

                        <div className="certificate-preview">
                            <div className="certificate-content">
                                <div className="cert-header">
                                    <i className="fas fa-award"></i>
                                    <h3>Certificate of Participation</h3>
                                </div>
                                <div className="cert-body">
                                    <p className="cert-text">This is to certify that</p>
                                    <h2 className="cert-name">{certificate.name}</h2>
                                    <p className="cert-text">has successfully participated in</p>
                                    <h3 className="cert-event">{certificate.event}</h3>
                                    <p className="cert-date">held on {new Date(certificate.date).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}</p>
                                </div>
                                <div className="cert-footer">
                                    <div className="cert-id">Certificate ID: {certificate.certificateId}</div>
                                    <div className="cert-qr">
                                        <div className="qr-placeholder">
                                            <i className="fas fa-qrcode"></i>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>

                        <div className="certificate-actions">
                            <button onClick={downloadCertificate} className="btn btn-primary btn-lg">
                                <i className="fas fa-download"></i>
                                Download Certificate (PDF)
                            </button>
                            <button onClick={() => setCertificate(null)} className="btn btn-secondary">
                                <i className="fas fa-arrow-left"></i>
                                Search Another
                            </button>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
}

export default Certificate;
