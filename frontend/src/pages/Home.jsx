import { Link } from 'react-router-dom';
import { useState, useEffect } from 'react';
import './Home.css';

function Home() {
    const [upcomingEvents, setUpcomingEvents] = useState([
        {
            id: 1,
            title: 'Tech Fest 2025',
            date: '2025-02-12',
            time: '10:00 AM - 6:00 PM',
            location: 'Main Auditorium',
            category: 'Fest',
            image: '/event-placeholder.jpg',
            registrationOpen: true
        },
        {
            id: 2,
            title: 'AI & ML Workshop',
            date: '2025-02-15',
            time: '2:00 PM - 5:00 PM',
            location: 'Lab 3',
            category: 'Workshop',
            image: '/event-placeholder.jpg',
            registrationOpen: true
        },
        {
            id: 3,
            title: 'Hackathon 2025',
            date: '2025-02-18',
            time: '9:00 AM - 9:00 PM',
            location: 'Computer Lab',
            category: 'Competition',
            image: '/event-placeholder.jpg',
            registrationOpen: true
        },
        {
            id: 4,
            title: 'Web Development Bootcamp',
            date: '2025-02-20',
            time: '10:00 AM - 4:00 PM',
            location: 'Seminar Hall',
            category: 'Workshop',
            image: '/event-placeholder.jpg',
            registrationOpen: true
        },
        {
            id: 5,
            title: 'Cultural Fest',
            date: '2025-02-25',
            time: '5:00 PM - 10:00 PM',
            location: 'Open Ground',
            category: 'Fest',
            image: '/event-placeholder.jpg',
            registrationOpen: true
        },
        {
            id: 6,
            title: 'Robotics Competition',
            date: '2025-03-01',
            time: '11:00 AM - 5:00 PM',
            location: 'Engineering Block',
            category: 'Competition',
            image: '/event-placeholder.jpg',
            registrationOpen: true
        },
        {
            id: 7,
            title: 'Data Science Summit',
            date: '2025-03-05',
            time: '9:00 AM - 3:00 PM',
            location: 'Conference Hall',
            category: 'Workshop',
            image: '/event-placeholder.jpg',
            registrationOpen: true
        },
        {
            id: 8,
            title: 'Gaming Tournament',
            date: '2025-03-08',
            time: '12:00 PM - 8:00 PM',
            location: 'Gaming Arena',
            category: 'Competition',
            image: '/event-placeholder.jpg',
            registrationOpen: true
        },
        {
            id: 9,
            title: 'Startup Pitch Competition',
            date: '2025-03-12',
            time: '10:00 AM - 5:00 PM',
            location: 'Innovation Center',
            category: 'Competition',
            image: '/event-placeholder.jpg',
            registrationOpen: true
        },
        {
            id: 10,
            title: 'Photography Workshop',
            date: '2025-03-15',
            time: '2:00 PM - 6:00 PM',
            location: 'Media Lab',
            category: 'Workshop',
            image: '/event-placeholder.jpg',
            registrationOpen: true
        },
        {
            id: 11,
            title: 'Annual Sports Day',
            date: '2025-03-20',
            time: '8:00 AM - 6:00 PM',
            location: 'Sports Complex',
            category: 'Fest',
            image: '/event-placeholder.jpg',
            registrationOpen: true
        },
        {
            id: 12,
            title: 'Cybersecurity Workshop',
            date: '2025-03-25',
            time: '1:00 PM - 5:00 PM',
            location: 'IT Lab',
            category: 'Workshop',
            image: '/event-placeholder.jpg',
            registrationOpen: true
        }
    ]);

    const features = [
        {
            icon: 'fa-pen-to-square',
            title: 'Online Registration',
            description: 'Quick and easy registration process for all events with instant confirmation.'
        },
        {
            icon: 'fa-qrcode',
            title: 'QR Code Entry',
            description: 'Secure QR code-based entry system for seamless event check-in.'
        },
        {
            icon: 'fa-calendar-check',
            title: 'Event Schedule',
            description: 'Comprehensive event calendar with filters and reminders.'
        },
        {
            icon: 'fa-file-signature',
            title: 'Auto Certificate Generation',
            description: 'Automated certificate generation and distribution for participants.'
        },
        {
            icon: 'fa-chart-line',
            title: 'Organizer Dashboard',
            description: 'Powerful dashboard for event organizers to manage everything.'
        },
        {
            icon: 'fa-shield-halved',
            title: 'Secure & Reliable',
            description: 'Enterprise-grade security and reliability for all your events.'
        }
    ];

    const formatDate = (dateString) => {
        const date = new Date(dateString);
        return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
    };

    return (
        <div className="home">
            {/* Hero Section */}
            <section className="hero">
                <div className="container">
                    <div className="hero-content">
                        <div className="hero-left">
                            <h1 className="hero-title">
                                Manage College Events <span className="text-gradient">Seamlessly</span>
                            </h1>
                            <p className="hero-subtitle">
                                Centralized platform for event registration, QR-based entry, and certificate generation.
                            </p>
                            <div className="hero-buttons">
                                <Link to="/events" className="btn btn-primary btn-lg">
                                    <i className="fas fa-calendar-days"></i>
                                    View All Events
                                </Link>
                                <Link to="/events" className="btn btn-secondary btn-lg">
                                    <i className="fas fa-user-plus"></i>
                                    Register Now
                                </Link>
                            </div>
                        </div>
                        <div className="hero-right">
                            <div className="stats-panel">
                                <div className="stat-card">
                                    <i className="fas fa-calendar-days"></i>
                                    <div className="stat-content">
                                        <h3>150+</h3>
                                        <p>Total Events</p>
                                    </div>
                                </div>
                                <div className="stat-card">
                                    <i className="fas fa-users"></i>
                                    <div className="stat-content">
                                        <h3>5000+</h3>
                                        <p>Participants</p>
                                    </div>
                                </div>
                                <div className="stat-card">
                                    <i className="fas fa-map-pin"></i>
                                    <div className="stat-content">
                                        <h3>12</h3>
                                        <p>Upcoming Events</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Upcoming Events Section */}
            <section className="section upcoming-events">
                <div className="container">
                    <div className="section-header text-center">
                        <h2>Upcoming Events</h2>
                        <p className="text-muted">Don't miss out on these exciting events</p>
                    </div>
                    <div className="grid grid-3">
                        {upcomingEvents.map(event => (
                            <div key={event.id} className="event-card">
                                <div className="event-image">
                                    <div className="event-image-placeholder">
                                        <i className="fas fa-calendar-days"></i>
                                    </div>
                                    {event.registrationOpen && (
                                        <span className="badge badge-success event-badge">Registration Open</span>
                                    )}
                                </div>
                                <div className="event-content">
                                    <div className="event-header">
                                        <h3 className="event-title">{event.title}</h3>
                                        <span className={`badge badge-${event.category === 'Fest' ? 'primary' : event.category === 'Workshop' ? 'warning' : 'danger'}`}>
                                            {event.category}
                                        </span>
                                    </div>
                                    <div className="event-details">
                                        <div className="event-detail">
                                            <i className="fas fa-calendar"></i>
                                            <span>{formatDate(event.date)}</span>
                                        </div>
                                        <div className="event-detail">
                                            <i className="fas fa-clock"></i>
                                            <span>{event.time}</span>
                                        </div>
                                        <div className="event-detail">
                                            <i className="fas fa-location-dot"></i>
                                            <span>{event.location}</span>
                                        </div>
                                    </div>
                                    <div className="event-actions">
                                        <Link to={`/events/${event.id}`} className="btn btn-secondary btn-sm">
                                            View Details
                                        </Link>
                                        <Link to={`/register/${event.id}`} className="btn btn-primary btn-sm">
                                            Register
                                        </Link>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                    <div className="text-center mt-xl">
                        <Link to="/events" className="btn btn-primary">
                            View All Events
                            <i className="fas fa-arrow-right"></i>
                        </Link>
                    </div>
                </div>
            </section>

            {/* Features Section */}
            <section className="section features-section">
                <div className="container">
                    <div className="section-header text-center">
                        <h2>Why Choose EventHub?</h2>
                        <p className="text-muted">Everything you need to manage college events efficiently</p>
                    </div>
                    <div className="grid grid-3">
                        {features.map((feature, index) => (
                            <div key={index} className="feature-card">
                                <div className="feature-icon">
                                    <i className={`fas ${feature.icon}`}></i>
                                </div>
                                <h3 className="feature-title">{feature.title}</h3>
                                <p className="feature-description">{feature.description}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>
        </div>
    );
}

export default Home;
