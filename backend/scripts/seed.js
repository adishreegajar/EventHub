import mongoose from 'mongoose';
import dotenv from 'dotenv';
import { fileURLToPath } from 'url';
import { dirname, join } from 'path';
import Event from '../models/Event.js';
import Registration from '../models/Registration.js';
import Certificate from '../models/Certificate.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

// Load .env from backend directory
dotenv.config({ path: join(__dirname, '..', '.env') });

const events = [
    {
        title: 'Tech Fest 2025',
        description: 'Annual technology festival showcasing innovation and creativity.',
        fullDescription: 'Join us for the biggest tech event of the year! Experience cutting-edge technology, innovative projects, and exciting competitions. Network with industry leaders and fellow tech enthusiasts.',
        date: new Date('2025-02-12'),
        time: '9:00 AM - 6:00 PM',
        location: 'Main Auditorium',
        category: 'Fest',
        department: 'All',
        totalSeats: 500,
        seatsLeft: 300,
        registrationDeadline: new Date('2025-02-10'),
        registrationOpen: true,
        organizers: [
            { name: 'Dr. Sarah Johnson', role: 'Faculty Coordinator' },
            { name: 'Amit Patel', role: 'Student Coordinator' }
        ],
        schedule: [
            { time: '9:00 AM', activity: 'Registration and Welcome' },
            { time: '10:00 AM', activity: 'Keynote Speech' },
            { time: '12:00 PM', activity: 'Tech Exhibitions' },
            { time: '3:00 PM', activity: 'Project Presentations' },
            { time: '5:00 PM', activity: 'Prize Distribution' }
        ],
        rules: [
            'Valid student ID required',
            'Registration mandatory',
            'Follow event schedule',
            'Respect all participants'
        ],
        prizes: [
            { position: '1st Prize', reward: '₹50,000' },
            { position: '2nd Prize', reward: '₹30,000' },
            { position: '3rd Prize', reward: '₹20,000' }
        ]
    },
    {
        title: 'AI & ML Workshop',
        description: 'Hands-on workshop on Artificial Intelligence and Machine Learning fundamentals.',
        fullDescription: 'Learn the fundamentals of AI and ML through hands-on exercises. Build your first neural network and understand the basics of machine learning algorithms.',
        date: new Date('2025-02-15'),
        time: '2:00 PM - 5:00 PM',
        location: 'Lab 3',
        category: 'Workshop',
        department: 'CSE',
        totalSeats: 50,
        seatsLeft: 45,
        registrationDeadline: new Date('2025-02-13'),
        registrationOpen: true,
        organizers: [
            { name: 'Dr. Emily Chen', role: 'AI Specialist' },
            { name: 'Raj Kumar', role: 'Workshop Coordinator' }
        ],
        schedule: [
            { time: '2:00 PM', activity: 'Introduction to AI/ML' },
            { time: '2:45 PM', activity: 'Neural Networks Basics' },
            { time: '3:30 PM', activity: 'Hands-on Lab Session' },
            { time: '4:30 PM', activity: 'Q&A and Networking' }
        ],
        rules: [
            'Bring your own laptop',
            'Basic Python knowledge required',
            'Install required software beforehand',
            'Participate actively in exercises'
        ],
        prizes: []
    },
    {
        title: 'Hackathon 2025',
        description: '24-hour coding marathon to build innovative solutions.',
        fullDescription: 'Join the ultimate coding challenge! Build innovative solutions to real-world problems in 24 hours. Form teams, brainstorm ideas, and create working prototypes.',
        date: new Date('2025-02-18'),
        time: '9:00 AM - 9:00 PM',
        location: 'Computer Lab',
        category: 'Competition',
        department: 'CSE',
        totalSeats: 120,
        seatsLeft: 80,
        registrationDeadline: new Date('2025-02-16'),
        registrationOpen: true,
        organizers: [
            { name: 'Prof. David Lee', role: 'Technical Head' },
            { name: 'Priya Sharma', role: 'Event Manager' }
        ],
        schedule: [
            { time: '9:00 AM', activity: 'Team Registration' },
            { time: '10:00 AM', activity: 'Problem Statement Release' },
            { time: '12:00 PM', activity: 'Lunch Break' },
            { time: '6:00 PM', activity: 'Submission Deadline' },
            { time: '7:00 PM', activity: 'Presentations' }
        ],
        rules: [
            'Teams of 2-4 members',
            'Original code only',
            'No external help allowed',
            'Submit before deadline'
        ],
        prizes: [
            { position: 'Winner', reward: '₹1,00,000' },
            { position: 'Runner Up', reward: '₹50,000' },
            { position: 'Third Place', reward: '₹25,000' }
        ]
    },
    {
        title: 'Web Development Bootcamp',
        description: 'Intensive bootcamp covering modern web development technologies.',
        fullDescription: 'Master modern web development! Learn HTML, CSS, JavaScript, React, and Node.js in this comprehensive bootcamp.',
        date: new Date('2025-02-20'),
        time: '10:00 AM - 5:00 PM',
        location: 'Seminar Hall',
        category: 'Workshop',
        department: 'CSE',
        totalSeats: 60,
        seatsLeft: 35,
        registrationDeadline: new Date('2025-02-18'),
        registrationOpen: true,
        organizers: [
            { name: 'Alex Martinez', role: 'Full Stack Developer' },
            { name: 'Lisa Wong', role: 'UI/UX Expert' }
        ],
        schedule: [
            { time: '10:00 AM', activity: 'HTML & CSS Fundamentals' },
            { time: '12:00 PM', activity: 'JavaScript Essentials' },
            { time: '2:00 PM', activity: 'React Basics' },
            { time: '4:00 PM', activity: 'Build Your First App' }
        ],
        rules: [
            'Laptop required',
            'Basic programming knowledge helpful',
            'Attend all sessions',
            'Complete assignments'
        ],
        prizes: []
    },
    {
        title: 'Coding Competition',
        description: 'Test your coding skills in this competitive programming challenge.',
        fullDescription: 'Compete with the best coders! Solve algorithmic problems and climb the leaderboard in this exciting coding competition.',
        date: new Date('2025-02-22'),
        time: '11:00 AM - 4:00 PM',
        location: 'Lab 1',
        category: 'Competition',
        department: 'CSE',
        totalSeats: 100,
        seatsLeft: 65,
        registrationDeadline: new Date('2025-02-20'),
        registrationOpen: true,
        organizers: [
            { name: 'Dr. Michael Brown', role: 'Judge' },
            { name: 'Sneha Reddy', role: 'Coordinator' }
        ],
        schedule: [
            { time: '11:00 AM', activity: 'Registration' },
            { time: '11:30 AM', activity: 'Round 1 - Easy Problems' },
            { time: '1:00 PM', activity: 'Round 2 - Medium Problems' },
            { time: '2:30 PM', activity: 'Round 3 - Hard Problems' },
            { time: '3:30 PM', activity: 'Results' }
        ],
        rules: [
            'Individual participation only',
            'No internet allowed',
            'Use only approved IDEs',
            'Fair play mandatory'
        ],
        prizes: [
            { position: 'Gold', reward: '₹15,000' },
            { position: 'Silver', reward: '₹10,000' },
            { position: 'Bronze', reward: '₹5,000' }
        ]
    },
    {
        title: 'Cultural Fest 2025',
        description: 'Celebrate diversity through music, dance, and art.',
        fullDescription: 'Experience the vibrant cultural tapestry! Enjoy performances, art exhibitions, and cultural showcases from around the world.',
        date: new Date('2025-02-25'),
        time: '4:00 PM - 9:00 PM',
        location: 'Open Air Theatre',
        category: 'Fest',
        department: 'All',
        totalSeats: 800,
        seatsLeft: 450,
        registrationDeadline: new Date('2025-02-23'),
        registrationOpen: true,
        organizers: [
            { name: 'Prof. Anjali Mehta', role: 'Cultural Head' },
            { name: 'Rohan Verma', role: 'Event Coordinator' }
        ],
        schedule: [
            { time: '4:00 PM', activity: 'Opening Ceremony' },
            { time: '5:00 PM', activity: 'Dance Performances' },
            { time: '6:30 PM', activity: 'Music Concert' },
            { time: '8:00 PM', activity: 'Fashion Show' }
        ],
        rules: [
            'Entry pass required',
            'No outside food',
            'Maintain decorum',
            'Photography allowed'
        ],
        prizes: []
    },
    {
        title: 'Photography Workshop',
        description: 'Learn professional photography techniques and editing.',
        fullDescription: 'Capture the perfect shot! Learn composition, lighting, and post-processing from professional photographers.',
        date: new Date('2025-02-27'),
        time: '3:00 PM - 6:00 PM',
        location: 'Media Lab',
        category: 'Workshop',
        department: 'All',
        totalSeats: 40,
        seatsLeft: 28,
        registrationDeadline: new Date('2025-02-25'),
        registrationOpen: true,
        organizers: [
            { name: 'James Wilson', role: 'Professional Photographer' },
            { name: 'Maya Singh', role: 'Workshop Coordinator' }
        ],
        schedule: [
            { time: '3:00 PM', activity: 'Camera Basics' },
            { time: '4:00 PM', activity: 'Composition Techniques' },
            { time: '5:00 PM', activity: 'Practical Session' },
            { time: '5:45 PM', activity: 'Photo Editing' }
        ],
        rules: [
            'Bring your own camera/smartphone',
            'Attend full workshop',
            'Share your work',
            'Respect others\' creativity'
        ],
        prizes: []
    },
    {
        title: 'Music Concert',
        description: 'Live performances by renowned artists and bands.',
        fullDescription: 'Rock the night! Enjoy electrifying performances by top bands and solo artists in this unforgettable music concert.',
        date: new Date('2025-03-01'),
        time: '6:00 PM - 10:00 PM',
        location: 'Stadium',
        category: 'Fest',
        department: 'All',
        totalSeats: 1000,
        seatsLeft: 600,
        registrationDeadline: new Date('2025-02-28'),
        registrationOpen: true,
        organizers: [
            { name: 'DJ Arjun', role: 'Music Director' },
            { name: 'Kavya Nair', role: 'Event Manager' }
        ],
        schedule: [
            { time: '6:00 PM', activity: 'Gates Open' },
            { time: '7:00 PM', activity: 'Opening Act' },
            { time: '8:00 PM', activity: 'Main Performance' },
            { time: '9:30 PM', activity: 'Encore' }
        ],
        rules: [
            'Ticket required',
            'No alcohol or drugs',
            'Security check mandatory',
            'Enjoy responsibly'
        ],
        prizes: []
    },
    {
        title: 'Dance Competition',
        description: 'Showcase your dance skills in various categories.',
        fullDescription: 'Move to the rhythm! Compete in solo, duet, and group categories across multiple dance styles.',
        date: new Date('2025-03-05'),
        time: '2:00 PM - 7:00 PM',
        location: 'Auditorium',
        category: 'Competition',
        department: 'All',
        totalSeats: 300,
        seatsLeft: 180,
        registrationDeadline: new Date('2025-03-03'),
        registrationOpen: true,
        organizers: [
            { name: 'Natasha Roy', role: 'Choreographer' },
            { name: 'Vikram Joshi', role: 'Competition Head' }
        ],
        schedule: [
            { time: '2:00 PM', activity: 'Registration' },
            { time: '2:30 PM', activity: 'Solo Performances' },
            { time: '4:00 PM', activity: 'Duet Performances' },
            { time: '5:30 PM', activity: 'Group Performances' },
            { time: '6:30 PM', activity: 'Results' }
        ],
        rules: [
            'Original choreography preferred',
            'Time limit: 5 minutes',
            'Appropriate costumes only',
            'Judges decision final'
        ],
        prizes: [
            { position: 'Best Solo', reward: '₹10,000' },
            { position: 'Best Duet', reward: '₹15,000' },
            { position: 'Best Group', reward: '₹25,000' }
        ]
    },
    {
        title: 'Drama Festival',
        description: 'Theatrical performances and street plays.',
        fullDescription: 'Experience the magic of theater! Watch captivating performances and participate in interactive street plays.',
        date: new Date('2025-03-08'),
        time: '5:00 PM - 9:00 PM',
        location: 'Theater Hall',
        category: 'Fest',
        department: 'All',
        totalSeats: 250,
        seatsLeft: 150,
        registrationDeadline: new Date('2025-03-06'),
        registrationOpen: true,
        organizers: [
            { name: 'Prof. Ramesh Kumar', role: 'Theater Director' },
            { name: 'Pooja Desai', role: 'Production Manager' }
        ],
        schedule: [
            { time: '5:00 PM', activity: 'Opening Play' },
            { time: '6:30 PM', activity: 'Street Plays' },
            { time: '7:30 PM', activity: 'Main Performance' },
            { time: '8:45 PM', activity: 'Closing Ceremony' }
        ],
        rules: [
            'Maintain silence during performances',
            'No photography',
            'Arrive on time',
            'Respect performers'
        ],
        prizes: []
    },
    {
        title: 'Sports Meet 2025',
        description: 'Inter-college sports competition across multiple events.',
        fullDescription: 'Compete for glory! Participate in athletics, team sports, and individual events in this grand sports meet.',
        date: new Date('2025-03-10'),
        time: '7:00 AM - 6:00 PM',
        location: 'Sports Complex',
        category: 'Competition',
        department: 'All',
        totalSeats: 500,
        seatsLeft: 320,
        registrationDeadline: new Date('2025-03-08'),
        registrationOpen: true,
        organizers: [
            { name: 'Coach Suresh Raina', role: 'Sports Director' },
            { name: 'Aisha Khan', role: 'Event Coordinator' }
        ],
        schedule: [
            { time: '7:00 AM', activity: 'Opening Ceremony' },
            { time: '8:00 AM', activity: 'Track Events' },
            { time: '11:00 AM', activity: 'Field Events' },
            { time: '2:00 PM', activity: 'Team Sports' },
            { time: '5:00 PM', activity: 'Prize Distribution' }
        ],
        rules: [
            'Medical certificate required',
            'Proper sports attire mandatory',
            'Follow referee decisions',
            'Sportsmanship is key'
        ],
        prizes: [
            { position: 'Overall Champion', reward: 'Trophy + ₹50,000' },
            { position: 'Runner Up', reward: 'Trophy + ₹30,000' }
        ]
    },
    {
        title: 'Science Exhibition',
        description: 'Display of innovative science projects and experiments.',
        fullDescription: 'Explore the wonders of science! Witness amazing experiments, innovative projects, and interactive demonstrations.',
        date: new Date('2025-03-12'),
        time: '10:00 AM - 5:00 PM',
        location: 'Science Block',
        category: 'Fest',
        department: 'All',
        totalSeats: 400,
        seatsLeft: 250,
        registrationDeadline: new Date('2025-03-10'),
        registrationOpen: true,
        organizers: [
            { name: 'Dr. Sunita Kapoor', role: 'Science Head' },
            { name: 'Karthik Menon', role: 'Exhibition Coordinator' }
        ],
        schedule: [
            { time: '10:00 AM', activity: 'Inauguration' },
            { time: '11:00 AM', activity: 'Project Displays' },
            { time: '2:00 PM', activity: 'Live Experiments' },
            { time: '4:00 PM', activity: 'Award Ceremony' }
        ],
        rules: [
            'Interactive participation encouraged',
            'Do not touch exhibits without permission',
            'Ask questions',
            'Learn and enjoy'
        ],
        prizes: [
            { position: 'Best Project', reward: '₹20,000' },
            { position: 'Most Innovative', reward: '₹15,000' }
        ]
    }
];

const seedDatabase = async () => {
    try {
        // Connect to MongoDB
        await mongoose.connect(process.env.MONGODB_URI);
        console.log('MongoDB Connected');

        // Clear existing data
        await Event.deleteMany({});
        await Registration.deleteMany({});
        await Certificate.deleteMany({});
        console.log('Cleared existing data');

        // Insert events
        const createdEvents = await Event.insertMany(events);
        console.log(`✅ Inserted ${createdEvents.length} events`);

        // Create sample registrations
        const sampleRegistrations = [];
        for (let i = 0; i < 5; i++) {
            const event = createdEvents[i % createdEvents.length];
            const regId = `REG${Date.now()}${i}`;

            sampleRegistrations.push({
                event: event._id,
                name: `Sample User ${i + 1}`,
                email: `user${i + 1}@example.com`,
                phone: `98765432${i}0`,
                college: 'Sample College',
                department: 'Computer Science',
                year: '3rd Year',
                paymentMode: 'free',
                registrationId: regId,
                qrCode: `QR-${regId}`,
                status: 'Confirmed',
                attended: i < 3,
                attendedAt: i < 3 ? new Date() : null
            });
        }

        const createdRegistrations = await Registration.insertMany(sampleRegistrations);
        console.log(`✅ Inserted ${createdRegistrations.length} sample registrations`);

        // Create certificates for attended registrations
        const certificates = [];
        for (const reg of createdRegistrations) {
            if (reg.attended) {
                const event = await Event.findById(reg.event);
                certificates.push({
                    registration: reg._id,
                    event: event._id,
                    participantName: reg.name,
                    participantEmail: reg.email,
                    certificateId: `CERT${Date.now()}${Math.random().toString(36).substr(2, 9)}`,
                    eventName: event.title,
                    eventDate: event.date,
                    generated: true,
                    generatedAt: new Date()
                });
            }
        }

        if (certificates.length > 0) {
            await Certificate.insertMany(certificates);
            console.log(`✅ Inserted ${certificates.length} certificates`);
        }

        console.log('\n🎉 Database seeded successfully!');
        console.log(`\nSummary:`);
        console.log(`- Events: ${createdEvents.length}`);
        console.log(`- Registrations: ${createdRegistrations.length}`);
        console.log(`- Certificates: ${certificates.length}`);

        process.exit(0);
    } catch (error) {
        console.error('Error seeding database:', error);
        process.exit(1);
    }
};

seedDatabase();
