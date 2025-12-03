import mongoose from 'mongoose';
import dotenv from 'dotenv';
import { fileURLToPath } from 'url';
import { dirname, join } from 'path';
import Event from '../models/Event.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);
dotenv.config({ path: join(__dirname, '..', '.env') });

const quickSeed = async () => {
    try {
        console.log('1. Connecting to MongoDB...');
        await mongoose.connect(process.env.MONGODB_URI);
        console.log('✅ Connected!');

        console.log('2. Clearing events...');
        await Event.deleteMany({});
        console.log('✅ Cleared!');

        console.log('3. Creating sample event...');
        const event = await Event.create({
            title: 'Tech Fest 2025',
            description: 'Annual technology festival',
            fullDescription: 'Join us for the biggest tech event!',
            date: new Date('2025-02-12'),
            time: '9:00 AM - 6:00 PM',
            location: 'Main Auditorium',
            category: 'Fest',
            department: 'All',
            totalSeats: 500,
            seatsLeft: 300,
            registrationDeadline: new Date('2025-02-10'),
            registrationOpen: true,
            organizers: [{ name: 'Dr. Sarah', role: 'Coordinator' }],
            schedule: [{ time: '9:00 AM', activity: 'Registration' }],
            rules: ['Valid ID required'],
            prizes: [{ position: '1st', reward: '₹50,000' }]
        });
        console.log('✅ Created event:', event.title);

        console.log('\n🎉 Quick seed complete!');
        await mongoose.connection.close();
        process.exit(0);
    } catch (error) {
        console.error('❌ Error:', error);
        process.exit(1);
    }
};

quickSeed();
