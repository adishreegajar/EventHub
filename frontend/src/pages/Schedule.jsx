import { useState } from 'react';
import { Link } from 'react-router-dom';
import './Schedule.css';

function Schedule() {
    const [currentMonth, setCurrentMonth] = useState(new Date(2025, 1)); // February 2025
    const [selectedCategory, setSelectedCategory] = useState('All');

    // Expanded events across multiple months
    const events = [
        // January 2025
        { id: 101, title: 'New Year Tech Meetup', date: '2025-01-05', time: '6:00 PM - 9:00 PM', location: 'Conference Hall', category: 'Fest' },
        { id: 102, title: 'Python Basics Workshop', date: '2025-01-10', time: '2:00 PM - 5:00 PM', location: 'Lab 1', category: 'Workshop' },
        { id: 103, title: 'Code Sprint Challenge', date: '2025-01-15', time: '10:00 AM - 4:00 PM', location: 'Computer Lab', category: 'Competition' },
        { id: 104, title: 'Cloud Computing Seminar', date: '2025-01-20', time: '11:00 AM - 2:00 PM', location: 'Seminar Hall', category: 'Workshop' },
        { id: 105, title: 'Winter Fest 2025', date: '2025-01-25', time: '4:00 PM - 10:00 PM', location: 'Open Ground', category: 'Fest' },

        // February 2025
        { id: 1, title: 'Tech Fest 2025', date: '2025-02-12', time: '10:00 AM - 6:00 PM', location: 'Main Auditorium', category: 'Fest' },
        { id: 2, title: 'AI & ML Workshop', date: '2025-02-15', time: '2:00 PM - 5:00 PM', location: 'Lab 3', category: 'Workshop' },
        { id: 3, title: 'Hackathon 2025', date: '2025-02-18', time: '9:00 AM - 9:00 PM', location: 'Computer Lab', category: 'Competition' },
        { id: 4, title: 'Web Development Bootcamp', date: '2025-02-20', time: '10:00 AM - 4:00 PM', location: 'Seminar Hall', category: 'Workshop' },
        { id: 5, title: 'Cultural Fest', date: '2025-02-25', time: '5:00 PM - 10:00 PM', location: 'Open Ground', category: 'Fest' },
        { id: 106, title: 'Mobile App Dev Workshop', date: '2025-02-08', time: '1:00 PM - 4:00 PM', location: 'Lab 2', category: 'Workshop' },
        { id: 107, title: 'Quiz Competition', date: '2025-02-22', time: '3:00 PM - 6:00 PM', location: 'Auditorium', category: 'Competition' },

        // March 2025
        { id: 6, title: 'Robotics Competition', date: '2025-03-01', time: '11:00 AM - 5:00 PM', location: 'Engineering Block', category: 'Competition' },
        { id: 7, title: 'Data Science Summit', date: '2025-03-05', time: '9:00 AM - 3:00 PM', location: 'Conference Hall', category: 'Workshop' },
        { id: 8, title: 'Gaming Tournament', date: '2025-03-08', time: '12:00 PM - 8:00 PM', location: 'Gaming Arena', category: 'Competition' },
        { id: 9, title: 'Startup Pitch Competition', date: '2025-03-12', time: '10:00 AM - 5:00 PM', location: 'Innovation Center', category: 'Competition' },
        { id: 10, title: 'Photography Workshop', date: '2025-03-15', time: '2:00 PM - 6:00 PM', location: 'Media Lab', category: 'Workshop' },
        { id: 11, title: 'Annual Sports Day', date: '2025-03-20', time: '8:00 AM - 6:00 PM', location: 'Sports Complex', category: 'Fest' },
        { id: 12, title: 'Cybersecurity Workshop', date: '2025-03-25', time: '1:00 PM - 5:00 PM', location: 'IT Lab', category: 'Workshop' },
        { id: 108, title: 'Blockchain Seminar', date: '2025-03-18', time: '3:00 PM - 6:00 PM', location: 'Seminar Hall', category: 'Workshop' },
        { id: 109, title: 'Spring Carnival', date: '2025-03-28', time: '5:00 PM - 11:00 PM', location: 'Campus Grounds', category: 'Fest' },

        // April 2025
        { id: 201, title: 'IoT Workshop', date: '2025-04-03', time: '10:00 AM - 3:00 PM', location: 'Lab 4', category: 'Workshop' },
        { id: 202, title: 'Debate Competition', date: '2025-04-08', time: '2:00 PM - 6:00 PM', location: 'Auditorium', category: 'Competition' },
        { id: 203, title: 'Music Fest 2025', date: '2025-04-15', time: '6:00 PM - 11:00 PM', location: 'Open Ground', category: 'Fest' },
        { id: 204, title: 'UI/UX Design Workshop', date: '2025-04-20', time: '11:00 AM - 4:00 PM', location: 'Design Lab', category: 'Workshop' },
        { id: 205, title: 'Science Exhibition', date: '2025-04-25', time: '9:00 AM - 5:00 PM', location: 'Exhibition Hall', category: 'Fest' },

        // May 2025
        { id: 301, title: 'DevOps Bootcamp', date: '2025-05-05', time: '10:00 AM - 5:00 PM', location: 'Lab 5', category: 'Workshop' },
        { id: 302, title: 'Coding Marathon', date: '2025-05-10', time: '8:00 AM - 8:00 PM', location: 'Computer Lab', category: 'Competition' },
        { id: 303, title: 'Summer Tech Fest', date: '2025-05-18', time: '10:00 AM - 8:00 PM', location: 'Main Campus', category: 'Fest' },
        { id: 304, title: 'Digital Marketing Workshop', date: '2025-05-22', time: '2:00 PM - 5:00 PM', location: 'Seminar Hall', category: 'Workshop' },
        { id: 305, title: 'Innovation Challenge', date: '2025-05-28', time: '9:00 AM - 6:00 PM', location: 'Innovation Hub', category: 'Competition' }
    ];

    const categories = ['All', 'Fest', 'Workshop', 'Competition'];

    const getDaysInMonth = (date) => {
        const year = date.getFullYear();
        const month = date.getMonth();
        const firstDay = new Date(year, month, 1);
        const lastDay = new Date(year, month + 1, 0);
        const daysInMonth = lastDay.getDate();
        const startingDayOfWeek = firstDay.getDay();

        return { daysInMonth, startingDayOfWeek };
    };

    const getEventsForDate = (date) => {
        const dateStr = `${currentMonth.getFullYear()}-${String(currentMonth.getMonth() + 1).padStart(2, '0')}-${String(date).padStart(2, '0')}`;
        return events.filter(event => {
            const matchesDate = event.date === dateStr;
            const matchesCategory = selectedCategory === 'All' || event.category === selectedCategory;
            return matchesDate && matchesCategory;
        });
    };

    const changeMonth = (direction) => {
        const newMonth = new Date(currentMonth);
        newMonth.setMonth(currentMonth.getMonth() + direction);
        setCurrentMonth(newMonth);
    };

    const goToToday = () => {
        setCurrentMonth(new Date(2025, 1)); // February 2025
    };

    const { daysInMonth, startingDayOfWeek } = getDaysInMonth(currentMonth);
    const monthName = currentMonth.toLocaleDateString('en-US', { month: 'long', year: 'numeric' });

    // Get total events for current month
    const currentMonthEvents = events.filter(event => {
        const eventDate = new Date(event.date);
        return eventDate.getMonth() === currentMonth.getMonth() &&
            eventDate.getFullYear() === currentMonth.getFullYear() &&
            (selectedCategory === 'All' || event.category === selectedCategory);
    });

    return (
        <div className="schedule-page">
            <div className="schedule-header">
                <div className="container">
                    <h1>Event Calendar</h1>
                    <p>View all upcoming events in an interactive calendar</p>
                </div>
            </div>

            <div className="container">
                <div className="schedule-content">
                    {/* Controls */}
                    <div className="calendar-controls">
                        <div className="month-navigation">
                            <button onClick={() => changeMonth(-1)} className="btn btn-secondary btn-sm">
                                <i className="fas fa-chevron-left"></i>
                            </button>
                            <div className="month-info">
                                <h2>{monthName}</h2>
                                <span className="event-count">{currentMonthEvents.length} events</span>
                            </div>
                            <button onClick={() => changeMonth(1)} className="btn btn-secondary btn-sm">
                                <i className="fas fa-chevron-right"></i>
                            </button>
                            <button onClick={goToToday} className="btn btn-primary btn-sm">
                                <i className="fas fa-calendar-day"></i>
                                Today
                            </button>
                        </div>

                        <div className="category-filter">
                            <label>Filter by Category:</label>
                            <div className="category-buttons">
                                {categories.map(cat => (
                                    <button
                                        key={cat}
                                        onClick={() => setSelectedCategory(cat)}
                                        className={`btn btn-sm ${selectedCategory === cat ? 'btn-primary' : 'btn-secondary'}`}
                                    >
                                        {cat}
                                    </button>
                                ))}
                            </div>
                        </div>
                    </div>

                    {/* Calendar Grid */}
                    <div className="calendar-grid">
                        {/* Day Headers */}
                        {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map(day => (
                            <div key={day} className="calendar-day-header">{day}</div>
                        ))}

                        {/* Empty cells for days before month starts */}
                        {[...Array(startingDayOfWeek)].map((_, index) => (
                            <div key={`empty-${index}`} className="calendar-day empty"></div>
                        ))}

                        {/* Days of the month */}
                        {[...Array(daysInMonth)].map((_, index) => {
                            const date = index + 1;
                            const dayEvents = getEventsForDate(date);
                            const isToday = false; // Can be enhanced to check actual today

                            return (
                                <div key={date} className={`calendar-day ${isToday ? 'today' : ''} ${dayEvents.length > 0 ? 'has-events' : ''}`}>
                                    <div className="day-number">{date}</div>
                                    <div className="day-events">
                                        {dayEvents.map(event => (
                                            <Link
                                                key={event.id}
                                                to={`/events/${event.id}`}
                                                className={`event-item ${event.category.toLowerCase()}`}
                                                title={`${event.title} - ${event.time}`}
                                            >
                                                <div className="event-title">{event.title}</div>
                                                <div className="event-time">{event.time.split(' - ')[0]}</div>
                                            </Link>
                                        ))}
                                    </div>
                                </div>
                            );
                        })}
                    </div>

                    {/* Legend */}
                    <div className="calendar-legend">
                        <h3>Legend</h3>
                        <div className="legend-items">
                            <div className="legend-item">
                                <div className="legend-dot fest"></div>
                                <span>Fest</span>
                            </div>
                            <div className="legend-item">
                                <div className="legend-dot workshop"></div>
                                <span>Workshop</span>
                            </div>
                            <div className="legend-item">
                                <div className="legend-dot competition"></div>
                                <span>Competition</span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default Schedule;
