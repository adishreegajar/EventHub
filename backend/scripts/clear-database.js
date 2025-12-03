import mongoose from 'mongoose';
import dotenv from 'dotenv';
import { fileURLToPath } from 'url';
import { dirname, join } from 'path';
import Event from '../models/Event.js';
import Registration from '../models/Registration.js';
import Certificate from '../models/Certificate.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);
dotenv.config({ path: join(__dirname, '..', '.env') });

const clearDatabase = async () => {
    try {
        console.log('Connecting to MongoDB...');
        await mongoose.connect(process.env.MONGODB_URI);
        console.log('✅ Connected to MongoDB');

        console.log('\nClearing all collections...');

        const eventsDeleted = await Event.deleteMany({});
        console.log(`✅ Deleted ${eventsDeleted.deletedCount} events`);

        const registrationsDeleted = await Registration.deleteMany({});
        console.log(`✅ Deleted ${registrationsDeleted.deletedCount} registrations`);

        const certificatesDeleted = await Certificate.deleteMany({});
        console.log(`✅ Deleted ${certificatesDeleted.deletedCount} certificates`);

        console.log('\n🎉 Database cleared successfully!');
        console.log('You can now add fresh data through the application.');

        await mongoose.connection.close();
        process.exit(0);
    } catch (error) {
        console.error('❌ Error clearing database:', error);
        process.exit(1);
    }
};

clearDatabase();
