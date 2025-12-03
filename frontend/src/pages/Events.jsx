import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import './Events.css';

const API_URL = 'http://localhost:5000/api';

function Events() {
    const [events, setEvents] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [selectedCategory, setSelectedCategory] = useState('All');
    const [selectedDepartment, setSelectedDepartment] = useState('All');
    const [selectedStatus, setSelectedStatus] = useState('All');

    // Fetch events from API
    useEffect(() => {
        fetchEvents();
    }, [selectedCategory, selectedDepartment, selectedStatus]);

    const fetchEvents = async () => {
        try {
            setLoading(true);
            setError(null);

            // Build query parameters
            const params = new URLSearchParams();
            if (selectedCategory !== 'All') params.append('category', selectedCategory);
            if (selectedDepartment !== 'All') params.append('department', selectedDepartment);
            if (selectedStatus !== 'All') params.append('status', selectedStatus);

            const response = await fetch(`${API_URL}/events?${params.toString()}`);

            if (!response.ok) {
                throw new Error('Failed to fetch events');
            }

            const data = await response.json();

            if (data.success) {
                setEvents(data.data);
            } else {
                throw new Error(data.message || 'Failed to load events');
            }
        } catch (err) {
            console.error('Error fetching events:', err);
            setError(err.message);
        } finally {
            setLoading(false);
        }
    };

    const formatDate = (dateString) => {
        const date = new Date(dateString);
        return date.toLocaleDateString('en-US', {
            month: 'short',
            day: 'numeric',
            year: 'numeric'
        });
    };

    const getEventGradient = (category) => {
        const gradients = {
            'Fest': 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
            'Workshop': 'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)',
            'Competition': 'linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)'
        };
        return gradients[category] || gradients['Fest'];
    };

    const filteredEvents = events;

    return (
        <div className="events-page">
            <div className="events-page-header">
                <div className="container">
                    <h1>Upcoming Events</h1>
                    <p>Discover and register for exciting events</p>
                </div>
            </div>

            <div className="container">
                <div className="events-filters">
                    <div className="filter-group">
                        <label>Category</label>
                        <select
                            value={selectedCategory}
                            onChange={(e) => setSelectedCategory(e.target.value)}
                        >
                            <option value="All">All Categories</option>
                            <option value="Fest">Fest</option>
                            <option value="Workshop">Workshop</option>
                            <option value="Competition">Competition</option>
                        </select>
                    </div>

                    <div className="filter-group">
                        <label>Department</label>
                        <select
                            value={selectedDepartment}
                            onChange={(e) => setSelectedDepartment(e.target.value)}
                        >
                            <option value="All">All Departments</option>
                            <option value="CSE">CSE</option>
                            <option value="IT">IT</option>
                            <option value="ECE">ECE</option>
                            <option value="All">All</option>
                        </select>
                    </div>

                    <div className="filter-group">
                        <label>Status</label>
                        <select
                            value={selectedStatus}
                            onChange={(e) => setSelectedStatus(e.target.value)}
                        >
                            <option value="All">All Status</option>
                            <option value="Open">Open</option>
                            <option value="Closed">Closed</option>
                        </select>
                    </div>
                </div>

                {loading && (
                    <div className="loading-state">
                        <div className="spinner"></div>
                        <p>Loading events...</p>
                    </div>
                )}

                {error && (
                    <div className="error-state">
                        <i className="fas fa-exclamation-circle"></i>
                        <p>{error}</p>
                        <button onClick={fetchEvents} className="btn btn-primary">
                            Try Again
                        </button>
                    </div>
                )}

                {!loading && !error && filteredEvents.length === 0 && (
                    <div className="empty-state">
                        <i className="fas fa-calendar-times"></i>
                        <h3>No Events Found</h3>
                        <p>No events match your current filters. Try adjusting your selection.</p>
                    </div>
                )}

                {!loading && !error && filteredEvents.length > 0 && (
                    <div className="events-grid">
                        {filteredEvents.map((event) => (
                            <div key={event._id} className="event-card">
                                <div
                                    className="event-image"
                                    style={{ background: getEventGradient(event.category) }}
                                >
                                    <span className="event-category">{event.category}</span>
                                    {event.registrationOpen ? (
                                        <span className="event-status open">Open</span>
                                    ) : (
                                        <span className="event-status closed">Closed</span>
                                    )}
                                </div>
                                <div className="event-content">
                                    <h3>{event.title}</h3>
                                    <p className="event-description">{event.description}</p>
                                    <div className="event-details">
                                        <div className="detail-item">
                                            <i className="fas fa-calendar"></i>
                                            <span>{formatDate(event.date)}</span>
                                        </div>
                                        <div className="detail-item">
                                            <i className="fas fa-clock"></i>
                                            <span>{event.time}</span>
                                        </div>
                                        <div className="detail-item">
                                            <i className="fas fa-map-marker-alt"></i>
                                            <span>{event.location}</span>
                                        </div>
                                        <div className="detail-item">
                                            <i className="fas fa-building"></i>
                                            <span>{event.department}</span>
                                        </div>
                                    </div>
                                    <div className="event-footer">
                                        <div className="seats-info">
                                            <i className="fas fa-users"></i>
                                            <span>{event.seatsLeft} seats left</span>
                                        </div>
                                        <Link to={`/events/${event._id}`} className="btn btn-primary">
                                            View Details
                                        </Link>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
}

export default Events;
