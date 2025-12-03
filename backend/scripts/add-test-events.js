import mongoose from 'mongoose';
import dotenv from 'dotenv';
import { fileURLToPath } from 'url';
import { dirname, join } from 'path';
import Event from '../models/Event.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);
dotenv.config({ path: join(__dirname, '..', '.env') });

const addTestEvents = async () => {
    try {
        console.log('Connecting to MongoDB...');
        await mongoose.connect(process.env.MONGODB_URI);
        console.log('✅ Connected!');

        // Clear existing events
        await Event.deleteMany({});
        console.log('Cleared existing events');

        // Create test events
        const events = [
            {
                title: 'Tech Fest 2025',
                description: 'Annual technology festival showcasing innovation and creativity',
                fullDescription: 'Join us for the biggest tech event of the year!',
                date: new Date('2025-02-12'),
                time: '9:00 AM - 6:00 PM',
                location: 'Main Auditorium',
                category: 'Fest',
                department: 'All',
                totalSeats: 500,
                seatsLeft: 500,
                registrationDeadline: new Date('2025-02-10'),
                registrationOpen: true,
                organizers: [{ name: 'Dr. Sarah Johnson', role: 'Coordinator' }],
                schedule: [{ time: '9:00 AM', activity: 'Registration' }],
                rules: ['Valid ID required'],
                prizes: [{ position: '1st', reward: '₹50,000' }]
            },
            {
                title: 'AI & ML Workshop',
                description: 'Hands-on workshop on Artificial Intelligence and Machine Learning',
                fullDescription: 'Learn AI/ML fundamentals through practical exercises',
                date: new Date('2025-02-15'),
                time: '2:00 PM - 5:00 PM',
                location: 'Lab 3',
                category: 'Workshop',
                department: 'CSE',
                totalSeats: 50,
                seatsLeft: 50,
                registrationDeadline: new Date('2025-02-13'),
                registrationOpen: true,
                organizers: [{ name: 'Dr. Emily Chen', role: 'AI Specialist' }],
                schedule: [{ time: '2:00 PM', activity: 'Introduction' }],
                rules: ['Laptop required'],
                prizes: []
            },
            {
                title: 'Hackathon 2025',
                description: '24-hour coding marathon to build innovative solutions',
                fullDescription: 'Join the ultimate coding challenge!',
                date: new Date('2025-02-18'),
                time: '9:00 AM - 9:00 PM',
                location: 'Computer Lab',
                category: 'Competition',
                department: 'CSE',
                totalSeats: 120,
                seatsLeft: 120,
                registrationDeadline: new Date('2025-02-16'),
                registrationOpen: true,
                organizers: [{ name: 'Prof. David Lee', role: 'Technical Head' }],
                schedule: [{ time: '9:00 AM', activity: 'Team Registration' }],
                rules: ['Teams of 2-4'],
                prizes: [{ position: 'Winner', reward: '₹1,00,000' }]
            }
        ];

        const created = await Event.insertMany(events);
        console.log(`✅ Created ${created.length} events`);

        // Display created events
        created.forEach(event => {
            console.log(`  - ${event.title} (${event._id})`);
        });

        await mongoose.connection.close();
        console.log('\n🎉 Done!');
        process.exit(0);
    } catch (error) {
        console.error('❌ Error:', error.message);
        process.exit(1);
    }
};

addTestEvents();
