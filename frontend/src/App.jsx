import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';
import Login from './pages/Login';
import Signup from './pages/Signup';
import Events from './pages/Events';
import EventDetails from './pages/EventDetails';
import Register from './pages/Register';
import Schedule from './pages/Schedule';
import Certificate from './pages/Certificate';
import AdminLogin from './pages/admin/AdminLogin';
import AdminDashboard from './pages/admin/Dashboard';
import AdminEvents from './pages/admin/Events';
import AdminParticipants from './pages/admin/Participants';
import AdminQRScanner from './pages/admin/QRScanner';
import AdminCertificates from './pages/admin/Certificates';

function App() {
    return (
        <AuthProvider>
            <Router>
                <div className="app">
                    <Navbar />
                    <main>
                        <Routes>
                            <Route path="/login" element={<Login />} />
                            <Route path="/signup" element={<Signup />} />
                            <Route path="/" element={<Home />} />
                            <Route path="/events" element={<Events />} />
                            <Route path="/events/:id" element={<EventDetails />} />
                            <Route path="/register/:eventId" element={<Register />} />
                            <Route path="/schedule" element={<Schedule />} />
                            <Route path="/certificate" element={<Certificate />} />

                            {/* Admin Routes */}
                            <Route path="/admin" element={<AdminLogin />} />
                            <Route path="/admin/dashboard" element={<AdminDashboard />} />
                            <Route path="/admin/events" element={<AdminEvents />} />
                            <Route path="/admin/participants" element={<AdminParticipants />} />
                            <Route path="/admin/qr-scanner" element={<AdminQRScanner />} />
                            <Route path="/admin/certificates" element={<AdminCertificates />} />
                        </Routes>
                    </main>
                    <Footer />
                </div>
            </Router>
        </AuthProvider>
    );
}

export default App;
