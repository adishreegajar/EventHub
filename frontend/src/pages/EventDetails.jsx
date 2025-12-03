import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import './EventDetails.css';

const API_URL = 'http://localhost:5000/api';

function EventDetails() {
    const { id } = useParams();
    const [event, setEvent] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        const fetchEvent = async () => {
            try {
                setLoading(true);
                setError(null);

                const response = await fetch(`${API_URL}/events/${id}`);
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

        if (id) {
            fetchEvent();
        }
    }, [id]);

    const formatDate = (dateString) => {
        const date = new Date(dateString);
        return date.toLocaleDateString('en-US', {
            weekday: 'long',
            year: 'numeric',
            month: 'long',
            day: 'numeric'
        });
    };

    if (loading) {
        return (
            <div className="loading-container">
                <div className="spinner"></div>
                <p>Loading event details...</p>
            </div>
        );
    }

    if (error) {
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
        return null;
    }

    return (
        <div className="event-details-page">
            {/* Header Banner */}
            <div className="event-details-header">
                <div className="container">
                    <div className="breadcrumb">
                        <Link to="/">Home</Link>
                        <span>/</span>
                        <Link to="/events">Events</Link>
                        <span>/</span>
                        <span>{event.title}</span>
                    </div>
                    <h1>{event.title}</h1>
                    <p className="event-category">{event.category}</p>
                </div>
            </div>

            <div className="container">
                <div className="event-details-content">
                    {/* Main Content */}
                    <div className="event-main">
                        {/* Event Image/Banner */}
                        <div className="event-banner" style={{
                            background: event.category === 'Fest'
                                ? 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)'
                                : event.category === 'Workshop'
                                    ? 'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)'
                                    : 'linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)'
                        }}>
                            <div className="banner-content">
                                <i className="fas fa-calendar-alt"></i>
                                <h2>{event.category}</h2>
                            </div>
                        </div>

                        {/* Description */}
                        <div className="event-section">
                            <h2><i className="fas fa-info-circle"></i> About This Event</h2>
                            <p>{event.fullDescription || event.description}</p>
                        </div>

                        {/* Schedule */}
                        {event.schedule && event.schedule.length > 0 && (
                            <div className="event-section">
                                <h2><i className="fas fa-clock"></i> Event Schedule</h2>
                                <div className="schedule-list">
                                    {event.schedule.map((item, index) => (
                                        <div key={index} className="schedule-item">
                                            <div className="schedule-time">{item.time}</div>
                                            <div className="schedule-activity">{item.activity}</div>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        )}

                        {/* Organizers */}
                        {event.organizers && event.organizers.length > 0 && (
                            <div className="event-section">
                                <h2><i className="fas fa-users"></i> Organizers</h2>
                                <div className="organizers-list">
                                    {event.organizers.map((org, index) => (
                                        <div key={index} className="organizer-card">
                                            <i className="fas fa-user-circle"></i>
                                            <div>
                                                <h4>{org.name}</h4>
                                                <p>{org.role}</p>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        )}

                        {/* Rules */}
                        {event.rules && event.rules.length > 0 && (
                            <div className="event-section">
                                <h2><i className="fas fa-list-check"></i> Rules & Guidelines</h2>
                                <ul className="rules-list">
                                    {event.rules.map((rule, index) => (
                                        <li key={index}>
                                            <i className="fas fa-check-circle"></i>
                                            {rule}
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        )}

                        {/* Prizes */}
                        {event.prizes && event.prizes.length > 0 && (
                            <div className="event-section">
                                <h2><i className="fas fa-trophy"></i> Prizes</h2>
                                <div className="prizes-grid">
                                    {event.prizes.map((prize, index) => (
                                        <div key={index} className="prize-card">
                                            <i className="fas fa-award"></i>
                                            <h4>{prize.position}</h4>
                                            <p>{prize.reward}</p>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        )}
                    </div>

                    {/* Sidebar */}
                    <div className="event-sidebar">
                        {/* Registration Card */}
                        <div className="sidebar-card registration-card">
                            <h3>Registration</h3>
                            <div className="registration-status">
                                {event.registrationOpen ? (
                                    <span className="status-open">
                                        <i className="fas fa-check-circle"></i>
                                        Open
                                    </span>
                                ) : (
                                    <span className="status-closed">
                                        <i className="fas fa-times-circle"></i>
                                        Closed
                                    </span>
                                )}
                            </div>

                            <div className="seats-info">
                                <div className="seats-available">
                                    <span className="seats-number">{event.seatsLeft}</span>
                                    <span className="seats-label">Seats Available</span>
                                </div>
                                <div className="seats-total">
                                    <span>of {event.totalSeats} total</span>
                                </div>
                            </div>

                            {event.registrationOpen && event.seatsLeft > 0 ? (
                                <Link
                                    to={`/register/${event._id}`}
                                    className="btn btn-primary btn-lg"
                                    style={{ width: '100%' }}
                                >
                                    <i className="fas fa-user-plus"></i>
                                    Register Now
                                </Link>
                            ) : (
                                <button
                                    className="btn btn-secondary btn-lg"
                                    disabled
                                    style={{ width: '100%' }}
                                >
                                    Registration Closed
                                </button>
                            )}
                        </div>

                        {/* Event Info Card */}
                        <div className="sidebar-card info-card">
                            <h3>Event Information</h3>

                            <div className="info-item">
                                <i className="fas fa-calendar"></i>
                                <div>
                                    <span className="info-label">Date</span>
                                    <span className="info-value">{formatDate(event.date)}</span>
                                </div>
                            </div>

                            <div className="info-item">
                                <i className="fas fa-clock"></i>
                                <div>
                                    <span className="info-label">Time</span>
                                    <span className="info-value">{event.time}</span>
                                </div>
                            </div>

                            <div className="info-item">
                                <i className="fas fa-map-marker-alt"></i>
                                <div>
                                    <span className="info-label">Location</span>
                                    <span className="info-value">{event.location}</span>
                                </div>
                            </div>

                            <div className="info-item">
                                <i className="fas fa-building"></i>
                                <div>
                                    <span className="info-label">Department</span>
                                    <span className="info-value">{event.department}</span>
                                </div>
                            </div>

                            <div className="info-item">
                                <i className="fas fa-tag"></i>
                                <div>
                                    <span className="info-label">Category</span>
                                    <span className="info-value">{event.category}</span>
                                </div>
                            </div>

                            {event.registrationDeadline && (
                                <div className="info-item">
                                    <i className="fas fa-hourglass-end"></i>
                                    <div>
                                        <span className="info-label">Registration Deadline</span>
                                        <span className="info-value">
                                            {formatDate(event.registrationDeadline)}
                                        </span>
                                    </div>
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default EventDetails;
