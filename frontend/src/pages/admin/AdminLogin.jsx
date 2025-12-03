import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './AdminLogin.css';

function AdminLogin() {
    const navigate = useNavigate();
    const [formData, setFormData] = useState({
        email: '',
        password: ''
    });
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
        setError('');
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        setError('');

        // Mock authentication - replace with actual API call
        setTimeout(() => {
            if (formData.email === 'admin@eventhub.com' && formData.password === 'admin123') {
                // Store auth token (mock)
                localStorage.setItem('adminToken', 'mock-admin-token');
                localStorage.setItem('adminUser', JSON.stringify({ email: formData.email, role: 'admin' }));
                navigate('/admin/dashboard');
            } else {
                setError('Invalid email or password');
                setLoading(false);
            }
        }, 1000);
    };

    return (
        <div className="admin-login-page">
            <div className="login-container">
                <div className="login-card">
                    <div className="login-header">
                        <div className="admin-icon">
                            <i className="fas fa-shield-halved"></i>
                        </div>
                        <h1>Admin Login</h1>
                        <p>Access the EventHub admin panel</p>
                    </div>

                    {error && (
                        <div className="error-alert">
                            <i className="fas fa-exclamation-circle"></i>
                            <span>{error}</span>
                        </div>
                    )}

                    <form onSubmit={handleSubmit} className="login-form">
                        <div className="form-group">
                            <label className="form-label">
                                <i className="fas fa-envelope"></i>
                                Email Address
                            </label>
                            <input
                                type="email"
                                name="email"
                                className="form-input"
                                placeholder="admin@eventhub.com"
                                value={formData.email}
                                onChange={handleChange}
                                required
                            />
                        </div>

                        <div className="form-group">
                            <label className="form-label">
                                <i className="fas fa-lock"></i>
                                Password
                            </label>
                            <input
                                type="password"
                                name="password"
                                className="form-input"
                                placeholder="Enter your password"
                                value={formData.password}
                                onChange={handleChange}
                                required
                            />
                        </div>

                        <div className="form-footer">
                            <label className="checkbox-label">
                                <input type="checkbox" />
                                <span>Remember me</span>
                            </label>
                            <a href="#" className="forgot-link">Forgot password?</a>
                        </div>

                        <button
                            type="submit"
                            className="btn btn-primary btn-lg"
                            disabled={loading}
                            style={{ width: '100%' }}
                        >
                            {loading ? (
                                <>
                                    <i className="fas fa-spinner fa-spin"></i>
                                    Logging in...
                                </>
                            ) : (
                                <>
                                    <i className="fas fa-sign-in-alt"></i>
                                    Login to Dashboard
                                </>
                            )}
                        </button>
                    </form>

                    <div className="login-note">
                        <i className="fas fa-info-circle"></i>
                        <p>Demo credentials: admin@eventhub.com / admin123</p>
                    </div>
                </div>

                <div className="login-footer">
                    <a href="/" className="back-link">
                        <i className="fas fa-arrow-left"></i>
                        Back to Home
                    </a>
                </div>
            </div>
        </div>
    );
}

export default AdminLogin;
