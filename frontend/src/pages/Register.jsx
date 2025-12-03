import { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { QRCodeSVG } from 'qrcode.react';
import './Register.css';

const API_URL = 'http://localhost:5000/api';

function Register() {
    const { eventId } = useParams();
    const navigate = useNavigate();
    const [step, setStep] = useState('form'); // 'form' or 'success'
    const [event, setEvent] = useState(null);
    const [loading, setLoading] = useState(true);
    const [submitting, setSubmitting] = useState(false);
    const [error, setError] = useState(null);
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        phone: '',
        college: '',
        department: '',
        year: '',
        paymentMode: 'free'
    });
    const [registrationData, setRegistrationData] = useState(null);

    useEffect(() => {
        // Fetch event details from API
        const fetchEvent = async () => {
            try {
                setLoading(true);
                setError(null);
                const response = await fetch(`${API_URL}/events/${eventId}`);
                const data = await response.json();

                if (data.success) {
                    setEvent(data.data);
                } else {
                    setError('Event not found');
                }
            } catch (err) {
                console.error('Error fetching event:', err);
                setError('Failed to load event details');
            } finally {
                setLoading(false);
            }
        };

        if (eventId) {
            fetchEvent();
        }
    }, [eventId]);

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setSubmitting(true);
        setError(null);

        try {
            // Submit registration to backend
            const response = await fetch(`${API_URL}/registrations`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({
                    eventId: eventId,
                    ...formData
                })
            });

            const data = await response.json();

            if (data.success) {
                // Registration successful
                const reg = data.data.registration;
                setRegistrationData({
                    regId: reg.registrationId,
                    name: reg.name,
                    email: reg.email,
                    event: event.title,
                    eventId: eventId,
                    qrCode: data.data.qrCode,  // QR code from backend
                    date: reg.createdAt
                });
                setStep('success');
            } else {
                setError(data.message || 'Registration failed');
            }
        } catch (err) {
            console.error('Error submitting registration:', err);
            setError('Failed to submit registration. Please try again.');
        } finally {
            setSubmitting(false);
        }
    };

    const downloadQRCode = () => {
        const svg = document.getElementById('qr-code');
        const svgData = new XMLSerializer().serializeToString(svg);
        const canvas = document.createElement('canvas');
        const ctx = canvas.getContext('2d');
        const img = new Image();

        img.onload = () => {
            canvas.width = img.width;
            canvas.height = img.height;
            ctx.drawImage(img, 0, 0);
            const pngFile = canvas.toDataURL('image/png');

            const downloadLink = document.createElement('a');
            downloadLink.download = `QR-${registrationData.regId}.png`;
            downloadLink.href = pngFile;
            downloadLink.click();
        };

        img.src = 'data:image/svg+xml;base64,' + btoa(svgData);
    };

    const formatDate = (dateString) => {
        const date = new Date(dateString);
        return date.toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' });
    };

    if (loading) {
        return (
            <div className="loading-container">
                <div className="spinner"></div>
                <p>Loading event details...</p>
            </div>
        );
    }

    if (error && !event) {
        return (
            <div className="error-container">
                <i className="fas fa-exclamation-circle"></i>
                <h2>Error Loading Event</h2>
                <p>{error}</p>
                <Link to="/events" className="btn btn-primary">Back to Events</Link>
            </div>
        );
    }

    if (!event) {
        return (
            <div className="loading-container">
                <div className="spinner"></div>
            </div>
        );
    }

    if (step === 'success' && registrationData) {
        return (
            <div className="register-page">
                <div className="container-narrow">
                    <div className="success-card">
                        {/* Confetti Animation */}
                        {[...Array(10)].map((_, i) => (
                            <div key={i} className="confetti"></div>
                        ))}

                        <div className="success-icon">
                            <i className="fas fa-check-circle"></i>
                        </div>
                        <h1>Registration Successful!</h1>
                        <p className="success-subtitle">Show this QR code at the event entry</p>

                        <div className="qr-code-container">
                            {registrationData.qrCode ? (
                                <img
                                    src={registrationData.qrCode}
                                    alt="Registration QR Code"
                                    style={{ width: '256px', height: '256px' }}
                                />
                            ) : (
                                <QRCodeSVG
                                    id="qr-code"
                                    value={registrationData.regId}
                                    size={256}
                                    level="H"
                                    includeMargin={true}
                                />
                            )}
                        </div>

                        <div className="registration-details">
                            <div className="detail-row">
                                <span className="detail-label">Name:</span>
                                <span className="detail-value">{registrationData.name}</span>
                            </div>
                            <div className="detail-row">
                                <span className="detail-label">Event:</span>
                                <span className="detail-value">{registrationData.event}</span>
                            </div>
                            <div className="detail-row">
                                <span className="detail-label">Registration ID:</span>
                                <span className="detail-value">{registrationData.regId}</span>
                            </div>
                            <div className="detail-row">
                                <span className="detail-label">Email:</span>
                                <span className="detail-value">{registrationData.email}</span>
                            </div>
                        </div>

                        <div className="success-actions">
                            <button onClick={downloadQRCode} className="btn btn-primary">
                                <i className="fas fa-download"></i>
                                Download QR Code
                            </button>
                            <button onClick={() => window.print()} className="btn btn-secondary">
                                <i className="fas fa-print"></i>
                                Print
                            </button>
                        </div>

                        <div className="success-note">
                            <i className="fas fa-info-circle"></i>
                            <p>A confirmation email with your QR code has been sent to <strong>{registrationData.email}</strong></p>
                        </div>
                    </div>
                </div>
            </div>
        );
    }

    return (
        <div className="register-page">
            <div className="container-narrow">
                <div className="register-header">
                    <Link to={`/events/${eventId}`} className="back-link">
                        <i className="fas fa-arrow-left"></i> Back to Event Details
                    </Link>
                    <h1>Register for {event.title}</h1>
                    <p>Fill in your details to complete registration</p>
                    <div className="event-info-banner">
                        <div className="info-item">
                            <i className="fas fa-calendar"></i>
                            <span>{formatDate(event.date)}</span>
                        </div>
                        <div className="info-item">
                            <i className="fas fa-location-dot"></i>
                            <span>{event.location}</span>
                        </div>
                        <div className="info-item">
                            <span className={`badge badge-${event.category === 'Fest' ? 'primary' : event.category === 'Workshop' ? 'warning' : 'danger'}`}>
                                {event.category}
                            </span>
                        </div>
                    </div>
                </div>

                <div className="register-card">
                    <form onSubmit={handleSubmit}>
                        <div className="form-group">
                            <label className="form-label">Full Name *</label>
                            <input
                                type="text"
                                name="name"
                                className="form-input"
                                placeholder="Enter your full name"
                                value={formData.name}
                                onChange={handleChange}
                                required
                            />
                        </div>

                        <div className="form-group">
                            <label className="form-label">Email Address *</label>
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
                            <label className="form-label">Phone Number *</label>
                            <input
                                type="tel"
                                name="phone"
                                className="form-input"
                                placeholder="+91 1234567890"
                                value={formData.phone}
                                onChange={handleChange}
                                required
                            />
                        </div>

                        <div className="form-group">
                            <label className="form-label">College / Institution *</label>
                            <input
                                type="text"
                                name="college"
                                className="form-input"
                                placeholder="Enter your college name"
                                value={formData.college}
                                onChange={handleChange}
                                required
                            />
                        </div>

                        <div className="form-row">
                            <div className="form-group">
                                <label className="form-label">Department *</label>
                                <select
                                    name="department"
                                    className="form-select"
                                    value={formData.department}
                                    onChange={handleChange}
                                    required
                                >
                                    <option value="">Select Department</option>
                                    <option value="CSE">Computer Science</option>
                                    <option value="IT">Information Technology</option>
                                    <option value="ECE">Electronics & Communication</option>
                                    <option value="Mechanical">Mechanical Engineering</option>
                                    <option value="Civil">Civil Engineering</option>
                                    <option value="Other">Other</option>
                                </select>
                            </div>

                            <div className="form-group">
                                <label className="form-label">Year *</label>
                                <select
                                    name="year"
                                    className="form-select"
                                    value={formData.year}
                                    onChange={handleChange}
                                    required
                                >
                                    <option value="">Select Year</option>
                                    <option value="1">1st Year</option>
                                    <option value="2">2nd Year</option>
                                    <option value="3">3rd Year</option>
                                    <option value="4">4th Year</option>
                                </select>
                            </div>
                        </div>

                        <div className="form-group">
                            <label className="form-label">Payment Mode</label>
                            <select
                                name="paymentMode"
                                className="form-select"
                                value={formData.paymentMode}
                                onChange={handleChange}
                            >
                                <option value="free">Free Event</option>
                                <option value="online">Online Payment</option>
                                <option value="offline">Pay at Venue</option>
                            </select>
                        </div>

                        <div className="form-note">
                            <i className="fas fa-shield-halved"></i>
                            <p>Your information is secure and will only be used for event registration purposes.</p>
                        </div>

                        {error && (
                            <div className="error-message" style={{ marginBottom: '1rem' }}>
                                <i className="fas fa-exclamation-circle"></i>
                                <span>{error}</span>
                            </div>
                        )}

                        <button
                            type="submit"
                            className="btn btn-primary btn-lg"
                            style={{ width: '100%' }}
                            disabled={submitting}
                        >
                            {submitting ? (
                                <>
                                    <div className="spinner" style={{ width: '20px', height: '20px', borderWidth: '2px' }}></div>
                                    Submitting...
                                </>
                            ) : (
                                <>
                                    <i className="fas fa-check-circle"></i>
                                    Complete Registration
                                </>
                            )}
                        </button>
                    </form>
                </div>
            </div>
        </div>
    );
}

export default Register;
